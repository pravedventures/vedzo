/**
 * Vedzo orders: saves shop orders into this sheet and answers "Track my order".
 * Paste into the Orders sheet: Extensions > Apps Script. Deploy > New deployment >
 * Web app, Execute as: Me, Who has access: Anyone. Send the web app URL to Claude.
 *
 * Column V (22nd) "Photos / videos link": paste a Google Drive or Photos link to the finished piece;
 * the customer sees it on Track my order when the order is "Ready for approval".
 *
 * Privacy: "Track my order" needs the order ref AND the mobile number, and never
 * returns the address or the customer's name.
 */
var ORDERS_TAB = 'Orders';
var PRODUCTS_SHEET_ID = '13OUcR4tVkeYYOp1774GmjPiQ6xitTdpCFe2Oxd_QW3I'; // Vedzo – Shop products
var NOTIFY_EMAIL = 'info@praved.co.in';
var SUPPORT_EMAIL = 'support@praved.co.in'; // problems, returns and complaints
var MAX_ORDERS_PER_DAY = 200;

function doGet(e) {
  var p = (e && e.parameter) || {};
  var cb = /^[A-Za-z_$][\w$]{0,40}$/.test(p.callback || '') ? p.callback : '';
  var out;
  try {
    if (p.action === 'add') out = addOrder_(p);
    else if (p.action === 'track') out = track_(p);
    else if (p.action === 'paid') out = paid_(p);
    else if (p.action === 'issue') out = issue_(p);
    else out = { ok: false, error: 'unknown action' };
  } catch (err) {
    out = { ok: false, error: 'server' };
    console.error(err);
  }
  var json = JSON.stringify(out);
  return ContentService.createTextOutput(cb ? cb + '(' + json + ')' : json)
    .setMimeType(cb ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON);
}

/* ---------- new order ---------- */
function addOrder_(p) {
  var ref = String(p.ref || '').trim().toUpperCase();
  var mobile = digits_(p.phone);
  var d = {
    name: clean_(p.name, 80), addr: clean_(p.addr, 300), city: clean_(p.city, 60),
    pin: String(p.pin || '').trim(), note: clean_(p.note, 300)
  };
  if (!/^VZ-\d{6}-[A-Z0-9]{4}$/.test(ref)) return { ok: false, error: 'ref' };
  if (mobile.length !== 10 || !d.name || !d.addr || !d.city || !/^\d{6}$/.test(d.pin)) return { ok: false, error: 'fields' };

  var items;
  try { items = JSON.parse(p.items || '[]'); } catch (x) { return { ok: false, error: 'items' }; }
  if (!Array.isArray(items) || !items.length || items.length > 30) return { ok: false, error: 'items' };

  var cache = CacheService.getScriptCache();
  if (cache.get('ref:' + ref)) return { ok: true, ref: ref, dup: true };
  var perPhone = Number(cache.get('ph:' + mobile) || 0);
  if (perPhone >= 5) return { ok: false, error: 'busy' };
  var today = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyyMMdd');
  var perDay = Number(cache.get('day:' + today) || 0);
  if (perDay >= MAX_ORDERS_PER_DAY) return { ok: false, error: 'busy' };

  // Check every price against the products sheet, so a changed price in the browser can't slip through.
  var prices = livePrices_();
  var notes = [], lines = [], itemsTotal = 0;
  items.forEach(function (it) {
    var n = clean_(it.n, 120), q = Math.max(1, Math.min(20, Math.floor(Number(it.q) || 1)));
    var sent = Number(it.p) || 0, real = prices[n.toLowerCase()];
    if (real === undefined) { notes.push('CHECK: "' + n + '" not Live in products sheet'); real = sent; }
    else if (real !== sent) notes.push('CHECK PRICE: ' + n + ' shop showed ' + sent + ', sheet says ' + real);
    itemsTotal += real * q;
    lines.push(n + ' × ' + q + ' @ ' + real);
  });
  var delivery = Math.max(0, Math.round(Number(p.delivery) || 0));
  if (p.test === '1') notes.unshift('TEST ORDER – ignore');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(ORDERS_TAB);
    var row = sh.getLastRow() + 1;
    var now = new Date();
    sh.getRange(row, 1, 1, 21).setValues([[
      ref, now, d.name, mobile, d.addr, d.city, d.pin, lines.join('\n'), itemsTotal, delivery,
      '=I' + row + '+J' + row, 'Awaiting payment', '', '', 'New', '', '', '', '', d.note, notes.join('\n')
    ]]);
    sh.getRange(row, 2).setNumberFormat('dd mmm yyyy, hh:mm');
  } finally { lock.releaseLock(); }

  cache.put('ref:' + ref, '1', 21600);
  cache.put('ph:' + mobile, String(perPhone + 1), 3600);
  cache.put('day:' + today, String(perDay + 1), 86400);

  try {
    MailApp.sendEmail(NOTIFY_EMAIL, (p.test === '1' ? 'TEST ' : '') + 'New Vedzo order ' + ref + ' – ₹' + (itemsTotal + delivery),
      'New order ' + ref + '\n\n' + lines.join('\n') + '\n\nItems: ₹' + itemsTotal + '\nDelivery: ₹' + delivery +
      '\nTotal: ₹' + (itemsTotal + delivery) + '\n\n' + d.name + '\n' + mobile + '\n' + d.addr + ', ' + d.city + ' ' + d.pin +
      (d.note ? '\nNote: ' + d.note : '') + (notes.length ? '\n\n' + notes.join('\n') : '') +
      '\n\nOpen the Orders sheet to confirm it: ' + SpreadsheetApp.getActive().getUrl());
  } catch (x) { console.error(x); }

  return { ok: true, ref: ref, total: itemsTotal + delivery };
}

/* ---------- track my order ---------- */
function track_(p) {
  var ref = String(p.ref || '').trim().toUpperCase(), mobile = digits_(p.phone);
  if (!/^VZ-\d{6}-[A-Z0-9]{4}$/.test(ref) || mobile.length !== 10) return { ok: false, error: 'notfound' };
  var cache = CacheService.getScriptCache(), k = 'tr:' + ref, tries = Number(cache.get(k) || 0);
  if (tries >= 10) return { ok: false, error: 'busy' };
  cache.put(k, String(tries + 1), 600);

  var rows = SpreadsheetApp.getActive().getSheetByName(ORDERS_TAB).getDataRange().getValues();
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (String(r[0]).trim().toUpperCase() === ref && digits_(r[3]) === mobile) {
      return {
        ok: true, ref: ref,
        date: r[1] instanceof Date ? Utilities.formatDate(r[1], 'Asia/Kolkata', 'd MMM yyyy') : String(r[1]),
        items: String(r[7]).split('\n').map(function (s) { return s.replace(/ @ \d+$/, ''); }),
        itemsTotal: Number(r[8]) || 0, delivery: Number(r[9]) || 0, total: Number(r[10]) || 0,
        payment: String(r[11] || ''), status: String(r[14] || ''), utr: String(r[12] || ''),
        courier: String(r[15] || ''), tracking: /^https?:\/\//.test(String(r[16])) ? String(r[16]) : '',
        refund: Number(r[17]) || 0, refundRef: String(r[18] || ''),
        photos: /^https?:\/\//.test(String(r[21] || '')) ? String(r[21]) : ''
      };
    }
  }
  return { ok: false, error: 'notfound' };
}

/* ---------- customer says they paid (types the 12-digit UPI reference) ---------- */
function paid_(p) {
  var ref = String(p.ref || '').trim().toUpperCase(), mobile = digits_(p.phone);
  var utr = String(p.utr || '').replace(/\D/g, '');
  if (!/^VZ-\d{6}-[A-Z0-9]{4}$/.test(ref) || mobile.length !== 10) return { ok: false, error: 'notfound' };
  if (utr.length !== 12) return { ok: false, error: 'utr' };
  var cache = CacheService.getScriptCache(), k = 'pd:' + ref, tries = Number(cache.get(k) || 0);
  if (tries >= 5) return { ok: false, error: 'busy' };
  cache.put(k, String(tries + 1), 3600);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(ORDERS_TAB);
    var rows = sh.getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      var r = rows[i];
      if (String(r[0]).trim().toUpperCase() === ref && digits_(r[3]) === mobile) {
        var pay = String(r[11]);
        if (pay !== 'Awaiting payment' && pay !== 'Customer says paid') return { ok: true, already: true };
        sh.getRange(i + 1, 12, 1, 2).setValues([['Customer says paid', "'" + utr]]);
        try {
          MailApp.sendEmail(NOTIFY_EMAIL, 'Vedzo ' + ref + ': customer says paid ₹' + r[10],
            'Order ' + ref + ' – customer says they paid ₹' + r[10] + '.\nUPI reference they gave: ' + utr +
            '\n\nCheck it in Google Pay (Received, same amount, same UPI reference), then set Payment status = Paid.\n' +
            SpreadsheetApp.getActive().getUrl());
        } catch (x) { console.error(x); }
        return { ok: true };
      }
    }
  } finally { lock.releaseLock(); }
  return { ok: false, error: 'notfound' };
}

/* ---------- customer reports a problem (damaged, wrong, missing...) ---------- */
var ISSUE_REASONS = ['Arrived damaged or broken', 'Wrong item', 'Item missing', 'Not delivered yet', 'Other'];
function issue_(p) {
  var ref = String(p.ref || '').trim().toUpperCase(), mobile = digits_(p.phone);
  var reason = String(p.reason || ''), details = clean_(p.details, 500);
  if (!/^VZ-\d{6}-[A-Z0-9]{4}$/.test(ref) || mobile.length !== 10) return { ok: false, error: 'notfound' };
  if (ISSUE_REASONS.indexOf(reason) < 0) return { ok: false, error: 'reason' };
  var cache = CacheService.getScriptCache(), k = 'is:' + ref, tries = Number(cache.get(k) || 0);
  if (tries >= 3) return { ok: false, error: 'busy' };
  cache.put(k, String(tries + 1), 3600);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(ORDERS_TAB);
    var rows = sh.getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      var r = rows[i];
      if (String(r[0]).trim().toUpperCase() === ref && digits_(r[3]) === mobile) {
        var when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'd MMM, HH:mm');
        var line = '[' + when + '] PROBLEM: ' + reason + (details ? ' – ' + details : '');
        var notes = String(r[20] || '');
        sh.getRange(i + 1, 15).setValue('Problem reported');
        sh.getRange(i + 1, 21).setValue(notes ? notes + '\n' + line : line);
        try {
          MailApp.sendEmail(SUPPORT_EMAIL, 'Vedzo ' + ref + ': problem reported – ' + reason,
            'Order ' + ref + ' (' + r[2] + ', ' + digits_(r[3]) + ')\nProblem: ' + reason + '\n' + (details ? 'Details: ' + details + '\n' : '') +
            'Items: ' + String(r[7]).replace(/\n/g, '; ') + '\nTotal paid: ₹' + r[10] + '\nOrder status was: ' + r[14] +
            '\n\nThe customer was asked to email the unboxing video and photos to ' + SUPPORT_EMAIL + '.\n' +
            'Decide: replace or refund. Refund: pay back by UPI to the UPI ID that paid you, then fill Refund (R), Refund ref and date (S), ' +
            'Payment status = Refunded, Order status = Returned.\n' + SpreadsheetApp.getActive().getUrl());
        } catch (x) { console.error(x); }
        return { ok: true };
      }
    }
  } finally { lock.releaseLock(); }
  return { ok: false, error: 'notfound' };
}

/* ---------- helpers ---------- */
function livePrices_() {
  var out = {};
  try {
    var sh = SpreadsheetApp.openById(PRODUCTS_SHEET_ID).getSheetByName('Products');
    sh.getDataRange().getValues().slice(1).forEach(function (r) {
      var st = String(r[0]).toLowerCase();
      if ((st === 'live' || st === 'sample') && r[1]) out[String(r[1]).trim().toLowerCase()] = Number(r[3]) || 0;
    });
  } catch (x) { console.error(x); }
  return out;
}
function digits_(s) { var d = String(s || '').replace(/\D/g, ''); return d.slice(-10); }
function clean_(s, max) {
  s = String(s || '').replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s; // stop text being read as a formula
}

/** Run once from the editor (select testSetup, press Run) to grant permissions. */
function testSetup() {
  Logger.log(Object.keys(livePrices_()).length + ' products readable; orders tab: ' +
    !!SpreadsheetApp.getActive().getSheetByName(ORDERS_TAB));
}
