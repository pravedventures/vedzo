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
  UPI_ID: '',
  UPI_NAME: 'PraVed Ventures',
  // A photo of your business UPI QR code, e.g. 'img/upi-qr.png'. Leave empty to hide.
  UPI_QR: '',

  // ===== Shop notes =====
  DELIVERY_NOTE: 'We confirm the delivery charge and expected date when we reply to your order.',
  MAIN_SITE: 'https://praved.co.in/',
  INSTAGRAM: 'https://www.instagram.com/praved_ventures/',

  categories: [
    { id: 'gifts',  name: 'Gifts',      note: 'Handmade resin statues and gift boxes' },
    { id: 'decor',  name: 'Home décor', note: 'Showpieces and figurines' },
    { id: 'spices', name: 'Spices',     note: 'Coming later' }
  ],

  // price and mrp are in rupees. mrp is optional (shows as a struck-out price).
  // img is optional; without it the product shows a drawing (art: statue, gift, jar or mug).
  // sample: true marks a demo product: the shop shows a "preview" banner and won't take orders for it.
  // Delete sample: true for real products. inStock: false shows "Sold out".
  products: [
    {
      id: 'resin-statue', sample: true,
      name: 'Handmade resin statue', category: 'gifts', price: 1499,
      img: '', art: 'statue', bg: '#EFE8F7',
      desc: 'A hand-poured epoxy resin statue, finished by hand. Every piece is one of a kind, so colours and patterns vary slightly.',
      details: ['Handmade epoxy resin', 'About 20 cm tall', 'Gift-wrapped on request'],
      razorpay: ''
    },
    {
      id: 'resin-figurine', sample: true,
      name: 'Resin figurine showpiece', category: 'decor', price: 899,
      img: '', art: 'statue', bg: '#DCE7EA',
      desc: 'A small resin figurine for a shelf, desk or entrance table.',
      details: ['Handmade epoxy resin', 'About 12 cm tall', 'Wipe clean with a dry cloth'],
      razorpay: ''
    },
    {
      id: 'thank-you-box', sample: true,
      name: 'Thank-you gift box', category: 'gifts', price: 799,
      img: '', art: 'gift', bg: '#FBEBD3',
      desc: 'A wrapped gift box with a small resin keepsake and a handwritten note, ready to send.',
      details: ['Resin keepsake inside', 'Handwritten note included', 'Ships wrapped'],
      razorpay: ''
    }
  ]
};
