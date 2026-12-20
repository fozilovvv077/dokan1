const STORAGE_KEYS = {
  PRODUCTS: "daraxtli_products_v2",
  CART: "daraxtli_cart_v1",
  ORDERS: "daraxtli_orders_v1",
  LANG: "daraxtli_lang_v1",
  THEME: "daraxtli_theme_v1",
  STORE: "daraxtli_store_settings_v1"
};

const DEFAULT_STORE = {
  isOpen: true,
  address: "Andijon shahar, Milliy tiklanish ko'chasi, 13A",
  lat: 40.7775,
  lon: 72.3425,
  phones: ["+998918767066", "+998902116565", "+998906255355"],
  instagram: "https://instagram.com/daraxtli_do'kon"
};

const I18N = {
  uz: {
    brandName: "DARAXTLI DO'KON",
    navAbout: "Do'kon",
    navTops: "Tepa",
    navBottoms: "Shimlar",
    navShoes: "Oyoq kiyim",
    navSale: "Skidka",
    heroBadge: "PREMIUM ERKAKLAR MODASI",
    sec1Title: "1. Do'kon haqida — DARAXTLI DO'KON",
    brandPraise:
      "DARAXTLI DO‘KON — bu zamonaviy erkaklar uslubi, tabiiy va mustahkam matolar hamda mukammal bichim uyg‘unligidir. Har bir kiyim erkak kishining o‘ziga bo‘lgan ishonchini oshirish, kundalik hayotda va maxsus uchrashuvlarda yuqori qulaylik hamda nafis ko‘rinish berish uchun tanlanadi.",
    addressLabel: "Manzil:",
    instagramLabel: "Instagram:",
    phonesLabel: "Telefon raqamlar:",
    sec2Title: "2. Tepa qismi",
    sec3Title: "3. Shim va shalvarlar",
    sec4Title: "4. Oyoq kiyimlar",
    sec5Title: "5. Chegirma (Skidka)",
    allFilter: "Barchasi",
    subShirt: "Ko'ylak",
    subJacket: "Kurtka",
    subCardigan: "Kardigan",
    subTshirt: "Futbolka",
    subSweater: "Svitr",
    subJeans: "Jinsi",
    subClassic: "Klassika",
    subSemiClassic: "Yarim klassika",
    subTriko: "Trikotaj",
    cartTitle: "Savatcha",
    clearCartBtn: "Savatchani tozalash",
    totalLabel: "Jami summa:",
    checkoutBtn: "Buyurtma berish",
    checkoutTitle: "Buyurtmani rasmiylashtirish",
    nameLabel: "Ismingiz",
    phoneLabel: "Telefon raqamingiz",
    cardPayBtn: "Karta raqam bo'yicha to'lov",
    cardNumberLabel: "Karta raqami:",
    copyBtn: "Nusxalash",
    confirmOrderBtn: "Buyurtmani tasdiqlash",
    adminPanelTitle: "Admin panel",
    addToCart: "Savatchaga qo'shish",
    colorLabel: "Rangi",
    cityLabel: "Shahar",
    currency: "so'm",
    emptyCart: "Savatcha hozircha bo'sh.",
    orderSuccess: "Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz.",
    copied: "Nusxalandi!",
    storeOpen: "Do'kon ochildi",
    storeClosed: "Do'kon yopildi",
    storeSaved: "Saqlandi!"
  },
  ru: {
    brandName: "DARAXTLI DO'KON",
    navAbout: "Магазин",
    navTops: "Верх",
    navBottoms: "Брюки",
    navShoes: "Обувь",
    navSale: "Скидки",
    heroBadge: "ПРЕМИУМ МУЖСКАЯ МОДА",
    sec1Title: "1. О магазине — DARAXTLI DO'KON",
    brandPraise:
      "DARAXTLI DO‘KON — это сочетание современного мужского стиля, качественных тканей и безупречной посадки. Каждая вещь подобрана для уверенности, комфорта и элегантного образа каждый день.",
    addressLabel: "Адрес:",
    instagramLabel: "Instagram:",
    phonesLabel: "Телефоны:",
    sec2Title: "2. Верхняя часть",
    sec3Title: "3. Брюки и штаны",
    sec4Title: "4. Обувь",
    sec5Title: "5. Скидки",
    allFilter: "Все",
    subShirt: "Рубашка",
    subJacket: "Куртка",
    subCardigan: "Кардиган",
    subTshirt: "Футболка",
    subSweater: "Свитер",
    subJeans: "Джинсы",
    subClassic: "Классика",
    subSemiClassic: "Полуклассика",
    subTriko: "Трикотаж",
    cartTitle: "Корзина",
    clearCartBtn: "Очистить корзину",
    totalLabel: "Итого:",
    checkoutBtn: "Оформить заказ",
    checkoutTitle: "Оформление заказа",
    nameLabel: "Ваше имя",
    phoneLabel: "Ваш телефон",
    cardPayBtn: "Оплата по номеру карты",
    cardNumberLabel: "Номер карты:",
    copyBtn: "Копировать",
    confirmOrderBtn: "Подтвердить заказ",
    adminPanelTitle: "Админ панель",
    addToCart: "В корзину",
    colorLabel: "Цвет",
    cityLabel: "Город",
    currency: "сум",
    emptyCart: "Корзина пока пуста.",
    orderSuccess: "Заказ принят! Мы скоро свяжемся с вами.",
    copied: "Скопировано!",
    storeOpen: "Do'kon ochildi",
    storeClosed: "Do'kon yopildi",
    storeSaved: "Сохранено!"
  },
  en: {
    brandName: "DARAXTLI DO'KON",
    navAbout: "Store",
    navTops: "Tops",
    navBottoms: "Pants",
    navShoes: "Shoes",
    navSale: "Sale",
    heroBadge: "MODERN MENSWEAR",
    sec1Title: "1. About Store — DARAXTLI DO'KON",
    brandPraise:
      "DARAXTLI DO‘KON blends modern menswear aesthetics, durable fabrics, and refined tailoring. Every piece is chosen to deliver confidence, comfort, and sharp style.",
    addressLabel: "Address:",
    instagramLabel: "Instagram:",
    phonesLabel: "Phone numbers:",
    sec2Title: "2. Tops",
    sec3Title: "3. Pants & Trousers",
    sec4Title: "4. Footwear",
    sec5Title: "5. Sale",
    allFilter: "All",
    subShirt: "Shirt",
    subJacket: "Jacket",
    subCardigan: "Cardigan",
    subTshirt: "T-Shirt",
    subSweater: "Sweater",
    subJeans: "Jeans",
    subClassic: "Classic",
    subSemiClassic: "Semi-classic",
    subTriko: "Knitwear",
    cartTitle: "Shopping Cart",
    clearCartBtn: "Clear Cart",
    totalLabel: "Total:",
    checkoutBtn: "Checkout",
    checkoutTitle: "Checkout",
    nameLabel: "Your Name",
    phoneLabel: "Your Phone",
    cardPayBtn: "Pay by Card Number",
    cardNumberLabel: "Card number:",
    copyBtn: "Copy",
    confirmOrderBtn: "Confirm Order",
    adminPanelTitle: "Admin Panel",
    addToCart: "Add to Cart",
    colorLabel: "Color",
    cityLabel: "City",
    currency: "UZS",
    emptyCart: "Your cart is empty.",
    orderSuccess: "Order received! We will contact you shortly.",
    copied: "Copied!",
    storeOpen: "Do'kon ochildi",
    storeClosed: "Do'kon yopildi",
    storeSaved: "Saved!"
  }
};

const DEFAULT_PRODUCTS = [
  // --- 2-BO'LIM: TEPA QISMI (10 ta) ---
  { id: "t1", section: "tops", subcat: "ko'ylak", name: "Oxford Klassik Ko'ylak", desc: "Nafas oluvchi paxta matosidan tikilgan erkaklar ko'ylagi.", color: "Oq / Ko'k", city: "Toshkent", price: 240000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80" },
  { id: "t2", section: "tops", subcat: "kurtka", name: "Urban Bomber Kurtka", desc: "Shamol va salqin havoga mos zamonaviy kurtka.", color: "Qora", city: "Andijon", price: 420000, oldPrice: 520000, onSale: true, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80" },
  { id: "t3", section: "tops", subcat: "kardigan", name: "Yumshoq Tugmali Kardigan", desc: "Tugmali, qulay va nafis ko'rinish beruvchi kardigan.", color: "Jigarrang", city: "Farg'ona", price: 290000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80" },
  { id: "t4", section: "tops", subcat: "futbolka", name: "Heavy Cotton Futbolka", desc: "100% paxta, shaklini saqlovchi kundalik futbolka.", color: "Yashil", city: "Namangan", price: 135000, oldPrice: 170000, onSale: true, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80" },
  { id: "t5", section: "tops", subcat: "svitr", name: "To'qima Qishki Svitr", desc: "Sovuq kunlar uchun issiq va yumshoq svitr.", color: "Kulrang", city: "Toshkent", price: 310000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80" },
  { id: "t6", section: "tops", subcat: "ko'ylak", name: "Linen Yozgi Ko'ylak", desc: "Yengil zig'ir matodan tikilgan erkin bichimli ko'ylak.", color: "Och ko'k", city: "Buxoro", price: 220000, oldPrice: 270000, onSale: true, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80" },
  { id: "t7", section: "tops", subcat: "kurtka", name: "Denim Jeans Kurtka", desc: "Klassik ko'k denim matosidagi zamonaviy kurtka.", color: "Ko'k", city: "Andijon", price: 380000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80" },
  { id: "t8", section: "tops", subcat: "kardigan", name: "Minimalist Qora Kardigan", desc: "Rasmiy va kundalik uslubga birdek mos tushadi.", color: "Qora", city: "Samarqand", price: 305000, oldPrice: 360000, onSale: true, img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80" },
  { id: "t9", section: "tops", subcat: "futbolka", name: "Oversize Basic Futbolka", desc: "Yumshoq trikotaj va erkin siluetdagi futbolka.", color: "Oq", city: "Andijon", price: 120000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80" },
  { id: "t10", section: "tops", subcat: "svitr", name: "V-yoqa Jun Svitr", desc: "Ko'ylak ustidan kiyish uchun juda qulay va nafis svitr.", color: "To'q ko'k", city: "Farg'ona", price: 330000, oldPrice: 390000, onSale: true, img: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=800&q=80" },

  // --- 3-BO'LIM: SHIM VA SHALVARLAR (10 ta) ---
  { id: "b1", section: "bottoms", subcat: "jinsi", name: "Slim Denim Jinsi Shim", desc: "Mustahkam denim matodan tikilgan zamonaviy jinsi.", color: "To'q ko'k", city: "Andijon", price: 280000, oldPrice: 350000, onSale: true, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80" },
  { id: "b2", section: "bottoms", subcat: "klassika", name: "Klassik Qora Shim", desc: "Ish va rasmiy tadbirlar uchun toza bichimli shim.", color: "Qora", city: "Toshkent", price: 320000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80" },
  { id: "b3", section: "bottoms", subcat: "yarim klassika", name: "Yarim Klassika Chino", desc: "Erkin va tartibli uslubdagi yarim klassika shalvar.", color: "Bej", city: "Samarqand", price: 265000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80" },
  { id: "b4", section: "bottoms", subcat: "trikotaj", name: "Triko Jogger Shim", desc: "Harakatga qulay, yumshoq trikotaj shim.", color: "To'q kulrang", city: "Andijon", price: 210000, oldPrice: 260000, onSale: true, img: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=800&q=80" },
  { id: "b5", section: "bottoms", subcat: "jinsi", name: "Straight Fit Och Jinsi", desc: "Kundalik kiyish uchun kengroq va qulay jinsi.", color: "Och ko'k", city: "Namangan", price: 270000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80" },
  { id: "b6", section: "bottoms", subcat: "klassika", name: "Kulrang Klassik Shalvar", desc: "Piyoda yurishda g'ijimlanmaydigan sifatli mato.", color: "Kulrang", city: "Toshkent", price: 335000, oldPrice: 400000, onSale: true, img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80" },
  { id: "b7", section: "bottoms", subcat: "yarim klassika", name: "Zaytun Rang Chino Shim", desc: "Yarim klassika uslubida zamonaviy shahar kiyimi.", color: "Yashil / Zaytun", city: "Farg'ona", price: 255000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80" },
  { id: "b8", section: "bottoms", subcat: "trikotaj", name: "Sport Comfort Triko", desc: "Sport va dam olish kunlari uchun yumshoq trikotaj.", color: "Qora", city: "Andijon", price: 195000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=800&q=80" },
  { id: "b9", section: "bottoms", subcat: "jinsi", name: "Qora Stretch Jinsi", desc: "Yengil cho'ziluvchan va qulay qora denim shim.", color: "Qora", city: "Buxoro", price: 295000, oldPrice: 340000, onSale: true, img: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=800&q=80" },
  { id: "b10", section: "bottoms", subcat: "klassika", name: "To'q Ko'k Kostyum Shimi", desc: "Rasmiy tadbirlar uchun mukammal bichimli shim.", color: "To'q ko'k", city: "Toshkent", price: 340000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80" },

  // --- 4-BO'LIM: OYOQ KIYIMLAR (10 ta) ---
  { id: "s1", section: "shoes", subcat: "oyoq kiyim", name: "Charm Loafer Oyoq Kiyim", desc: "Yumshoq taglikli, didli erkaklar oyoq kiyimi.", color: "Jigarrang", city: "Toshkent", price: 390000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80" },
  { id: "s2", section: "shoes", subcat: "oyoq kiyim", name: "Sport Krossovka", desc: "Kundalik yurish va faol kunlar uchun yengil oyoq kiyim.", color: "Qizil / Oq", city: "Andijon", price: 350000, oldPrice: 430000, onSale: true, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" },
  { id: "s3", section: "shoes", subcat: "oyoq kiyim", name: "Oq Minimal Keda", desc: "Har qanday kiyim bilan mos keladigan toza oq keda.", color: "Oq", city: "Farg'ona", price: 280000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80" },
  { id: "s4", section: "shoes", subcat: "oyoq kiyim", name: "Klassik Qora Tufli", desc: "Rasmiy uchrashuvlar va bayramlar uchun charm tufli.", color: "Qora", city: "Toshkent", price: 460000, oldPrice: 540000, onSale: true, img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80" },
  { id: "s5", section: "shoes", subcat: "oyoq kiyim", name: "Yugurish Krossovkasi", desc: "Amortizatsiyali taglikka ega sport oyoq kiyimi.", color: "Kulrang / Qora", city: "Namangan", price: 370000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80" },
  { id: "s6", section: "shoes", subcat: "oyoq kiyim", name: "Zamsh Mokasin", desc: "Yumshoq zamshdan tikilgan yozgi/kuzgi mokasin.", color: "To'q jigarrang", city: "Samarqand", price: 340000, oldPrice: 410000, onSale: true, img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80" },
  { id: "s7", section: "shoes", subcat: "oyoq kiyim", name: "Chelsea Botinka", desc: "Kuz va qish mavsumi uchun mustahkam charm botinka.", color: "Qora", city: "Andijon", price: 510000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80" },
  { id: "s8", section: "shoes", subcat: "oyoq kiyim", name: "High-Top Sport Keda", desc: "Baland qo'njli zamonaviy shahar kedasi.", color: "Qora / Oq", city: "Toshkent", price: 360000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80" },
  { id: "s9", section: "shoes", subcat: "oyoq kiyim", name: "Oxford Jigarrang Tufli", desc: "Ish va rasmiy liboslar bilan ajoyib uyg'unlashadi.", color: "Jigarrang", city: "Buxoro", price: 440000, oldPrice: 500000, onSale: true, img: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=800&q=80" },
  { id: "s10", section: "shoes", subcat: "oyoq kiyim", name: "Yengil Slip-On Krossovka", desc: "Iplarsiz, tez kiyiladigan va oyoqni charchatmaydigan model.", color: "To'q ko'k", city: "Andijon", price: 295000, oldPrice: null, onSale: false, img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80" }
];

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

let products = loadState(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
let cart = loadState(STORAGE_KEYS.CART, []);
let orders = loadState(STORAGE_KEYS.ORDERS, []);
let storeSettings = { ...DEFAULT_STORE, ...loadState(STORAGE_KEYS.STORE, DEFAULT_STORE) };
let currentLang = localStorage.getItem(STORAGE_KEYS.LANG) || "uz";
let currentTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
let subFilters = { tops: "all", bottoms: "all" };

function saveProducts() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}
function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}
function saveOrders() {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}
function saveStoreSettings() {
  localStorage.setItem(STORAGE_KEYS.STORE, JSON.stringify(storeSettings));
}

function formatPrice(num) {
  const t = I18N[currentLang];
  return `${Number(num || 0).toLocaleString("en-US").replace(/,/g, " ")} ${t.currency}`;
}

/* Do'kon ma'lumotlari, xarita va ochiq/yopiq holatini yangilash */
function renderStoreInfo() {
  const t = I18N[currentLang];
  const statusEl = document.getElementById("store-status-display");
  if (statusEl) {
    if (storeSettings.isOpen) {
      statusEl.textContent = t.storeOpen;
      statusEl.className = "store-status-badge status-open";
    } else {
      statusEl.textContent = t.storeClosed;
      statusEl.className = "store-status-badge status-closed";
    }
  }

  document.getElementById("map-header-address").textContent = storeSettings.address;
  document.getElementById("map-pin-address").textContent = storeSettings.address;
  document.getElementById("about-address-text").textContent = storeSettings.address;

  const instaLink = document.getElementById("about-instagram-link");
  instaLink.textContent = storeSettings.instagram;
  instaLink.href = storeSettings.instagram;

  const phonesEl = document.getElementById("about-phones-list");
  phonesEl.innerHTML = "";
  (storeSettings.phones || []).forEach((ph) => {
    const cleanTel = ph.replace(/[^\d+]/g, "");
    const a = document.createElement("a");
    a.href = `tel:${cleanTel}`;
    a.textContent = ph;
    phonesEl.appendChild(a);
  });

  const lat = Number(storeSettings.lat);
  const lon = Number(storeSettings.lon);
  if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
    const delta = 0.014;
    const bbox = `${(lon - delta).toFixed(4)}%2C${(lat - delta).toFixed(4)}%2C${(lon + delta).toFixed(4)}%2C${(lat + delta).toFixed(4)}`;
    document.getElementById("store-map-iframe").src =
      `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(4)}%2C${lon.toFixed(4)}`;
  }

  // Admin formani ham joriy qiymatlar bilan to'ldirish
  const addrInp = document.getElementById("store-address-input");
  if (addrInp && document.activeElement !== addrInp) {
    addrInp.value = storeSettings.address;
    document.getElementById("store-lat-input").value = storeSettings.lat;
    document.getElementById("store-lon-input").value = storeSettings.lon;
    document.getElementById("store-phones-input").value = (storeSettings.phones || []).join(", ");
    document.getElementById("store-insta-input").value = storeSettings.instagram;
  }
}

/* Preloader */
window.addEventListener("load", () => {
  setTimeout(() => {
    const pre = document.getElementById("preloader");
    if (pre) pre.classList.add("hide");
  }, 2200);
});

/* Kursor orqasidan yuruvchi oq matoviy yorug'lik */
const glowEl = document.getElementById("cursor-glow");
window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  glowEl.style.left = `${e.clientX}px`;
  glowEl.style.top = `${e.clientY}px`;
});

/* Scroll animatsiyasi */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".anim-reveal").forEach((el) => observer.observe(el));

/* Til va Tema */
function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : "uz";
  localStorage.setItem(STORAGE_KEYS.LANG, currentLang);
  document.documentElement.lang = currentLang;
  document.getElementById("lang-select").value = currentLang;

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  renderAll();
}

function applyTheme(theme) {
  currentTheme = theme === "light" ? "light" : "dark";
  localStorage.setItem(STORAGE_KEYS.THEME, currentTheme);
  document.documentElement.setAttribute("data-theme", currentTheme);
}

document.getElementById("lang-select").addEventListener("change", (e) => applyLanguage(e.target.value));
document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

/* Tovar kartochkalari */
function createProductCard(prod) {
  const t = I18N[currentLang];
  const card = document.createElement("article");
  card.className = "product-card";

  card.innerHTML = `
    <div class="product-img-wrap">
      ${prod.onSale ? `<span class="sale-tag">SKIDKA</span>` : ""}
      <img src="${prod.img}" alt="${prod.name}" loading="lazy" />
    </div>
    <div class="product-body">
      <h3 class="product-title">${prod.name}</h3>
      <p class="product-desc">${prod.desc}</p>
      <div class="product-meta">
        <span><strong>${t.colorLabel}:</strong> ${prod.color}</span>
        <span><strong>${t.cityLabel}:</strong> ${prod.city}</span>
      </div>
      <div class="price-row">
        <span class="price-now">${formatPrice(prod.price)}</span>
        ${prod.oldPrice ? `<span class="price-old">${formatPrice(prod.oldPrice)}</span>` : ""}
      </div>
      <button class="primary-btn" data-add-cart="${prod.id}">${t.addToCart}</button>
    </div>
  `;

  card.querySelector(`[data-add-cart="${prod.id}"]`).addEventListener("click", () => addToCart(prod.id));
  return card;
}

function renderGrids() {
  const topsGrid = document.getElementById("grid-tops");
  const bottomsGrid = document.getElementById("grid-bottoms");
  const shoesGrid = document.getElementById("grid-shoes");
  const saleGrid = document.getElementById("grid-sale");

  topsGrid.innerHTML = "";
  bottomsGrid.innerHTML = "";
  shoesGrid.innerHTML = "";
  saleGrid.innerHTML = "";

  products
    .filter((p) => p.section === "tops" && (subFilters.tops === "all" || p.subcat === subFilters.tops))
    .forEach((p) => topsGrid.appendChild(createProductCard(p)));

  products
    .filter((p) => p.section === "bottoms" && (subFilters.bottoms === "all" || p.subcat === subFilters.bottoms))
    .forEach((p) => bottomsGrid.appendChild(createProductCard(p)));

  products
    .filter((p) => p.section === "shoes")
    .forEach((p) => shoesGrid.appendChild(createProductCard(p)));

  products
    .filter((p) => p.onSale)
    .forEach((p) => saleGrid.appendChild(createProductCard(p)));
}

document.querySelectorAll(".sub-filters").forEach((group) => {
  const sec = group.getAttribute("data-section");
  group.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      group.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      subFilters[sec] = btn.getAttribute("data-sub");
      renderGrids();
    });
  });
});

/* Savatcha */
function addToCart(prodId) {
  const prod = products.find((p) => p.id === prodId);
  if (!prod) return;
  const found = cart.find((item) => item.id === prodId);
  if (found) found.qty += 1;
  else cart.push({ id: prod.id, qty: 1 });
  saveCart();
  renderCart();
}

function changeCartQty(prodId, delta) {
  const idx = cart.findIndex((i) => i.id === prodId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

document.getElementById("clear-cart-btn").addEventListener("click", clearCart);

function renderCart() {
  const t = I18N[currentLang];
  const countEl = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalCount = cart.reduce((acc, i) => acc + i.qty, 0);
  countEl.textContent = totalCount;

  listEl.innerHTML = "";
  let sum = 0;

  if (!cart.length) {
    listEl.innerHTML = `<p>${t.emptyCart}</p>`;
    totalEl.textContent = formatPrice(0);
    return;
  }

  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    if (!prod) return;
    const lineSum = prod.price * item.qty;
    sum += lineSum;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div>
        <strong>${prod.name}</strong>
        <div class="product-desc">${formatPrice(prod.price)} × ${item.qty} = <strong>${formatPrice(lineSum)}</strong></div>
      </div>
      <div class="qty-box">
        <button class="qty-btn" type="button">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" type="button">+</button>
        <button class="qty-btn" type="button" title="O'chirish">✕</button>
      </div>
    `;
    const [minusBtn, plusBtn, removeBtn] = row.querySelectorAll(".qty-btn");
    minusBtn.addEventListener("click", () => changeCartQty(prod.id, -1));
    plusBtn.addEventListener("click", () => changeCartQty(prod.id, 1));
    removeBtn.addEventListener("click", () => {
      cart = cart.filter((x) => x.id !== prod.id);
      saveCart();
      renderCart();
    });
    listEl.appendChild(row);
  });

  totalEl.textContent = formatPrice(sum);
}

/* Modallar */
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
});

document.getElementById("open-cart-btn").addEventListener("click", () => {
  renderCart();
  openModal("cart-modal");
});

document.getElementById("checkout-open-btn").addEventListener("click", () => {
  if (!cart.length) return;
  closeModal("cart-modal");
  document.getElementById("order-status-msg").textContent = "";
  openModal("checkout-modal");
});

document.getElementById("card-payment-btn").addEventListener("click", () => {
  document.getElementById("card-number-box").classList.toggle("hidden");
});

document.getElementById("copy-card-btn").addEventListener("click", () => {
  const num = document.getElementById("card-number-text").textContent.trim();
  navigator.clipboard?.writeText(num);
  document.getElementById("copy-card-btn").textContent = I18N[currentLang].copied;
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("order-name").value.trim();
  const phone = document.getElementById("order-phone").value.trim();
  const total = cart.reduce((acc, item) => {
    const p = products.find((x) => x.id === item.id);
    return acc + (p ? p.price * item.qty : 0);
  }, 0);

  orders.unshift({
    id: "ORD-" + Date.now().toString().slice(-5),
    name,
    phone,
    total,
    itemsCount: cart.reduce((a, b) => a + b.qty, 0),
    date: new Date().toLocaleString()
  });
  saveOrders();
  cart = [];
  saveCart();
  renderCart();
  renderAdminLists();
  e.target.reset();
  document.getElementById("order-status-msg").textContent = I18N[currentLang].orderSuccess;
});

/* Admin panelga kirish uchun navbar logotipiga 2 marta bosish (login: fozilov, parol: 123) */
const navLogoBtn = document.getElementById("nav-logo-btn");
if (navLogoBtn) {
  navLogoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("sec-about")?.scrollIntoView({ behavior: "smooth" });
  });

  navLogoBtn.addEventListener("dblclick", (e) => {
    e.preventDefault();
    openModal("admin-modal");
  });
}

document.getElementById("admin-login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const login = document.getElementById("admin-login").value.trim();
  const pass = document.getElementById("admin-pass").value.trim();
  const errEl = document.getElementById("admin-login-error");

  if (login === "fozilov" && pass === "123") {
    errEl.textContent = "";
    e.target.classList.add("hidden");
    document.getElementById("admin-dashboard").classList.remove("hidden");
    renderStoreInfo();
    renderAdminLists();
  } else {
    errEl.textContent = "Login yoki parol noto'g'ri!";
  }
});

document.getElementById("admin-logout-btn").addEventListener("click", () => {
  document.getElementById("admin-dashboard").classList.add("hidden");
  document.getElementById("admin-login-form").classList.remove("hidden");
  document.getElementById("admin-login-form").reset();
});

/* Do'kon ochildi / yopildi tugmalari */
document.getElementById("admin-open-store-btn").addEventListener("click", () => {
  storeSettings.isOpen = true;
  saveStoreSettings();
  renderStoreInfo();
});

document.getElementById("admin-close-store-btn").addEventListener("click", () => {
  storeSettings.isOpen = false;
  saveStoreSettings();
  renderStoreInfo();
});

/* Do'kon ma'lumotlari, xarita, telefon va Instagramni o'zgartirish */
document.getElementById("admin-store-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const phonesRaw = document.getElementById("store-phones-input").value;
  const phonesArr = phonesRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  storeSettings = {
    ...storeSettings,
    address: document.getElementById("store-address-input").value.trim(),
    lat: Number(document.getElementById("store-lat-input").value.trim()) || storeSettings.lat,
    lon: Number(document.getElementById("store-lon-input").value.trim()) || storeSettings.lon,
    phones: phonesArr.length ? phonesArr : storeSettings.phones,
    instagram: document.getElementById("store-insta-input").value.trim()
  };

  saveStoreSettings();
  renderStoreInfo();
  const msg = document.getElementById("store-save-msg");
  msg.textContent = I18N[currentLang].storeSaved;
  setTimeout(() => {
    msg.textContent = "";
  }, 2500);
});

function resetProductForm() {
  document.getElementById("admin-product-form").reset();
  document.getElementById("edit-product-id").value = "";
  document.getElementById("cancel-edit-btn").classList.add("hidden");
}

document.getElementById("cancel-edit-btn").addEventListener("click", resetProductForm);

document.getElementById("admin-product-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("edit-product-id").value;
  const payload = {
    id: editId || "p_" + Date.now(),
    name: document.getElementById("prod-name").value.trim(),
    section: document.getElementById("prod-section").value,
    subcat: document.getElementById("prod-subcat").value.trim().toLowerCase() || "umumiy",
    color: document.getElementById("prod-color").value.trim(),
    city: document.getElementById("prod-city").value.trim(),
    price: Number(document.getElementById("prod-price").value),
    oldPrice: Number(document.getElementById("prod-old-price").value) || null,
    onSale: document.getElementById("prod-sale").checked,
    img: document.getElementById("prod-img").value.trim(),
    desc: document.getElementById("prod-desc").value.trim()
  };

  if (editId) {
    products = products.map((p) => (p.id === editId ? payload : p));
  } else {
    products.unshift(payload);
  }

  saveProducts();
  resetProductForm();
  renderAll();
});

function renderAdminLists() {
  const prodList = document.getElementById("admin-products-list");
  const ordList = document.getElementById("admin-orders-list");
  prodList.innerHTML = "";
  ordList.innerHTML = "";

  products.forEach((p) => {
    const row = document.createElement("div");
    row.className = "admin-row";
    row.innerHTML = `
      <div>
        <strong>${p.name}</strong> — ${formatPrice(p.price)} (${p.section})
      </div>
      <div class="qty-box">
        <button type="button" class="glass-btn edit-p">Tahrir</button>
        <button type="button" class="glass-btn del-p">O'chirish</button>
      </div>
    `;
    row.querySelector(".edit-p").addEventListener("click", () => {
      document.getElementById("edit-product-id").value = p.id;
      document.getElementById("prod-name").value = p.name;
      document.getElementById("prod-section").value = p.section;
      document.getElementById("prod-subcat").value = p.subcat;
      document.getElementById("prod-color").value = p.color;
      document.getElementById("prod-city").value = p.city;
      document.getElementById("prod-price").value = p.price;
      document.getElementById("prod-old-price").value = p.oldPrice || "";
      document.getElementById("prod-img").value = p.img;
      document.getElementById("prod-sale").checked = Boolean(p.onSale);
      document.getElementById("prod-desc").value = p.desc;
      document.getElementById("cancel-edit-btn").classList.remove("hidden");
    });

    row.querySelector(".del-p").addEventListener("click", () => {
      products = products.filter((x) => x.id !== p.id);
      saveProducts();
      renderAll();
    });

    prodList.appendChild(row);
  });

  orders.forEach((o) => {
    const row = document.createElement("div");
    row.className = "admin-row";
    row.innerHTML = `
      <div><strong>${o.id}</strong> — ${o.name} (${o.phone})</div>
      <div>${o.itemsCount} ta | <strong>${formatPrice(o.total)}</strong></div>
    `;
    ordList.appendChild(row);
  });
}

function renderAll() {
  renderStoreInfo();
  renderGrids();
  renderCart();
  renderAdminLists();
}

applyTheme(currentTheme);
applyLanguage(currentLang);