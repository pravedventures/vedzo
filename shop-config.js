/*
  VEDZO SHOP SETTINGS AND PRODUCTS
  This is the only file you need to edit to run the shop.

  To add a product: copy one { ... } block in "products", change the details,
  and put its photo in the img/products/ folder (square photos look best, about 1000 x 1000).
*/
window.VEDZO = {

  // ===== How customers pay =====
  // 'order'    = customers send their order on WhatsApp or by email, then pay by UPI (use this now).
  // 'razorpay' = "Buy now" opens Razorpay checkout. Each product needs its Razorpay Payment Button id
  //              (starts with pl_) or a Razorpay payment link in "razorpay" below.
  //              A product without one keeps the WhatsApp/email order button.
  PAYMENT_MODE: 'order',

  // ===== Contact =====
  EMAIL: 'info@praved.co.in',
  // Official WhatsApp number, digits only with country code, e.g. '919800000000'.
  // Leave empty to hide WhatsApp everywhere. Never put a personal number here.
  PHONE: '',

  // ===== UPI (optional) =====
  // Business UPI ID, e.g. 'vedzo@okaxis'. Leave empty and the shop says
  // "we send payment details when we confirm your order".
  UPI_ID: 'pranavc615-2@okaxis',
  UPI_NAME: 'Pranav C',
  // true = show a "Pay with my UPI app" button. Only works with a MERCHANT/business UPI ID:
  // Google Pay blocks these links to personal UPI IDs. With false, customers copy the UPI ID and pay.
  UPI_LINK: false,
  // A photo of your business UPI QR code, e.g. 'img/upi-qr.png'. Leave empty to hide.
  UPI_QR: '',

  // ===== Product list =====
  // Products are read from the Google Sheet "Vedzo – Shop products – Dec 2026" (Drive > 07 Ventures > Vedzo).
  // The sheet must be shared as "Anyone with the link: Viewer". If it can't be read, the products below are used.
  SHEET_ID: '13OUcR4tVkeYYOp1774GmjPiQ6xitTdpCFe2Oxd_QW3I',

  // ===== Delivery charge (rupees) =====
  // Added to the bag total. FREE_DELIVERY_ABOVE: orders of this much or more get free delivery (0 = never free).
  // Set DELIVERY_FEE to 0 to go back to "we confirm the delivery charge when we reply".
  DELIVERY_FEE: 99,
  FREE_DELIVERY_ABOVE: 1999,

  // ===== Order system (Google Apps Script web app on the private "Vedzo – Orders" sheet) =====
  // Paste the web app URL (https://script.google.com/macros/s/.../exec). With it, orders save straight
  // into the Orders sheet and customers can use "Track my order". Empty = orders go by email only.
  ORDER_API: 'https://script.google.com/macros/s/AKfycbxu6lBLAaIjPTbikjVQ2ximQKDY8k_xHhcivaIG9aHtV8viQEarnGWFGvmp7A92DBkm/exec',

  // ===== Shop notes =====
  DELIVERY_NOTE: 'We confirm the delivery charge and expected date when we reply to your order.',
  MAIN_SITE: 'https://praved.co.in/',
  INSTAGRAM: 'https://www.instagram.com/praved_ventures/',

  categories: [
    { id: 'statues',      name: 'Statues & showpieces', note: 'Handmade resin figurines and décor' },
    { id: 'return-gifts', name: 'Return gifts',         note: 'Keychains, magnets, coasters in packs' },
    { id: 'hampers',      name: 'Hampers',              note: 'Festive and corporate gift boxes' },
    { id: 'personalised', name: 'Personalised',         note: 'Names, dates or a photo set in resin' },
    { id: 'spices',       name: 'Spices',               note: 'Coming later' }
  ],

  // price and mrp are in rupees. mrp is optional (shows as a struck-out price).
  // images: up to 4 photo URLs, first is the main one (or img for one photo). Without photos the product shows a drawing (art: statue, gift, jar, box or mug).
  // size: [length, breadth, height] in cm.
  // sample: true marks a demo product: the shop shows a "preview" banner and won't take orders for it.
  // Delete sample: true for real products. inStock: false shows "Sold out".
  // A category only shows on the shop once it has at least one product.
  products: [
    {
      id: 'ganesha-figurine', sample: true, size: [10, 8, 15],
      name: 'Resin Ganesha figurine', category: 'statues', price: 1499,
      img: '', art: 'statue', bg: '#EFE8F7',
      desc: 'A hand-poured resin Ganesha, finished by hand in Kerala. A favourite for housewarmings and Diwali. Each piece is slightly different.',
      details: ['Handmade epoxy resin', 'About 15 cm tall', 'Packed in a rigid gift box'],
      razorpay: ''
    },
    {
      id: 'kathakali-showpiece', sample: true, size: [14, 6, 18],
      name: 'Kathakali face showpiece', category: 'statues', price: 1799,
      img: '', art: 'statue', bg: '#FBEBD3',
      desc: 'A Kathakali face in handmade resin, a little piece of Kerala for a shelf or desk.',
      details: ['Handmade epoxy resin', 'About 18 cm tall', 'Packed in a rigid gift box'],
      razorpay: ''
    },
    {
      id: 'ocean-paperweight', sample: true, size: [8, 8, 5],
      name: 'Ocean resin paperweight', category: 'statues', price: 699,
      img: '', art: 'jar', bg: '#DCE7EA',
      desc: 'Waves of blue and white set in clear resin. Desk décor and an easy corporate gift.',
      details: ['Handmade epoxy resin', 'About 8 cm across', 'Gift-wrapped on request'],
      razorpay: ''
    },
    {
      id: 'keychains-10', sample: true, size: [4, 3, 1],
      name: 'Mini resin keychains, pack of 10', category: 'return-gifts', price: 899,
      img: '', art: 'gift', bg: '#E2F1E7',
      desc: 'Small handmade resin keychains for birthday, wedding and housewarming return gifts. Packs of 25 and 50 on request.',
      details: ['10 keychains, mixed colours', 'Individually bagged', 'Bulk packs on request'],
      razorpay: ''
    },
    {
      id: 'festive-box', sample: true, size: [25, 20, 10],
      name: 'Festive gift box', category: 'hampers', price: 1299,
      img: '', art: 'gift', bg: '#FBEBD3',
      desc: 'A small resin figurine, a candle, a coaster and a card, packed and ready to give.',
      details: ['Resin figurine, candle, coaster, card', 'Ships wrapped', 'Corporate orders welcome'],
      razorpay: ''
    },
    {
      id: 'name-keepsake', sample: true, size: [12, 2, 8],
      name: 'Name keepsake in resin', category: 'personalised', price: 999,
      img: '', art: 'box', bg: '#EFE8F7',
      desc: 'A name, initials or a date set in resin. Made to order, so it takes a little longer to dispatch. Add the text in the order note.',
      details: ['Made to order', 'Your text in the order note', 'Dispatch in 7 to 10 days'],
      razorpay: ''
    }
  ]
};
