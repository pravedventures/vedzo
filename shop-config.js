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
  EMAIL: 'vedzo@praved.co.in',
  // Company phone number, digits only with country code, e.g. '919800000000'.
  // Leave empty to hide it everywhere. Never put a personal number here.
  PHONE: '919035444964',
  // true = customers can also send orders to this number on WhatsApp. Turn on only when it is on WhatsApp.
  WHATSAPP: false,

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
  FREE_DELIVERY_ABOVE: 0,

  // ===== Order system (Google Apps Script web app on the private "Vedzo – Orders" sheet) =====
  // Paste the web app URL (https://script.google.com/macros/s/.../exec). With it, orders save straight
  // into the Orders sheet and customers can use "Track my order". Empty = orders go by email only.
  ORDER_API: 'https://script.google.com/macros/s/AKfycbxu6lBLAaIjPTbikjVQ2ximQKDY8k_xHhcivaIG9aHtV8viQEarnGWFGvmp7A92DBkm/exec',

  // ===== Introductory offer =====
  // Shown on products whose mrp (regular price) is higher than price. Empty label = no offer text.
  OFFER_LABEL: 'Introductory price',
  OFFER_NOTE: 'until 31 January. The struck-out price is our regular price from 1 February.',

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
      id: 'brown-buddha-statue', size: [28, 12, 33],
      name: 'Brown Buddha Statue', category: 'statues', price: 1499, mrp: 2699,
      img: 'img/products/brown-buddha-statue.jpg', art: 'statue', bg: '#EFE8F7',
      desc: 'A calm Buddha bust with closed eyes, a beaded necklace and a glossy brown and copper finish. A strong centrepiece for a living room, study or meditation corner, and a thoughtful housewarming gift.',
      details: ['Handmade in resin', 'Glossy brown and copper finish', '33 cm tall, 28 cm wide', 'Weighs about 3 kg'],
      razorpay: ''
    },
    {
      id: 'kathakali-face-showpiece', size: [25, 16, 44],
      name: 'Kathakali Face Showpiece', category: 'statues', price: 999, mrp: 1799,
      img: 'img/products/kathakali-face-showpiece.jpg', art: 'statue', bg: '#FBEBD3',
      desc: 'A Kathakali face with a tall, detailed headdress and round halo, in an antique gold and copper finish on a black stand. A piece of Kerala for your shelf, entrance or office.',
      details: ['Handmade in resin', 'Antique gold and copper finish, black stand', '44 cm tall, 25 cm wide', 'Weighs about 1 kg'],
      razorpay: ''
    },
    {
      id: 'golden-buddha', size: [20, 12, 25],
      name: 'Blessing Buddha Statue', category: 'statues', price: 799, mrp: 1349,
      img: 'img/products/golden-buddha.jpg',
      images: ['img/products/golden-buddha.jpg', 'img/products/golden-buddha-shelf.jpg'],
      captions: ['', 'Bronze version at home. This item is gold.'],
      note: { title: "From our founder's bookshelf", text: 'The Buddha I keep near my books brings real positive energy. It feels like it is blessing us, just like its name.' },
      art: 'statue', bg: '#FBEBD3',
      desc: 'A seated Buddha with one hand raised in blessing, in a glossy gold finish. Sized for a shelf, desk or pooja room, and easy to gift. Expect a few small marks in the gold paint at the base and in the folds of the robe. The second photo shows the same design in a bronze finish; the piece you order here is gold.',
      details: ['Handmade in resin', 'Glossy gold finish', '25 cm tall, 20 cm wide', 'Weighs about 1 kg'],
      razorpay: ''
    },
    {
      id: 'baby-krishna-with-butter-pot', size: [14, 28, 20],
      name: 'Baby Krishna with Butter Pot', category: 'statues', price: 999, mrp: 1799,
      img: 'img/products/baby-krishna-butter-pot.jpg', art: 'statue', bg: '#E2F1E7',
      desc: "Baby Krishna kneeling beside his butter pot, with a peacock feather in his headband, painted in bright colours on a dark brown base. A sweet gift for a pooja room, a child's room or Janmashtami. This piece has a small unpainted white mark at the back of the waist, as seen in the photo.",
      details: ['Handmade in resin', 'Painted in bright colours, dark brown base', '20 cm tall, 14 cm wide, 28 cm deep', 'Weighs about 500 g'],
      razorpay: ''
    }
  ]
};
