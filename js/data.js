/* ============================================================
   LUXORA — data.js
   Complete product dataset — 36 products across 6 categories
   All images reference local assets/images/products/
   ============================================================ */

const PRODUCTS = [

  /* ═══════════════════════════════════════════
     T-SHIRTS
  ═══════════════════════════════════════════ */
  {
    id: 1,
    name: "Essential White Crew",
    brand: "LUXORA Essentials",
    category: "T-Shirts",
    price: 68,
    oldPrice: 90,
    discount: 24,
    rating: 4.8,
    reviews: 214,
    image: "assets/images/products/tshirts/tshirt-white.jpg",
    images: [
      "assets/images/products/tshirts/tshirt-white.jpg",
      "assets/images/products/tshirts/tshirt-gray.jpg",
      "assets/images/products/tshirts/tshirt-navy.jpg"
    ],
    description: "Crafted from 100% Pima cotton, this essential crew-neck t-shirt offers an impeccably clean silhouette. The heavyweight fabric drapes beautifully and resists shrinking through repeated washing.",
    colors: ["#FFFFFF", "#1a1a1a", "#4a5568"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 48,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 2,
    name: "Midnight Black Tee",
    brand: "LUXORA Essentials",
    category: "T-Shirts",
    price: 72,
    oldPrice: 95,
    discount: 24,
    rating: 4.9,
    reviews: 387,
    image: "assets/images/products/tshirts/tshirt-black.jpg",
    images: [
      "assets/images/products/tshirts/tshirt-black.jpg",
      "assets/images/products/tshirts/tshirt-white.jpg",
      "assets/images/products/tshirts/tshirt-stripe.jpg"
    ],
    description: "A wardrobe cornerstone. Our midnight black tee is built from ultra-fine Egyptian cotton with a relaxed yet structured fit. Deep, rich black that maintains its intensity wash after wash.",
    colors: ["#0d0d0d", "#FFFFFF", "#6b7280"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 62,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 3,
    name: "Storm Gray Luxe Tee",
    brand: "LUXORA Essentials",
    category: "T-Shirts",
    price: 75,
    oldPrice: 95,
    discount: 21,
    rating: 4.7,
    reviews: 156,
    image: "assets/images/products/tshirts/tshirt-gray.jpg",
    images: [
      "assets/images/products/tshirts/tshirt-gray.jpg",
      "assets/images/products/tshirts/tshirt-white.jpg",
      "assets/images/products/tshirts/tshirt-black.jpg"
    ],
    description: "Heathered storm gray crafted from a luxurious cotton-modal blend. The naturally soft hand feel and elevated drape make this the most comfortable tee you'll ever own.",
    colors: ["#6b7280", "#FFFFFF", "#1a1a1a"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 35,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 4,
    name: "Navy Heritage Tee",
    brand: "Maison Craft",
    category: "T-Shirts",
    price: 89,
    oldPrice: 115,
    discount: 23,
    rating: 4.6,
    reviews: 98,
    image: "assets/images/products/tshirts/tshirt-navy.jpg",
    images: [
      "assets/images/products/tshirts/tshirt-navy.jpg",
      "assets/images/products/tshirts/tshirt-stripe.jpg",
      "assets/images/products/tshirts/tshirt-gray.jpg"
    ],
    description: "Deep navy heritage tee with subtle texture weave. Made from certified organic cotton with a classic fit that flatters every build. Finished with tonal stitching for quiet luxury.",
    colors: ["#1e3a5f", "#374151", "#FFFFFF"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 28,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 5,
    name: "Breton Stripe Classic",
    brand: "Maison Craft",
    category: "T-Shirts",
    price: 95,
    oldPrice: 125,
    discount: 24,
    rating: 4.5,
    reviews: 73,
    image: "assets/images/products/tshirts/tshirt-stripe.jpg",
    images: [
      "assets/images/products/tshirts/tshirt-stripe.jpg",
      "assets/images/products/tshirts/tshirt-navy.jpg",
      "assets/images/products/tshirts/tshirt-white.jpg"
    ],
    description: "A timeless Breton stripe in navy and cream. Premium 2x2 rib cotton construction with a relaxed crew neck and extended sleeves. An effortlessly elegant casual essential.",
    colors: ["#1e3a5f", "#FFFFFF"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 22,
    isNew: false,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 6,
    name: "V-Neck Silk-Touch Tee",
    brand: "Atelier Soft",
    category: "T-Shirts",
    price: 110,
    oldPrice: 145,
    discount: 24,
    rating: 4.8,
    reviews: 142,
    image: "assets/images/products/tshirts/tshirt-vneck.jpg",
    images: [
      "assets/images/products/tshirts/tshirt-vneck.jpg",
      "assets/images/products/tshirts/tshirt-gray.jpg",
      "assets/images/products/tshirts/tshirt-white.jpg"
    ],
    description: "Ultra-refined V-neck with a silk-touch Tencel™ and cotton blend fabric. Exceptionally lightweight with a smooth, luminous finish. The premium V-neck for modern dressing.",
    colors: ["#c8b89a", "#374151", "#FFFFFF"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 18,
    isNew: true,
    isFeatured: true,
    isBestSeller: false
  },

  /* ═══════════════════════════════════════════
     SHOES
  ═══════════════════════════════════════════ */
  {
    id: 7,
    name: "Tempo Runner Scarlet",
    brand: "STRIDE",
    category: "Shoes",
    price: 185,
    oldPrice: 230,
    discount: 20,
    rating: 4.9,
    reviews: 512,
    image: "assets/images/products/shoes/sneaker-red.jpg",
    images: [
      "assets/images/products/shoes/sneaker-red.jpg",
      "assets/images/products/shoes/sneaker-white.jpg",
      "assets/images/products/shoes/sneaker-black.jpg"
    ],
    description: "Bold scarlet performance sneakers with adaptive cushioning technology. The knit upper delivers breathability while the carbon-infused sole plate delivers explosive energy return.",
    colors: ["#dc2626", "#FFFFFF", "#111111"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    stock: 34,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 8,
    name: "Cloud Step White",
    brand: "STRIDE",
    category: "Shoes",
    price: 195,
    oldPrice: 245,
    discount: 20,
    rating: 4.8,
    reviews: 289,
    image: "assets/images/products/shoes/sneaker-white.jpg",
    images: [
      "assets/images/products/shoes/sneaker-white.jpg",
      "assets/images/products/shoes/sneaker-gray.jpg",
      "assets/images/products/shoes/sneaker-black.jpg"
    ],
    description: "Premium white leather sneakers with a sculpted EVA midsole for all-day comfort. Clean, minimal silhouette with subtle tonal stitching and a hand-stitched leather upper.",
    colors: ["#FFFFFF", "#d1d5db", "#111111"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    stock: 27,
    isNew: true,
    isFeatured: true,
    isBestSeller: false
  },
  {
    id: 9,
    name: "Noir Stealth Low",
    brand: "STRIDE",
    category: "Shoes",
    price: 210,
    oldPrice: 265,
    discount: 21,
    rating: 4.7,
    reviews: 198,
    image: "assets/images/products/shoes/sneaker-black.jpg",
    images: [
      "assets/images/products/shoes/sneaker-black.jpg",
      "assets/images/products/shoes/sneaker-gray.jpg",
      "assets/images/products/shoes/sneaker-white.jpg"
    ],
    description: "All-black tonal low-top with a premium nubuck upper and triple-density foam sole. The black-on-black aesthetic achieves invisible luxury — always appropriate, always striking.",
    colors: ["#111111", "#374151", "#FFFFFF"],
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: 19,
    isNew: false,
    isFeatured: false,
    isBestSeller: true
  },
  {
    id: 10,
    name: "Cognac Cap-Toe Oxford",
    brand: "Croft & Barrow",
    category: "Shoes",
    price: 320,
    oldPrice: 420,
    discount: 24,
    rating: 4.9,
    reviews: 87,
    image: "assets/images/products/shoes/oxford-brown.jpg",
    images: [
      "assets/images/products/shoes/oxford-brown.jpg",
      "assets/images/products/shoes/loafer-tan.jpg",
      "assets/images/products/shoes/boot-black.jpg"
    ],
    description: "Handcrafted cognac cap-toe Oxford in full-grain leather. Goodyear welted construction ensures longevity and resolability. The definitive formal shoe for the discerning gentleman.",
    colors: ["#8B4513", "#2c1810", "#D2691E"],
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: 12,
    isNew: false,
    isFeatured: true,
    isBestSeller: false
  },
  {
    id: 11,
    name: "Venetian Loafer Tan",
    brand: "Croft & Barrow",
    category: "Shoes",
    price: 295,
    oldPrice: 380,
    discount: 22,
    rating: 4.8,
    reviews: 65,
    image: "assets/images/products/shoes/loafer-tan.jpg",
    images: [
      "assets/images/products/shoes/loafer-tan.jpg",
      "assets/images/products/shoes/oxford-brown.jpg",
      "assets/images/products/shoes/boot-black.jpg"
    ],
    description: "Italian-inspired slip-on loafer in hand-burnished tan calfskin. Penny bar detail with contrast stitching. Leather-lined interior and Opanka construction for weightless wear.",
    colors: ["#C4A35A", "#8B4513", "#1a1a1a"],
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: 9,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 12,
    name: "Storm Chelsea Boot",
    brand: "Northern Edge",
    category: "Shoes",
    price: 345,
    oldPrice: 445,
    discount: 22,
    rating: 4.7,
    reviews: 134,
    image: "assets/images/products/shoes/boot-black.jpg",
    images: [
      "assets/images/products/shoes/boot-black.jpg",
      "assets/images/products/shoes/oxford-brown.jpg",
      "assets/images/products/shoes/sneaker-black.jpg"
    ],
    description: "Sleek black Chelsea boot in water-resistant pebbled leather. Elastic side gores for effortless on-off. Commando rubber sole with exceptional grip on wet urban terrain.",
    colors: ["#111111", "#3d2c2c", "#4a4a4a"],
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: 21,
    isNew: false,
    isFeatured: false,
    isBestSeller: true
  },
  {
    id: 13,
    name: "Slate Urban Runner",
    brand: "STRIDE",
    category: "Shoes",
    price: 175,
    oldPrice: 220,
    discount: 20,
    rating: 4.6,
    reviews: 231,
    image: "assets/images/products/shoes/sneaker-gray.jpg",
    images: [
      "assets/images/products/shoes/sneaker-gray.jpg",
      "assets/images/products/shoes/sneaker-white.jpg",
      "assets/images/products/shoes/sneaker-black.jpg"
    ],
    description: "Slate gray knit runner engineered for the urban commute. Responsive foam cushioning with a seamless flyknit upper that adapts to your foot's natural movement.",
    colors: ["#6b7280", "#FFFFFF", "#111111"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    stock: 41,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },

  /* ═══════════════════════════════════════════
     BAGS
  ═══════════════════════════════════════════ */
  {
    id: 14,
    name: "Structured Tote Cognac",
    brand: "Maison Craft",
    category: "Bags",
    price: 485,
    oldPrice: 620,
    discount: 22,
    rating: 4.9,
    reviews: 176,
    image: "assets/images/products/bags/tote-brown.jpg",
    images: [
      "assets/images/products/bags/tote-brown.jpg",
      "assets/images/products/bags/shoulder-tan.jpg",
      "assets/images/products/bags/crossbody-black.jpg"
    ],
    description: "A generously proportioned structured tote in vegetable-tanned cognac leather. Brass hardware, interior organization pockets, and a removable crossbody strap for versatile carrying.",
    colors: ["#8B4513", "#1a1a1a", "#C4A35A"],
    sizes: [],
    stock: 8,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 15,
    name: "Velvet Evening Clutch",
    brand: "Atelier Soft",
    category: "Bags",
    price: 225,
    oldPrice: 295,
    discount: 24,
    rating: 4.8,
    reviews: 94,
    image: "assets/images/products/bags/clutch-black.jpg",
    images: [
      "assets/images/products/bags/clutch-black.jpg",
      "assets/images/products/bags/crossbody-black.jpg",
      "assets/images/products/bags/shoulder-tan.jpg"
    ],
    description: "Sleek midnight black velvet evening clutch with a concealed magnetic clasp and gold chain strap. Compact enough for the essentials, luxurious enough for any occasion.",
    colors: ["#111111", "#2c1c2e", "#1e3a5f"],
    sizes: [],
    stock: 14,
    isNew: true,
    isFeatured: true,
    isBestSeller: false
  },
  {
    id: 16,
    name: "Heritage Leather Backpack",
    brand: "Voyager & Co.",
    category: "Bags",
    price: 560,
    oldPrice: 720,
    discount: 22,
    rating: 4.8,
    reviews: 203,
    image: "assets/images/products/bags/backpack-leather.jpg",
    images: [
      "assets/images/products/bags/backpack-leather.jpg",
      "assets/images/products/bags/backpack-black.jpg",
      "assets/images/products/bags/tote-brown.jpg"
    ],
    description: "Full-grain leather roll-top backpack with hand-cut rolled handles and solid brass buckles. Laptop compartment, 15L capacity, and a padded back panel that molds to your posture.",
    colors: ["#8B4513", "#1a1a1a", "#556B2F"],
    sizes: [],
    stock: 6,
    isNew: false,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 17,
    name: "Urban Tech Backpack",
    brand: "Voyager & Co.",
    category: "Bags",
    price: 285,
    oldPrice: 365,
    discount: 22,
    rating: 4.7,
    reviews: 318,
    image: "assets/images/products/bags/backpack-black.jpg",
    images: [
      "assets/images/products/bags/backpack-black.jpg",
      "assets/images/products/bags/backpack-leather.jpg",
      "assets/images/products/bags/crossbody-black.jpg"
    ],
    description: "Matte black tech backpack with ballistic nylon construction and RFID-blocking pockets. Dedicated laptop sleeve fits up to 16\" hidden back pocket, USB-A passthrough port.",
    colors: ["#111111", "#374151", "#1e3a5f"],
    sizes: [],
    stock: 24,
    isNew: false,
    isFeatured: false,
    isBestSeller: true
  },
  {
    id: 18,
    name: "Sahara Shoulder Bag",
    brand: "Maison Craft",
    category: "Bags",
    price: 395,
    oldPrice: 510,
    discount: 23,
    rating: 4.7,
    reviews: 87,
    image: "assets/images/products/bags/shoulder-tan.jpg",
    images: [
      "assets/images/products/bags/shoulder-tan.jpg",
      "assets/images/products/bags/tote-brown.jpg",
      "assets/images/products/bags/clutch-black.jpg"
    ],
    description: "Sand-toned leather shoulder bag with a flap closure and interchangeable straps. Signature braided handle in matching leather with antique brass hardware and suede interior.",
    colors: ["#C4A35A", "#8B4513", "#FFFFFF"],
    sizes: [],
    stock: 11,
    isNew: true,
    isFeatured: true,
    isBestSeller: false
  },
  {
    id: 19,
    name: "Noir Crossbody Mini",
    brand: "Atelier Soft",
    category: "Bags",
    price: 195,
    oldPrice: 255,
    discount: 24,
    rating: 4.6,
    reviews: 127,
    image: "assets/images/products/bags/crossbody-black.jpg",
    images: [
      "assets/images/products/bags/crossbody-black.jpg",
      "assets/images/products/bags/clutch-black.jpg",
      "assets/images/products/bags/backpack-black.jpg"
    ],
    description: "Minimal black crossbody in smooth pebbled leather. Adjustable strap, zip-top closure, and two interior card slots. The effortless everyday companion for the modern minimalist.",
    colors: ["#111111", "#2c1c2e", "#1e3a5f"],
    sizes: [],
    stock: 33,
    isNew: false,
    isFeatured: false,
    isBestSeller: false
  },

  /* ═══════════════════════════════════════════
     WATCHES
  ═══════════════════════════════════════════ */
  {
    id: 20,
    name: "Aureum Gold Automatic",
    brand: "Tempus",
    category: "Watches",
    price: 1250,
    oldPrice: 1590,
    discount: 21,
    rating: 5.0,
    reviews: 58,
    image: "assets/images/products/watches/watch-gold.jpg",
    images: [
      "assets/images/products/watches/watch-gold.jpg",
      "assets/images/products/watches/watch-silver.jpg",
      "assets/images/products/watches/watch-white-dial.jpg"
    ],
    description: "Swiss-made automatic movement with 42-hour power reserve. Yellow gold PVD-coated case, sunburst champagne dial, and hand-stitched Mississippi alligator leather strap. A timepiece of heirloom quality.",
    colors: ["#c9a96e", "#C0C0C0", "#1a1a1a"],
    sizes: ["38mm", "42mm"],
    stock: 4,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 21,
    name: "Argentum GMT Silver",
    brand: "Tempus",
    category: "Watches",
    price: 985,
    oldPrice: 1240,
    discount: 21,
    rating: 4.9,
    reviews: 112,
    image: "assets/images/products/watches/watch-silver.jpg",
    images: [
      "assets/images/products/watches/watch-silver.jpg",
      "assets/images/products/watches/watch-gold.jpg",
      "assets/images/products/watches/watch-chronograph.jpg"
    ],
    description: "Polished stainless steel GMT watch with sapphire crystal glass and 100m water resistance. Silver dial with luminous indices, date complication, and a professional-grade movement.",
    colors: ["#C0C0C0", "#c9a96e", "#111111"],
    sizes: ["40mm", "44mm"],
    stock: 7,
    isNew: false,
    isFeatured: true,
    isBestSeller: false
  },
  {
    id: 22,
    name: "Obsidian Black Diver",
    brand: "Tempus",
    category: "Watches",
    price: 895,
    oldPrice: 1150,
    discount: 22,
    rating: 4.8,
    reviews: 167,
    image: "assets/images/products/watches/watch-black.jpg",
    images: [
      "assets/images/products/watches/watch-black.jpg",
      "assets/images/products/watches/watch-silver.jpg",
      "assets/images/products/watches/watch-chronograph.jpg"
    ],
    description: "Professional diving watch with 300m water resistance. DLC-coated case in matte black, Super-LumiNova dial for night visibility, rotating ceramic bezel, and a signed crown with triple-lock system.",
    colors: ["#111111", "#C0C0C0", "#1e3a5f"],
    sizes: ["42mm", "44mm"],
    stock: 11,
    isNew: true,
    isFeatured: false,
    isBestSeller: true
  },
  {
    id: 23,
    name: "Blanc Classic Dress Watch",
    brand: "Atelier Horlogé",
    category: "Watches",
    price: 745,
    oldPrice: 950,
    discount: 22,
    rating: 4.8,
    reviews: 93,
    image: "assets/images/products/watches/watch-white-dial.jpg",
    images: [
      "assets/images/products/watches/watch-white-dial.jpg",
      "assets/images/products/watches/watch-gold.jpg",
      "assets/images/products/watches/watch-silver.jpg"
    ],
    description: "Ultra-thin dress watch with a pure white lacquered dial and rose gold dauphine hands. 36mm case in polished 316L steel. A masterwork of classical horology for formal occasions.",
    colors: ["#FFFFFF", "#C0C0C0", "#c9a96e"],
    sizes: ["36mm", "38mm"],
    stock: 5,
    isNew: true,
    isFeatured: true,
    isBestSeller: false
  },
  {
    id: 24,
    name: "Chronoforce Sport",
    brand: "Tempus",
    category: "Watches",
    price: 1095,
    oldPrice: 1395,
    discount: 22,
    rating: 4.7,
    reviews: 78,
    image: "assets/images/products/watches/watch-chronograph.jpg",
    images: [
      "assets/images/products/watches/watch-chronograph.jpg",
      "assets/images/products/watches/watch-black.jpg",
      "assets/images/products/watches/watch-silver.jpg"
    ],
    description: "Column-wheel flyback chronograph with a 60-minute register and 12-hour counter. Titanium case reduces weight by 40% versus steel. Integrated pushers and a monopusher functionality.",
    colors: ["#4a4a4a", "#C0C0C0", "#111111"],
    sizes: ["42mm", "44mm"],
    stock: 8,
    isNew: false,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 25,
    name: "Rose Lumière Quartz",
    brand: "Atelier Horlogé",
    category: "Watches",
    price: 595,
    oldPrice: 760,
    discount: 22,
    rating: 4.7,
    reviews: 134,
    image: "assets/images/products/watches/watch-rose-gold.jpg",
    images: [
      "assets/images/products/watches/watch-rose-gold.jpg",
      "assets/images/products/watches/watch-white-dial.jpg",
      "assets/images/products/watches/watch-gold.jpg"
    ],
    description: "Rose gold IP-plated case with a blush sunray dial and diamond hour markers. Japanese quartz movement with ±15 seconds annual accuracy. A statement piece of feminine luxury.",
    colors: ["#B76E79", "#c9a96e", "#FFFFFF"],
    sizes: ["32mm", "36mm"],
    stock: 16,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },

  /* ═══════════════════════════════════════════
     JACKETS
  ═══════════════════════════════════════════ */
  {
    id: 26,
    name: "Moto Noir Leather Jacket",
    brand: "Northern Edge",
    category: "Jackets",
    price: 685,
    oldPrice: 875,
    discount: 22,
    rating: 4.9,
    reviews: 245,
    image: "assets/images/products/jackets/jacket-black-leather.jpg",
    images: [
      "assets/images/products/jackets/jacket-black-leather.jpg",
      "assets/images/products/jackets/jacket-bomber.jpg",
      "assets/images/products/jackets/jacket-wool-coat.jpg"
    ],
    description: "Italian nappa leather moto jacket with asymmetric front zip and quilted shoulder panels. Perfectly weighted at 1.2mm thickness — protective without stiffness, breaking in with every wear.",
    colors: ["#111111", "#3d2c2c", "#8B4513"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 14,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 27,
    name: "Cascade Parka Forest",
    brand: "Northern Edge",
    category: "Jackets",
    price: 425,
    oldPrice: 545,
    discount: 22,
    rating: 4.7,
    reviews: 189,
    image: "assets/images/products/jackets/jacket-parka-green.jpg",
    images: [
      "assets/images/products/jackets/jacket-parka-green.jpg",
      "assets/images/products/jackets/jacket-denim.jpg",
      "assets/images/products/jackets/jacket-bomber.jpg"
    ],
    description: "Waterproof mid-length parka in forest green with 600-fill responsible down insulation. Seam-sealed shell, adjustable tunnel hood, and two handwarmer pockets plus an internal chest pocket.",
    colors: ["#3d5a30", "#1e3a5f", "#111111"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 28,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 28,
    name: "Selvedge Denim Jacket",
    brand: "Maison Craft",
    category: "Jackets",
    price: 365,
    oldPrice: 475,
    discount: 23,
    rating: 4.8,
    reviews: 156,
    image: "assets/images/products/jackets/jacket-denim.jpg",
    images: [
      "assets/images/products/jackets/jacket-denim.jpg",
      "assets/images/products/jackets/jacket-parka-green.jpg",
      "assets/images/products/jackets/jacket-bomber.jpg"
    ],
    description: "Japanese selvedge denim trucker jacket in a rich indigo wash. Single-piece back yoke, horn buttons, and contrast stitching. The kind of jacket that only gets better over years of wearing.",
    colors: ["#1a3a6b", "#374151", "#111111"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 19,
    isNew: false,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 29,
    name: "Midnight Bomber Jacket",
    brand: "Northern Edge",
    category: "Jackets",
    price: 445,
    oldPrice: 570,
    discount: 22,
    rating: 4.7,
    reviews: 98,
    image: "assets/images/products/jackets/jacket-bomber.jpg",
    images: [
      "assets/images/products/jackets/jacket-bomber.jpg",
      "assets/images/products/jackets/jacket-black-leather.jpg",
      "assets/images/products/jackets/jacket-denim.jpg"
    ],
    description: "Satin-finish MA-1 bomber in midnight navy. Ribbed collar, cuffs, and hem. Reversible to an orange interior for dual styling options. An impeccably updated take on the bomber classic.",
    colors: ["#1a1a3e", "#111111", "#8B4513"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 22,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 30,
    name: "Cashmere Overcoat Black",
    brand: "Maison Craft",
    category: "Jackets",
    price: 890,
    oldPrice: 1150,
    discount: 23,
    rating: 5.0,
    reviews: 67,
    image: "assets/images/products/jackets/jacket-wool-coat.jpg",
    images: [
      "assets/images/products/jackets/jacket-wool-coat.jpg",
      "assets/images/products/jackets/jacket-black-leather.jpg",
      "assets/images/products/jackets/jacket-bomber.jpg"
    ],
    description: "Long-line overcoat in 80% cashmere / 20% wool blend. Peak lapels, hand-padded shoulders, and double-breasted front with horn buttons. An enduring piece of sartorial excellence.",
    colors: ["#111111", "#1a1a1a", "#4a4a4a"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 6,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },

  /* ═══════════════════════════════════════════
     ACCESSORIES
  ═══════════════════════════════════════════ */
  {
    id: 31,
    name: "Aviator Gold Lens",
    brand: "Solar Vault",
    category: "Accessories",
    price: 195,
    oldPrice: 250,
    discount: 22,
    rating: 4.8,
    reviews: 312,
    image: "assets/images/products/accessories/sunglasses-aviator.jpg",
    images: [
      "assets/images/products/accessories/sunglasses-aviator.jpg",
      "assets/images/products/accessories/sunglasses-round.jpg"
    ],
    description: "Gold metal aviator frames with polarized gradient lenses. Adjustable nose pads, spring-hinged temples, and 100% UV400 protection. Timeless silhouette, flawless execution.",
    colors: ["#c9a96e", "#C0C0C0", "#111111"],
    sizes: [],
    stock: 45,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 32,
    name: "Round Acetate Noir",
    brand: "Solar Vault",
    category: "Accessories",
    price: 175,
    oldPrice: 225,
    discount: 22,
    rating: 4.7,
    reviews: 198,
    image: "assets/images/products/accessories/sunglasses-round.jpg",
    images: [
      "assets/images/products/accessories/sunglasses-round.jpg",
      "assets/images/products/accessories/sunglasses-aviator.jpg"
    ],
    description: "Hand-cut black acetate round frames with flat CR-39 mineral lenses. Brass-reinforced hinges and a matte finish. Classic, intellectual, and unmistakably cool.",
    colors: ["#111111", "#3d2c2c", "#1e3a5f"],
    sizes: [],
    stock: 38,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 33,
    name: "Obsidian Bifold Wallet",
    brand: "Croft & Barrow",
    category: "Accessories",
    price: 145,
    oldPrice: 185,
    discount: 22,
    rating: 4.8,
    reviews: 276,
    image: "assets/images/products/accessories/wallet-black.jpg",
    images: [
      "assets/images/products/accessories/wallet-black.jpg",
      "assets/images/products/accessories/belt-brown.jpg"
    ],
    description: "Slim bifold wallet in full-grain black leather with RFID-blocking technology. Eight card slots, two cash compartments, and a minimalist silhouette that won't bulk your pocket.",
    colors: ["#111111", "#8B4513", "#C4A35A"],
    sizes: [],
    stock: 67,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 34,
    name: "Woven Leather Belt Tan",
    brand: "Croft & Barrow",
    category: "Accessories",
    price: 125,
    oldPrice: 160,
    discount: 22,
    rating: 4.6,
    reviews: 143,
    image: "assets/images/products/accessories/belt-brown.jpg",
    images: [
      "assets/images/products/accessories/belt-brown.jpg",
      "assets/images/products/accessories/wallet-black.jpg"
    ],
    description: "Braided tan leather belt with a sterling silver pin buckle. Hand-finished edges and a tapered tail. Available in sizes 28–44 with a solid brass central bar for longevity.",
    colors: ["#C4A35A", "#8B4513", "#111111"],
    sizes: ["28", "30", "32", "34", "36", "38", "40", "42", "44"],
    stock: 54,
    isNew: false,
    isFeatured: false,
    isBestSeller: false
  },
  {
    id: 35,
    name: "Aria Over-Ear Headphones",
    brand: "Audient",
    category: "Accessories",
    price: 395,
    oldPrice: 510,
    discount: 23,
    rating: 4.9,
    reviews: 421,
    image: "assets/images/products/accessories/headphones.jpg",
    images: [
      "assets/images/products/accessories/headphones.jpg"
    ],
    description: "Premium over-ear wireless headphones with 40mm beryllium-coated drivers. 35-hour battery, active noise cancellation, and memory foam ear cushions wrapped in perforated Nappa leather.",
    colors: ["#111111", "#C0C0C0", "#c9a96e"],
    sizes: [],
    stock: 29,
    isNew: false,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 36,
    name: "Silk Pocket Square Ivory",
    brand: "Maison Craft",
    category: "Accessories",
    price: 95,
    oldPrice: 125,
    discount: 24,
    rating: 4.7,
    reviews: 89,
    image: "assets/images/products/accessories/scarf-silk.jpg",
    images: [
      "assets/images/products/accessories/scarf-silk.jpg"
    ],
    description: "Hand-rolled silk pocket square in ivory with a delicate jacquard border. 33x33cm, made from 100% mulberry silk. The subtle detail that elevates any formal look to extraordinary.",
    colors: ["#f5f0e8", "#c9a96e", "#1e3a5f"],
    sizes: [],
    stock: 43,
    isNew: true,
    isFeatured: false,
    isBestSeller: false
  }
];

/* ─── Category Metadata ─── */
const CATEGORIES = [
  {
    id: "tshirts",
    name: "T-Shirts",
    slug: "T-Shirts",
    description: "Premium cotton essentials, crafted for modern living",
    image: "assets/images/categories/tshirts.jpg",
    count: PRODUCTS.filter(p => p.category === "T-Shirts").length
  },
  {
    id: "shoes",
    name: "Shoes",
    slug: "Shoes",
    description: "From heritage craftsmanship to performance engineering",
    image: "assets/images/categories/shoes.jpg",
    count: PRODUCTS.filter(p => p.category === "Shoes").length
  },
  {
    id: "bags",
    name: "Bags",
    slug: "Bags",
    description: "Structured leather goods designed to last a lifetime",
    image: "assets/images/categories/bags.jpg",
    count: PRODUCTS.filter(p => p.category === "Bags").length
  },
  {
    id: "watches",
    name: "Watches",
    slug: "Watches",
    description: "Fine horology for those who understand time",
    image: "assets/images/categories/watches.jpg",
    count: PRODUCTS.filter(p => p.category === "Watches").length
  },
  {
    id: "jackets",
    name: "Jackets",
    slug: "Jackets",
    description: "Elevated outerwear for every season and occasion",
    image: "assets/images/categories/jackets.jpg",
    count: PRODUCTS.filter(p => p.category === "Jackets").length
  },
  {
    id: "accessories",
    name: "Accessories",
    slug: "Accessories",
    description: "The finishing touches that define a complete look",
    image: "assets/images/categories/accessories.jpg",
    count: PRODUCTS.filter(p => p.category === "Accessories").length
  }
];

/* ─── Testimonials ─── */
const TESTIMONIALS = [
  {
    id: 1,
    name: "Sophia Marchetti",
    avatar: "assets/images/avatars/avatar1.jpg",
    rating: 5,
    text: "The Structured Tote Cognac is beyond anything I expected. The leather quality is extraordinary, and after six months it's already developing the most beautiful patina. LUXORA gets it right.",
    product: "Structured Tote Cognac"
  },
  {
    id: 2,
    name: "James Whitfield",
    avatar: "assets/images/avatars/avatar2.jpg",
    rating: 5,
    text: "Bought the Aureum Gold Automatic as a treat to myself and it exceeded every expectation. The movement is buttery smooth, the finishing immaculate. Genuinely heirloom quality.",
    product: "Aureum Gold Automatic"
  },
  {
    id: 3,
    name: "Amara Chen",
    avatar: "assets/images/avatars/avatar3.jpg",
    rating: 5,
    text: "LUXORA's Essential White Crew is the only t-shirt I'll ever buy again. The Pima cotton is extraordinary — softer than anything I've found at double the price. Restocked my entire wardrobe.",
    product: "Essential White Crew"
  },
  {
    id: 4,
    name: "Lucas Ferreira",
    avatar: "assets/images/avatars/avatar4.jpg",
    rating: 5,
    text: "The Cognac Cap-Toe Oxford is everything I wanted in a formal shoe. The Goodyear welt, the hand-finished leather, the perfect fit — I get compliments every time I wear them.",
    product: "Cognac Cap-Toe Oxford"
  }
];

/* ─── Helper Functions ─── */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function getProductsByCategory(category) {
  if (!category || category === 'All') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.isFeatured).slice(0, 8);
}

function getBestSellers() {
  return PRODUCTS.filter(p => p.isBestSeller);
}

function getNewArrivals() {
  return PRODUCTS.filter(p => p.isNew);
}

function getTrendingProducts() {
  return [...PRODUCTS]
    .sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews))
    .slice(0, 6);
}

function getRelatedProducts(product, count = 4) {
  return PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, count);
}

function searchProducts(query) {
  if (!query || !query.trim()) return PRODUCTS;
  const q = query.toLowerCase().trim();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
}

function getAllBrands() {
  return [...new Set(PRODUCTS.map(p => p.brand))].sort();
}

function formatPrice(price) {
  return `$${price.toFixed(0)}`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '★';
  if (half) stars += '½';
  for (let i = 0; i < empty; i++) stars += '☆';
  return stars;
}
