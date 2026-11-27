import "./styles.css";
import { menuImageMap, categoryImageMap } from "./menu-images.js";

if (window.location.pathname.startsWith("/admin")) {
  import("./admin.js");
} else {
document.body.classList.add("storefront");

const imageAssets = {
  chicken: new URL("../huhus/1.jpg", import.meta.url).href,
  burger: new URL("../huhus/Crunchy_Burger.jpg", import.meta.url).href,
  burgerOffer: new URL("../huhus/Burger_Offer.jpg", import.meta.url).href,
  chickenOffer: new URL("../huhus/Huhus_Fried_Chicken_Offer.jpg", import.meta.url).href,
  coffee: new URL("../huhus/COFFEE.jpeg", import.meta.url).href,
  juices: new URL("../huhus/JUICES.jpeg", import.meta.url).href,
};

const pizzaImage = "https://huhuspizza.co.ke/sites/default/files/default_images/chicken%20hawaiin-pizza.PNG";
const logoImage = "https://huhuspizza.co.ke/sites/default/files/Huhus_logo.png";

let categories = [
  { id: "Pizza", label: "Pizza", image: pizzaImage, intro: "Classic favourites, loaded with toppings." },
  { id: "Burgers", label: "Burgers", image: imageAssets.burger, intro: "Crispy chicken and stacked beef burgers." },
  { id: "Chicken & Sides", label: "Chicken & Sides", image: imageAssets.chicken, intro: "Crunchy chicken, popcorn and fries." },
  { id: "Offers", label: "Offers", image: imageAssets.chickenOffer, intro: "Meals made for sharing." },
  { id: "Coffee", label: "Coffee", image: imageAssets.coffee, intro: "Espresso favourites, made your way." },
  { id: "Tea & Hot Drinks", label: "Tea & Hot Drinks", image: imageAssets.coffee, intro: "A warm cup, any time of day." },
  { id: "Ice Cream", label: "Ice Cream", image: imageAssets.coffee, intro: "A little something sweet." },
  { id: "Milkshakes", label: "Milkshakes", image: imageAssets.juices, intro: "Thick, creamy and full of flavour." },
  { id: "Fresh Juices", label: "Fresh Juices", image: imageAssets.juices, intro: "Fresh fruit, bright flavours." },
  { id: "Healthy Blends", label: "Healthy Blends", image: imageAssets.juices, intro: "Fruit and vegetable blends." },
  { id: "Smoothies", label: "Smoothies", image: imageAssets.juices, intro: "Blended favourites and feel-good mixes." },
  { id: "Fruit Salads", label: "Fruit Salads", image: imageAssets.juices, intro: "Fresh fruit with optional extras." },
];

let menu = [
  { id: "pizza-meat-deluxe", category: "Pizza", name: "Meat Deluxe", description: "BBQ steak, boerewors, macon and pepperoni.", variants: [{ label: "Small", price: 750 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1250 }], image: pizzaImage, badge: "Huhu's favourite" },
  { id: "pizza-hawaiian", category: "Pizza", name: "Hawaiian", description: "Macon and pineapples.", variants: [{ label: "Small", price: 750 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1250 }], image: pizzaImage },
  { id: "pizza-four-seasons", category: "Pizza", name: "Four Seasons", description: "Pepperoni, tomatoes, black olives, onions and green pepper.", variants: [{ label: "Small", price: 750 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1250 }], image: pizzaImage },
  { id: "pizza-pepperoni", category: "Pizza", name: "Pepperoni", description: "Beef pepperoni.", variants: [{ label: "Small", price: 750 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1250 }], image: pizzaImage },
  { id: "pizza-chicken-macon-bbq", category: "Pizza", name: "Chicken Macon BBQ", description: "Marinated chicken, macon, onions and pepper.", variants: [{ label: "Small", price: 750 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1250 }], image: pizzaImage },

  { id: "burger-crunchy-chicken", category: "Burgers", name: "Crunchy Chicken Burger", description: "A crunchy chicken burger.", price: 600, image: imageAssets.burger },
  { id: "burger-crunchy-chicken-fries", category: "Burgers", name: "Crunchy Chicken Burger + Fries", description: "Crunchy chicken burger served with fries.", price: 700, image: imageAssets.burger },
  { id: "burger-chicken-tower", category: "Burgers", name: "Chicken Tower Burger Combo", description: "Chicken tower burger, 350ml soda and fries.", price: 980, image: imageAssets.burger },
  { id: "burger-beef-tower", category: "Burgers", name: "Beef Tower Burger Combo", description: "Beef tower burger, 350ml soda and fries.", price: 650, image: imageAssets.burger },
  { id: "burger-double-beef", category: "Burgers", name: "Double Beef Burger", description: "Double beef burger.", price: 900, image: imageAssets.burger },

  { id: "chicken-piece", category: "Chicken & Sides", name: "1 Piece", description: "Crispy fried chicken.", price: 200, image: imageAssets.chicken },
  { id: "chicken-one-piecer", category: "Chicken & Sides", name: "1 Piecer", description: "Crispy fried chicken. Name transcribed from Huhu's menu artwork.", price: 300, image: imageAssets.chicken },
  { id: "chicken-two-piecer", category: "Chicken & Sides", name: "2 Piecer", description: "Crispy fried chicken. Name transcribed from Huhu's menu artwork.", price: 450, image: imageAssets.chicken },
  { id: "chicken-three-piecer", category: "Chicken & Sides", name: "3 Piecer", description: "Crispy fried chicken. Name transcribed from Huhu's menu artwork.", price: 650, image: imageAssets.chicken },
  { id: "chicken-six-piecer", category: "Chicken & Sides", name: "6 Piecer", description: "Crispy fried chicken. Name transcribed from Huhu's menu artwork.", price: 1250, image: imageAssets.chicken },
  { id: "chicken-popcorn-small", category: "Chicken & Sides", name: "Chicken Popcorn — Small", description: "Crispy chicken popcorn.", price: 250, image: imageAssets.chicken },
  { id: "chicken-popcorn-large", category: "Chicken & Sides", name: "Chicken Popcorn — Large", description: "Crispy chicken popcorn.", price: 400, image: imageAssets.chicken },
  { id: "side-regular-fries", category: "Chicken & Sides", name: "Regular Fries", description: "A serving of fries.", price: 200, image: imageAssets.chicken },

  { id: "offer-burger-combo", category: "Offers", name: "Huhu's Burger Combo", description: "Burger, fries and Coca-Cola.", price: 650, image: imageAssets.burgerOffer, badge: "Combo offer" },
  { id: "offer-family-feast", category: "Offers", name: "Crunchy Family Feast", description: "12 pieces chicken, 2 chips, 2 coleslaw and 2-litre soda.", price: 2700, image: imageAssets.chickenOffer, badge: "Family feast" },

  { id: "coffee-espresso", category: "Coffee", name: "Espresso", variants: [{ label: "Single", price: 200 }, { label: "Double", price: 250 }], image: imageAssets.coffee },
  { id: "coffee-cappuccino", category: "Coffee", name: "Cappuccino", variants: [{ label: "Single", price: 250 }, { label: "Double", price: 300 }], image: imageAssets.coffee },
  { id: "coffee-mocha", category: "Coffee", name: "Caffè Mocha", variants: [{ label: "Single", price: 300 }, { label: "Double", price: 350 }], image: imageAssets.coffee },
  { id: "coffee-macchiato", category: "Coffee", name: "Caffè Macchiato", variants: [{ label: "Single", price: 200 }, { label: "Double", price: 250 }], image: imageAssets.coffee },
  { id: "coffee-latte", category: "Coffee", name: "Caffè Latte", variants: [{ label: "Single", price: 250 }, { label: "Double", price: 300 }], image: imageAssets.coffee },
  { id: "coffee-americano", category: "Coffee", name: "Americano", variants: [{ label: "Single", price: 200 }, { label: "Double", price: 250 }], image: imageAssets.coffee },
  { id: "coffee-latte-macchiato", category: "Coffee", name: "Latte Macchiato", variants: [{ label: "Single", price: 300 }, { label: "Double", price: 350 }], image: imageAssets.coffee },
  { id: "coffee-iced", category: "Coffee", name: "Iced Coffee", variants: [{ label: "Single", price: 250 }, { label: "Double", price: 300 }], image: imageAssets.coffee },
  { id: "coffee-flat-white", category: "Coffee", name: "Flat White Coffee", variants: [{ label: "Single", price: 250 }], image: imageAssets.coffee },

  ...[
    ["African Tea", 150], ["Masala Tea", 200], ["Herbal Tea", 150], ["Lemon Tea", 150],
    ["Cardamom Tea", 200], ["Iced Tea", 200], ["Dawa", 250], ["Cup of Milk", 200],
    ["White Chocolate", 200], ["Black Chocolate", 200], ["White Cocoa", 250],
  ].map(([name, price]) => ({ id: "tea-" + slug(name), category: "Tea & Hot Drinks", name, description: "A Huhu's hot drink favourite.", price, image: imageAssets.coffee })),

  { id: "ice-cream-cone", category: "Ice Cream", name: "Ice Cream Cone", description: "One ice cream cone.", price: 100, image: imageAssets.coffee },
  { id: "ice-cream-small", category: "Ice Cream", name: "Ice Cream Cup — Small", description: "Small ice cream cup.", price: 200, image: imageAssets.coffee },
  { id: "ice-cream-big", category: "Ice Cream", name: "Ice Cream Cup — Big", description: "Big ice cream cup.", price: 250, image: imageAssets.coffee },

  ...[
    ["Vanilla", 300], ["Blueberry", 300], ["Strawberry", 300], ["Chocolate", 300], ["Pina Colada", 300],
    ["Espresso", 370], ["Double Espresso", 450], ["Bubblegum", 300], ["Banana", 300], ["Lime", 300], ["Oreo", 350],
  ].map(([name, price]) => ({ id: "shake-" + slug(name), category: "Milkshakes", name, description: "A creamy Huhu's milkshake.", price, image: imageAssets.juices })),

  { id: "blend-hydrant", category: "Healthy Blends", name: "Hydrant Shot", description: "Cucumber, celery, lime, ginger and apple/pineapple.", price: 400, image: imageAssets.juices },
  { id: "blend-revital", category: "Healthy Blends", name: "Revital", description: "Orange, carrot, apple, lime and ginger.", price: 400, image: imageAssets.juices },
  { id: "blend-iron-blocks", category: "Healthy Blends", name: "Iron Blocks", description: "Beetroot, pineapple, cucumber, spinach and ginger.", price: 400, image: imageAssets.juices },
  { id: "blend-vit-boost", category: "Healthy Blends", name: "Vit-Boost", description: "Lime, ginger, apple, parsley and celery.", price: 400, image: imageAssets.juices },
  { id: "blend-make-own", category: "Healthy Blends", name: "Make Your Own", description: "Choose up to 5 ingredients for a personalised blend.", price: 400, image: imageAssets.juices },

  ...[
    ["Apple", 480], ["Orange", 480], ["Mango", 380], ["Passion", 380], ["Pine-Mint", 380],
    ["Sugarcane", 380], ["Tree Tomato", 380], ["Carrot Juice", 380], ["Super Berry Juice", 480],
    ["Watermelon", 380], ["Pawpaw Juice", 380], ["Cocktail Juice", 400],
  ].map(([name, price]) => ({ id: "juice-" + slug(name), category: "Fresh Juices", name, description: "Freshly prepared fruit juice.", price, image: imageAssets.juices })),

  { id: "smoothie-berry-best", category: "Smoothies", name: "Berry Best", description: "Strawberries, raspberries, blueberries and natural or vanilla yoghurt.", price: 450, image: imageAssets.juices },
  { id: "smoothie-daily-tropical", category: "Smoothies", name: "Daily Tropical", description: "Mango, one of the berries, banana and natural or vanilla yoghurt.", price: 450, image: imageAssets.juices },
  { id: "smoothie-berry-squeeze", category: "Smoothies", name: "Berry Squeeze", description: "Mixed berries, apple and yoghurt.", price: 450, image: imageAssets.juices },
  { id: "smoothie-lean-green", category: "Smoothies", name: "Lean Green", description: "Mango, banana, pineapple, spinach and chia seeds.", price: 400, image: imageAssets.juices },
  { id: "smoothie-paso-mango", category: "Smoothies", name: "Paso Mango", description: "Mango, passion and strawberry.", price: 400, image: imageAssets.juices },
  { id: "smoothie-tropical-fuse", category: "Smoothies", name: "Tropical Fuse", description: "Mango, pineapple, banana and passion.", price: 400, image: imageAssets.juices },
  { id: "smoothie-pre-pro-kick", category: "Smoothies", name: "Pre-Pro Kick", description: "Banana, one of the berries, yoghurt, chia seeds and whey.", price: 550, image: imageAssets.juices },
  { id: "smoothie-post-pro-kick", category: "Smoothies", name: "Post-Pro Kick", description: "Mixed nuts, banana, yoghurt and whey.", price: 550, image: imageAssets.juices },
  { id: "smoothie-super-choco-kick", category: "Smoothies", name: "Super Choco Kick", description: "Espresso, banana, milk, peanuts and whey.", price: 550, image: imageAssets.juices },

  { id: "salad-fruit", category: "Fruit Salads", name: "Assorted Fruit Salad", description: "Assorted fresh fruit.", price: 450, image: imageAssets.juices },
  { id: "salad-fruit-honey", category: "Fruit Salads", name: "Fruit Salad with Honey, Yoghurt & Nuts", description: "Assorted fruit with honey, yoghurt and nuts.", price: 550, image: imageAssets.juices },
];

menu = menu.map((item) => ({ ...item, image: menuImageMap[item.id] || categoryImageMap[item.category] || item.image }));
categories = categories.map((category) => ({ ...category, image: categoryImageMap[category.id] || category.image }));

function slug(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const money = (amount) => new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(amount);
function loadSavedCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("huhus-demo-cart") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => item && typeof item.key === "string" && typeof item.name === "string" &&
      Number.isFinite(item.price) && Number.isInteger(item.qty) && item.qty > 0);
  } catch {
    return [];
  }
}
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

const state = {
  activeCategory: "All",
  query: "",
  cart: loadSavedCart(),
  cartOpen: false,
  checkoutOpen: false,
  orderPlaced: false,
  fulfilment: "Delivery",
};

const app = document.querySelector("#app");

const COMPACT_CATEGORIES = new Set(["Coffee", "Tea & Hot Drinks", "Ice Cream", "Milkshakes", "Fresh Juices", "Healthy Blends", "Smoothies", "Fruit Salads"]);
const heroOffers = ["offer-burger-combo", "offer-family-feast"];
const offerArt = {
  "offer-burger-combo": { src: imageAssets.burgerOffer, alt: "Huhu's Burger Combo offer artwork" },
  "offer-family-feast": { src: imageAssets.chickenOffer, alt: "Huhu's Crunchy Family Feast offer artwork" },
};
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Total Energies Kitisuru Place Getathuru Road Nairobi");
const variantChoice = {};

const svg = (path, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
const ic = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  bag: svg('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
  left: svg('<path d="M15 5l-7 7 7 7"/>'),
  right: svg('<path d="M9 5l7 7-7 7"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  download: svg('<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>'),
  check: svg('<path d="M5 12.5 10 17.5 19 7"/>'),
};

app.innerHTML = `
  <header class="site-header" id="site-header">
    <a class="brand" href="/" data-nav="home" aria-label="Huhu's Pizza & Grill, home"><img src="${logoImage}" alt="Huhu's logo" width="120" height="58"><span class="brand-wordmark">Huhu's<small>Pizza &amp; Grill</small></span></a>
    <span class="preview-tag" title="Test orders appear in the Huhu's management dashboard">Preview</span>
    <span class="network-status" id="network-status">Online</span>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="#menu-section" data-nav="menu">Menu</a>
      <a href="#offers" data-nav="offers">Offers</a>
      <a href="#visit-us" data-nav="visit">Find us</a>
    </nav>
    <div class="header-actions">
      <button class="icon-btn" type="button" data-nav="search" aria-label="Search the menu">${ic.search}</button>
      <button class="install-app" id="install-app" type="button" aria-label="Install Huhu's app">${ic.download}<span>Install app</span></button>
      <button class="cart-btn" id="open-cart" type="button" aria-label="Open your order">${ic.bag}<span class="cart-label">Your order</span><span class="cart-total" id="cart-total"></span><span class="cart-count" id="cart-count">0</span></button>
    </div>
  </header>

  <main>
    <div id="home-view">
      <section class="hero" aria-label="Featured offers">
        <div class="hero-inner"><div class="hero-frame">
          <div class="hero-top">
            <h1>Pizza, burgers, crunchy chicken and fresh juices.</h1>
            <p class="hero-meta"><b>Delivery or collection</b>Open daily, 8:00 AM to 11:00 PM</p>
          </div>
          <div class="hero-stage" id="hero-stage" role="group" aria-roledescription="carousel" aria-label="Huhu's offers">
            <div class="hero-slide active" data-offer-image="0"><img src="${imageAssets.burgerOffer}" alt="Huhu's Burger Combo offer: burger, fries and Coca-Cola for KES 650" width="1920" height="1080" fetchpriority="high" decoding="async"></div>
            <div class="hero-slide" data-offer-image="1"><img src="${imageAssets.chickenOffer}" alt="Huhu's Crunchy Family Feast offer: 12 piece chicken, 2 chips, 2 coleslaw and a 2 litre soda for KES 2,700" width="1920" height="1080" decoding="async"></div>
          </div>
          <div class="hero-bar">
            <p class="hero-desc" id="hero-desc" aria-live="off"></p>
            <div class="hero-actions">
              <button class="btn btn-gold" id="hero-add-offer" type="button" data-add="offer-burger-combo">Add to order</button>
              <a class="hero-link" href="#offers" data-nav="offers">See all offers</a>
            </div>
            <div class="hero-controls">
              <span class="hero-count"><b id="offer-current">01</b> / 0${heroOffers.length}</span>
              <div class="offer-dots" role="tablist" aria-label="Choose an offer">
                <button class="offer-dot active" type="button" data-hero-index="0" role="tab" aria-label="Show Burger Combo" aria-selected="true"></button>
                <button class="offer-dot" type="button" data-hero-index="1" role="tab" aria-label="Show Family Feast" aria-selected="false"></button>
              </div>
              <div class="offer-arrows">
                <button type="button" data-hero-prev aria-label="Previous offer">${ic.left}</button>
                <button type="button" data-hero-next aria-label="Next offer">${ic.right}</button>
              </div>
            </div>
          </div>
        </div></div>
        <div class="checker" aria-hidden="true"></div>
      </section>

      <section class="menu-section" id="menu-section">
        <div class="section-heading">
          <div><h2>The menu</h2><p>Pizza, grill, drinks and sweet things. Prices in KES.</p></div>
          <div class="menu-search">${ic.search}<input id="menu-search" type="search" placeholder="Search the menu" aria-label="Search menu" autocomplete="off"><kbd>Ctrl K</kbd></div>
        </div>
        <div class="category-bar" id="category-bar" aria-label="Menu categories"></div>
        <div class="menu-meta"><span id="results-label">Showing all menu items</span></div>
        <div class="product-grid" id="product-grid"></div>
      </section>

      <section class="visit-section" id="visit-us">
        <div class="checker" aria-hidden="true"></div>
        <div class="visit-inner">
          <div class="visit-copy"><h2>Find Huhu's</h2><p>Come by for a sit down meal, or collect your order on the way home.</p></div>
          <dl class="visit-details">
            <div><dt>Address</dt><dd>Total Energies, Kitisuru Place<br>Getathuru Road, Nairobi</dd></div>
            <div><dt>Open daily</dt><dd>Monday to Sunday<br>8:00 AM to 11:00 PM</dd></div>
            <div><dt>Call to order</dt><dd><a href="tel:+254743830555">+254 743 830 555</a></dd></div>
          </dl>
          <div class="visit-buttons"><a class="btn btn-red" href="${mapsUrl}" target="_blank" rel="noopener">Open in Google Maps</a><a class="btn btn-line" href="tel:+254743830555">Call Huhu's</a></div>
        </div>
      </section>
    </div>

    <div id="offers-view" class="offers-view" hidden>
      <a class="offers-back" href="#menu-section" data-nav="menu">${ic.left}<span>Back to the menu</span></a>
      <div class="offers-head"><h2>Offers</h2><p>Meals made for sharing. Add one to your order and keep browsing.</p></div>
      <div id="offers-list"></div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="checker" aria-hidden="true"></div>
    <div class="footer-inner">
      <a class="footer-brand" href="/" data-nav="home"><img src="${logoImage}" alt="" width="90" height="44"><span>Huhu's<small>Pizza &amp; Grill</small></span></a>
      <p>Good food. Good mood. Always.</p>
      <span class="footer-demo">Ordering preview. Test orders appear in the Huhu's management dashboard. Concept ordering demo by DigiGuru</span>
    </div>
  </footer>

  <button class="order-bar" id="open-cart-bar" type="button" hidden aria-label="View your order"><span class="order-bar-count" id="bar-count">0 items</span><span class="order-bar-cta">View order</span><span class="order-bar-total" id="bar-total">KES 0</span></button>

  <div class="overlay" id="overlay"></div>
  <aside class="cart-drawer" id="cart-drawer" aria-label="Your order" aria-hidden="true">
    <div class="drawer-head"><h2>Your order <span id="drawer-count">(0)</span></h2><button class="icon-button" id="close-cart" type="button" aria-label="Close your order">${ic.close}</button></div>
    <div class="cart-content" id="cart-content"></div>
    <div class="cart-foot" id="cart-foot"></div>
  </aside>

  <div class="checkout-modal" id="checkout-modal" aria-hidden="true">
    <div class="checkout-card" role="dialog" aria-modal="true" aria-label="Order details">
      <div class="drawer-head"><h2>Order details</h2><button class="icon-button" id="close-checkout" type="button" aria-label="Close checkout">${ic.close}</button></div>
      <div class="checkout-summary" id="checkout-summary"></div>
      <div class="demo-warning"><b>Test ordering environment</b><span>Your order will be saved in Huhu’s management dashboard for this demonstration. It will not be sent to restaurant staff for fulfilment.</span></div>
      <form id="checkout-form">
        <div class="fulfilment-switch" role="group" aria-label="Delivery or collection"><button type="button" class="fulfilment-option selected" data-fulfilment="Delivery">Delivery</button><button type="button" class="fulfilment-option" data-fulfilment="Collection">Collection</button></div>
        <label>Your name<input name="customerName" required placeholder="e.g. Alex Mwangi" autocomplete="name"></label>
        <label>Phone number<input name="phone" type="tel" required placeholder="07xx xxx xxx" autocomplete="tel"></label>
        <label id="address-field">Delivery location<input name="address" placeholder="Estate, street or landmark" autocomplete="street-address"></label>
        <label>Payment method<select name="paymentMethod" id="payment-method"><option value="cash">Pay on delivery / collection</option><option value="mpesa" disabled>M-Pesa (Daraja connection required)</option></select></label>
        <p class="secure-note" id="payment-note">M-Pesa will use a real Safaricom payment request once Huhu’s Daraja account is connected.</p>
        <label>Order notes <textarea name="notes" rows="2" placeholder="Anything we should know? (optional)"></textarea></label>
        <div class="checkout-total"><span>Order total</span><b id="checkout-total">KES 0</b></div>
        <button class="place-order" type="submit">Submit order</button>
        <p class="secure-note">Order details are submitted to Huhu’s ordering system.</p>
      </form>
    </div>
  </div>

  <div class="success-modal" id="success-modal" aria-hidden="true">
    <div class="success-card"><div class="success-check">${ic.check}</div><div class="success-eyebrow" id="success-eyebrow">ORDER SAVED</div><h2 id="success-title">Order received</h2><p id="success-message">Your test order has been saved to Huhu’s management dashboard.</p><div class="success-ref" id="success-ref"></div><button id="success-done" class="place-order" type="button">Back to menu</button></div>
  </div>
  <div class="install-help-modal" id="install-help-modal" aria-hidden="true">
    <div class="install-help-card">
      <button class="icon-button install-help-close" id="close-install-help" type="button" aria-label="Close install instructions">${ic.close}</button>
      <div class="install-app-mark">H</div>
      <div class="success-eyebrow">TAKE HUHU'S WITH YOU</div>
      <h2 id="install-help-title">Install the Huhu's app</h2>
      <p class="install-help-intro" id="install-help-intro">Add Huhu's to your device for an app-style experience and quicker access to the menu.</p>
      <div class="install-steps" id="install-steps">
        <div><b>Android</b><span>In Chrome, open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.</span></div>
        <div><b>iPhone or iPad</b><span>In Safari, tap Share, choose “Add to Home Screen”, turn on “Open as Web App” if shown, then tap Add.</span></div>
      </div>
      <p class="install-note" id="install-note" aria-live="polite"></p>
      <button class="place-order" id="close-install-help-done" type="button">Got it</button>
    </div>
  </div>
  <div class="toast" id="toast" role="status"></div>
  <button class="chat-launcher" id="chat-launcher" type="button">Chat<span class="hide-sm">&nbsp;with Huhu’s</span></button>
  <section class="chat-panel" id="chat-panel" aria-label="Huhu’s conversation preview" aria-hidden="true">
    <header class="chat-head"><div><b>Huhu’s assistant</b><small>Demo conversation · Not connected to WhatsApp</small></div><button type="button" id="chat-close" aria-label="Close chat">${ic.close}</button></header>
    <div class="chat-messages" id="chat-messages"><div class="chat-message assistant">Hi! Welcome to Huhu’s. I can help you explore the menu, understand delivery and collection, or explain how ordering works.</div></div>
    <div class="chat-suggestions"><button type="button" data-chat-prompt="Show me the menu">Explore menu</button><button type="button" data-chat-prompt="Do you deliver?">Delivery</button><button type="button" data-chat-prompt="What are your opening hours?">Opening hours</button></div>
    <form id="chat-form" class="chat-compose"><input id="chat-input" placeholder="Ask Huhu’s something..." autocomplete="off" aria-label="Your message"><button type="submit">Send</button></form>
  </section>
`;

let toastTimer;
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function getVisibleItems() {
  return menu.filter((item) => {
    const matchesCategory = state.activeCategory === "All" || item.category === state.activeCategory;
    const text = (item.name + " " + (item.description || "") + " " + item.category).toLowerCase();
    const matchesQuery = text.includes(state.query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });
}

function selectedVariant(item) {
  if (!item.variants?.length) return null;
  const index = Math.min(variantChoice[item.id] || 0, item.variants.length - 1);
  return item.variants[index];
}
const priceHtml = (amount) => `<i>KES</i>${money(amount)}`;

function renderCategories() {
  const holder = document.querySelector("#category-bar");
  const previousScroll = holder.scrollLeft;
  holder.innerHTML = `<button type="button" class="category-chip ${state.activeCategory === "All" ? "active" : ""}" data-category="All" aria-pressed="${state.activeCategory === "All"}">All</button>` +
    categories.map((category) => {
      const active = state.activeCategory === category.id;
      return `<button type="button" class="category-chip ${active ? "active" : ""}" data-category="${escapeHtml(category.id)}" aria-pressed="${active}">${escapeHtml(category.label)}</button>`;
    }).join("");
  holder.scrollLeft = previousScroll;
  const active = holder.querySelector(".active");
  if (active && holder.scrollWidth > holder.clientWidth) {
    const target = active.offsetLeft - (holder.clientWidth - active.offsetWidth) / 2;
    holder.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }
}

function sizesHtml(item, withPrices) {
  if (!item.variants?.length) return "";
  if (item.variants.length === 1) return `<div class="sizes one ${withPrices ? "" : "compact"}"><span>${escapeHtml(item.variants[0].label)}</span></div>`;
  const selected = Math.min(variantChoice[item.id] || 0, item.variants.length - 1);
  return `<div class="sizes ${withPrices ? "" : "compact"}" role="radiogroup" aria-label="Choose an option for ${escapeHtml(item.name)}">${item.variants.map((v, i) =>
    `<button type="button" role="radio" aria-checked="${i === selected}" class="size ${i === selected ? "on" : ""}" data-pick="${escapeHtml(item.id)}" data-i="${i}"><span>${escapeHtml(v.label)}</span>${withPrices ? `<small>${money(v.price)}</small>` : ""}</button>`).join("")}</div>`;
}

function dishCard(item) {
  const variant = selectedVariant(item);
  const price = variant ? variant.price : item.price;
  const off = item.available === false;
  return `
    <article class="dish">
      <div class="dish-photo"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" width="800" height="400">${item.badge ? `<span class="dish-tag">${escapeHtml(item.badge)}</span>` : ""}</div>
      <div class="dish-body">
        <h4>${escapeHtml(item.name)}</h4>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        ${sizesHtml(item, true)}
        <div class="dish-foot">
          <span class="price" data-price-for="${escapeHtml(item.id)}">${priceHtml(price)}</span>
          <button class="btn btn-red btn-add" type="button" data-add="${escapeHtml(item.id)}" ${off ? "disabled" : ""} aria-label="Add ${escapeHtml(item.name)} to your order">${off ? "Unavailable" : "Add to order"}</button>
        </div>
      </div>
    </article>`;
}

function menuRow(item) {
  const variant = selectedVariant(item);
  const price = variant ? variant.price : item.price;
  const off = item.available === false;
  return `
    <article class="row">
      <div class="row-photo"><img src="${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async" width="72" height="72"></div>
      <div class="row-text">
        <h4>${escapeHtml(item.name)}</h4>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        ${sizesHtml(item, false)}
      </div>
      <div class="row-end">
        <span class="price" data-price-for="${escapeHtml(item.id)}">${priceHtml(price)}</span>
        <button class="add-round" type="button" data-add="${escapeHtml(item.id)}" ${off ? "disabled" : ""} aria-label="${off ? "Unavailable: " : "Add "}${escapeHtml(item.name)}${off ? "" : " to your order"}">${off ? "Out" : ic.plus}</button>
      </div>
    </article>`;
}

function renderMenu() {
  const grid = document.querySelector("#product-grid");
  const visible = getVisibleItems();
  document.querySelector("#results-label").textContent = `Showing ${visible.length} ${visible.length === 1 ? "item" : "items"}${state.activeCategory !== "All" ? " in " + state.activeCategory : ""}`;
  renderCategories();
  if (!visible.length) {
    const narrowed = state.activeCategory !== "All" && state.query.trim();
    grid.innerHTML = `<div class="menu-empty"><h3>No menu items found</h3><p>${narrowed ? `Nothing in ${escapeHtml(state.activeCategory)} matches that search.` : "Try another search or choose a different category."}</p>${narrowed ? `<button class="btn btn-red" id="search-all" type="button">Search all categories</button> ` : ""}<button class="btn ${narrowed ? "btn-line" : "btn-red"}" id="reset-search" type="button">Clear search</button></div>`;
    return;
  }
  const groups = categories.map((category) => ({ category, items: visible.filter((item) => item.category === category.id) })).filter((group) => group.items.length);
  const known = new Set(categories.map((category) => category.id));
  const extra = [...new Set(visible.filter((item) => !known.has(item.category)).map((item) => item.category))];
  extra.forEach((name) => groups.push({ category: { id: name, label: name }, items: visible.filter((item) => item.category === name) }));
  grid.innerHTML = groups.map(({ category, items }) => {
    const compact = COMPACT_CATEGORIES.has(category.id);
    return `
      <section class="menu-group" aria-label="${escapeHtml(category.label || category.id)}">
        <header class="group-head"><h3>${escapeHtml(category.label || category.id)}</h3>${category.intro ? `<p>${escapeHtml(category.intro)}</p>` : ""}</header>
        ${compact ? `<div class="menu-rows">${items.map(menuRow).join("")}</div>` : `<div class="dish-grid">${items.map(dishCard).join("")}</div>`}
      </section>`;
  }).join("");
}

function renderOffersPage() {
  const host = document.querySelector("#offers-list");
  if (!host) return;
  const offers = menu.filter((item) => item.category === "Offers");
  if (!offers.length) {
    host.innerHTML = `<div class="menu-empty"><h3>No offers right now</h3><p>Check the full menu for everything we serve.</p><button class="btn btn-red" type="button" data-nav="menu">Browse the menu</button></div>`;
    return;
  }
  host.innerHTML = offers.map((item) => {
    const art = offerArt[item.id];
    const off = item.available === false;
    const variant = selectedVariant(item);
    const price = variant ? variant.price : item.price;
    return `
      <article class="offer-feature">
        ${art
          ? `<div class="offer-art"><img src="${art.src}" alt="${escapeHtml(art.alt)}" width="1920" height="1080" loading="lazy" decoding="async"></div>`
          : `<div class="offer-photo"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async"></div>`}
        <div class="offer-meta">
          <div class="offer-text"><h3>${escapeHtml(item.name)}</h3>${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}</div>
          <div class="offer-buy"><span class="price big">${priceHtml(price)}</span><button class="btn btn-red btn-add" type="button" data-add="${escapeHtml(item.id)}" ${off ? "disabled" : ""} aria-label="Add ${escapeHtml(item.name)} to your order">${off ? "Unavailable" : "Add to order"}</button></div>
        </div>
      </article>`;
  }).join("");
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}
function cartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function addToCart(item, variant) {
  const variantName = variant?.label || "";
  const price = variant?.price ?? item.price;
  const key = item.id + (variantName ? "::" + variantName : "");
  const found = state.cart.find((entry) => entry.key === key);
  if (found) found.qty += 1;
  else state.cart.push({ key, id: item.id, name: item.name, variant: variantName, price, image: item.image, qty: 1 });
  renderCart();
  showToast(`${item.name}${variantName ? " · " + variantName : ""} added to your order`);
}
function changeQty(key, change) {
  const item = state.cart.find((entry) => entry.key === key);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) state.cart = state.cart.filter((entry) => entry.key !== key);
  renderCart();
}
function renderCart() {
  try { localStorage.setItem("huhus-demo-cart", JSON.stringify(state.cart)); } catch {}
  const count = cartCount();
  const total = cartTotal();
  const countEl = document.querySelector("#cart-count");
  countEl.textContent = count;
  countEl.classList.toggle("has-items", count > 0);
  document.querySelector("#cart-total").textContent = count ? `KES ${money(total)}` : "";
  document.querySelector("#drawer-count").textContent = `(${count})`;
  const bar = document.querySelector("#open-cart-bar");
  bar.hidden = count === 0;
  document.querySelector("#bar-count").textContent = `${count} ${count === 1 ? "item" : "items"}`;
  document.querySelector("#bar-total").textContent = `KES ${money(total)}`;
  document.body.classList.toggle("cart-has-items", count > 0);
  const content = document.querySelector("#cart-content");
  const foot = document.querySelector("#cart-foot");
  if (!state.cart.length) {
    content.innerHTML = `<div class="cart-empty"><h3>Your order is empty</h3><p>Good things are waiting on the menu.</p><button class="btn btn-red" id="browse-menu" type="button">Browse the menu</button></div>`;
    foot.innerHTML = "";
    return;
  }
  content.innerHTML = state.cart.map((item) => `
    <div class="cart-line">
      <img src="${escapeHtml(item.image)}" alt="" width="64" height="64">
      <div class="cart-line-body">
        <div class="cl-top"><b>${escapeHtml(item.name)}</b><strong>KES ${money(item.price * item.qty)}</strong></div>
        <small>${item.variant ? escapeHtml(item.variant) + " · " : ""}KES ${money(item.price)} each</small>
        <div class="cl-bottom">
          <div class="qty-control"><button type="button" data-qty="-1" data-key="${escapeHtml(item.key)}" aria-label="Decrease quantity">−</button><span aria-live="polite">${item.qty}</span><button type="button" data-qty="1" data-key="${escapeHtml(item.key)}" aria-label="Increase quantity">+</button></div>
          <button type="button" class="link-btn" data-remove="${escapeHtml(item.key)}">Remove</button>
        </div>
      </div>
    </div>`).join("");
  foot.innerHTML = `<div class="cart-subtotal"><span>Subtotal</span><b>KES ${money(total)}</b></div><p>Delivery fees, if applicable, are not included in this demo.</p><button class="btn btn-red btn-block" id="go-checkout" type="button">Continue to checkout</button>`;
}

let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  state.cartOpen = true;
  document.querySelector("#overlay").classList.add("visible");
  const drawer = document.querySelector("#cart-drawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  setTimeout(() => document.querySelector("#close-cart").focus({ preventScroll: true }), 50);
}
function closeCart() {
  if (!state.cartOpen) return;
  state.cartOpen = false;
  document.querySelector("#cart-drawer").classList.remove("open");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden", "true");
  if (!state.checkoutOpen) {
    document.querySelector("#overlay").classList.remove("visible");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
}
function openCheckout() {
  if (!state.cart.length) return;
  closeCart();
  state.checkoutOpen = true;
  document.querySelector("#checkout-modal").classList.add("visible");
  document.querySelector("#checkout-modal").setAttribute("aria-hidden", "false");
  document.querySelector("#checkout-total").textContent = `KES ${money(cartTotal())}`;
  document.querySelector("#checkout-summary").innerHTML = `<h3>Your order</h3>` + state.cart.map((item) =>
    `<div class="sum-line"><span>${item.qty} × ${escapeHtml(item.name)}${item.variant ? ` <em>${escapeHtml(item.variant)}</em>` : ""}</span><b>KES ${money(item.price * item.qty)}</b></div>`).join("");
  document.querySelector("#checkout-modal").scrollTop = 0;
}
function closeCheckout() {
  state.checkoutOpen = false;
  document.querySelector("#checkout-modal").classList.remove("visible");
  document.querySelector("#checkout-modal").setAttribute("aria-hidden", "true");
  document.querySelector("#overlay").classList.remove("visible");
}

function setFulfilment(mode) {
  state.fulfilment = mode;
  document.querySelectorAll(".fulfilment-option").forEach((button) => button.classList.toggle("selected", button.dataset.fulfilment === mode));
  const address = document.querySelector("#address-field");
  address.style.display = mode === "Delivery" ? "grid" : "none";
  address.querySelector("input").required = mode === "Delivery";
}

async function completeDemoOrder(form) {
  const data = new FormData(form);
  const customerName = String(data.get("customerName") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const address = String(data.get("address") || "").trim();
  const paymentMethod = String(data.get("paymentMethod") || "cash");
  if (!customerName || !phone || (state.fulfilment === "Delivery" && !address)) return;
  const button = form.querySelector('button[type="submit"]');
  const original = button.innerHTML;
  button.disabled = true;
  button.textContent = "Submitting...";
  try {
    const response = await fetch("/api/orders", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName, phone, fulfilment: state.fulfilment.toLowerCase(), deliveryAddress: address,
        notes: String(data.get("notes") || "").trim(), paymentMethod,
        items: state.cart.map((item) => ({ itemId: item.id, variant: item.variant || "", quantity: item.qty }))
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "The order could not be submitted.");
    const summary = state.cart.map((item) => item.qty + " × " + item.name + (item.variant ? " (" + item.variant + ")" : "")).join(" · ");
    document.querySelector("#success-ref").innerHTML = '<b>' + escapeHtml(result.reference) + '</b><span>' + escapeHtml(customerName) + ' · ' + escapeHtml(state.fulfilment) + ' · KES ' + money(result.totalKes || cartTotal()) + '</span><small>' + escapeHtml(summary) + '</small>';
    document.querySelector("#success-eyebrow").textContent = result.paymentStatus === "pending" ? "PAYMENT REQUEST SENT" : "ORDER SAVED";
    document.querySelector("#success-title").textContent = result.paymentStatus === "pending" ? "Check your phone" : "Order received";
    document.querySelector("#success-message").textContent = result.paymentStatus === "pending"
      ? "Complete the M-Pesa prompt on your phone. The order will only be confirmed after Safaricom verifies payment."
      : "This test order is visible in Huhu’s management dashboard. It is not being sent to restaurant staff for fulfilment.";
    closeCheckout();
    document.querySelector("#success-modal").classList.add("visible");
    document.querySelector("#success-modal").setAttribute("aria-hidden", "false");
    state.cart = [];
    renderCart();
    form.reset();
    setFulfilment("Delivery");
  } catch (error) {
    showToast(error.message || "Order submission failed.");
  } finally {
    button.disabled = false;
    button.innerHTML = original;
  }
}

async function loadBackendMenu() {
  try {
    const response = await fetch("/api/menu");
    if (!response.ok) return;
    const payload = await response.json();
    if (Array.isArray(payload.items) && payload.items.length) {
      const previous = new Map(menu.map((item) => [item.id, item]));
      menu = payload.items.map((item) => {
        const old = previous.get(item.id) || {};
        return { ...old, ...item, image: item.image_url || menuImageMap[item.id] || categoryImageMap[item.category] || old.image || pizzaImage,
          variants: Array.isArray(item.variants) && item.variants.length ? item.variants : undefined, available: item.available !== false };
      });
    }
    if (Array.isArray(payload.categories) && payload.categories.length) {
      const previous = new Map(categories.map((item) => [item.id, item]));
      categories = payload.categories.map((item) => ({ ...(previous.get(item.id) || {}), ...item, image: item.image_url || categoryImageMap[item.id] || (previous.get(item.id) || {}).image || pizzaImage }));
    }
    renderMenu();
    renderHeroBar();
    renderOffersPage();
  } catch { /* keep the bundled catalogue available when offline */ }
}
async function loadPaymentOptions() {
  try {
    const response = await fetch("/api/health");
    const health = await response.json();
    const option = document.querySelector('#payment-method option[value="mpesa"]');
    const note = document.querySelector("#payment-note");
    if (!option) return;
    option.disabled = !health.mpesaEnabled;
    if (health.mpesaEnabled) note.textContent = "M-Pesa is connected. Your order updates only after Safaricom confirms the payment.";
  } catch {}
}
function initChatPreview() {
  const panel = document.querySelector("#chat-panel"), launcher = document.querySelector("#chat-launcher");
  const messages = document.querySelector("#chat-messages"), input = document.querySelector("#chat-input");
  const add = (value, role) => {
    const node = document.createElement("div"); node.className = "chat-message " + role;
    node.textContent = value; messages.appendChild(node); messages.scrollTop = messages.scrollHeight;
  };
  const reply = (value) => {
    const q = value.toLowerCase();
    if (/menu|pizza|burger|chicken/.test(q)) return "You can explore pizzas, burgers, chicken, sides, drinks and sharing offers in the menu. Select an item to add it to your order.";
    if (/deliver|collect|pickup/.test(q)) return "The ordering experience supports delivery and collection. Huhu’s team will confirm delivery areas, charges and collection timing before launch.";
    if (/hour|open|close/.test(q)) return "The current preview shows opening hours as 8:00 AM to 11:00 PM daily. Live hours will be confirmed with Huhu’s.";
    if (/mpesa|pay|payment/.test(q)) return "The planned payment flow uses a real M-Pesa STK Push. Payment will only be marked complete after Safaricom sends a successful callback.";
    if (/order|track|status/.test(q)) return "The system stores orders and tracks status. Customer WhatsApp updates can be connected after Huhu’s workflow is agreed.";
    if (/person|human|staff|manager/.test(q)) return "The live experience can hand conversations to Huhu’s team. This preview is scripted and does not connect to staff.";
    return "I can help with the menu, delivery, collection, opening hours, ordering or payments. What would you like to know?";
  };
  const send = (value) => { const clean = String(value || "").trim(); if (!clean) return; add(clean, "customer"); window.setTimeout(() => add(reply(clean), "assistant"), 220); };
  launcher.addEventListener("click", () => { panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); launcher.hidden = true; input.focus(); });
  document.querySelector("#chat-close").addEventListener("click", () => { panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); launcher.hidden = false; });
  document.querySelector("#chat-form").addEventListener("submit", (event) => { event.preventDefault(); send(input.value); input.value = ""; });
  panel.querySelectorAll("[data-chat-prompt]").forEach((button) => button.addEventListener("click", () => send(button.dataset.chatPrompt)));
}

let activeHeroSlide = 0;
const heroSlideCount = heroOffers.length;
function renderHeroBar() {
  const item = menu.find((entry) => entry.id === heroOffers[activeHeroSlide]);
  const button = document.querySelector("#hero-add-offer");
  const desc = document.querySelector("#hero-desc");
  if (!button || !desc) return;
  if (!item) { button.hidden = true; desc.textContent = ""; return; }
  button.hidden = false;
  button.dataset.add = item.id;
  button.disabled = item.available === false;
  button.innerHTML = item.available === false ? "Unavailable" : `Add to order <span class="btn-price">KES ${money(item.price)}</span>`;
  button.setAttribute("aria-label", `Add ${item.name} to your order`);
  desc.textContent = item.description || item.name;
}
function showHeroSlide(index) {
  activeHeroSlide = (index + heroSlideCount) % heroSlideCount;
  document.querySelectorAll("[data-offer-image]").forEach((slide, i) => {
    slide.classList.toggle("active", i === activeHeroSlide);
    slide.setAttribute("aria-hidden", String(i !== activeHeroSlide));
  });
  document.querySelectorAll("[data-hero-index]").forEach((dot, i) => {
    const active = i === activeHeroSlide;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-selected", String(active));
  });
  const count = document.querySelector("#offer-current");
  if (count) count.textContent = String(activeHeroSlide + 1).padStart(2, "0");
  renderHeroBar();
}

// Autoplay is gentle: it stops for reduced motion, while the pointer or focus is on the
// carousel, in a hidden tab, away from the home view, and for good after any manual choice.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let heroHold = false;
let heroManual = false;
const heroStage = document.querySelector(".hero");
window.setInterval(() => {
  if (reduceMotion || heroHold || heroManual || document.hidden || document.body.classList.contains("view-offers")) return;
  showHeroSlide(activeHeroSlide + 1);
}, 7000);
heroStage.addEventListener("pointerenter", () => { heroHold = true; });
heroStage.addEventListener("pointerleave", () => { heroHold = false; });
heroStage.addEventListener("focusin", () => { heroHold = true; });
heroStage.addEventListener("focusout", () => { heroHold = false; });
let touchStart = null;
const stage = document.querySelector("#hero-stage");
stage.addEventListener("touchstart", (event) => {
  const touch = event.touches[0];
  touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });
stage.addEventListener("touchend", (event) => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    heroManual = true;
    showHeroSlide(activeHeroSlide + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

// Header state while scrolling.
let scrollTicking = false;
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    document.documentElement.classList.toggle("scrolled", window.scrollY > 24);
    scrollTicking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Two views share one page: the home view and the offers view (#offers).
function route() {
  const isOffers = window.location.hash === "#offers";
  document.querySelector("#home-view").hidden = isOffers;
  document.querySelector("#offers-view").hidden = !isOffers;
  document.body.classList.toggle("view-offers", isOffers);
  document.querySelectorAll(".desktop-nav a").forEach((link) => {
    const current = isOffers ? link.dataset.nav === "offers" : false;
    if (current) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  if (isOffers) {
    renderOffersPage();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}
window.addEventListener("hashchange", route);
function navigate(target) {
  if (target === "offers") {
    if (window.location.hash === "#offers") window.scrollTo({ top: 0, behavior: "smooth" });
    else window.location.hash = "#offers";
    return;
  }
  const sectionId = { menu: "menu-section", search: "menu-section", visit: "visit-us", home: "" }[target] ?? "";
  if (window.location.hash === "#offers") {
    history.pushState(null, "", window.location.pathname + window.location.search);
    route();
  }
  requestAnimationFrame(() => {
    const section = sectionId ? document.getElementById(sectionId) : null;
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    if (target === "search") setTimeout(() => document.querySelector("#menu-search").focus({ preventScroll: true }), 350);
  });
}

function flashAdded(button) {
  if (button.dataset.flashing) return;
  button.dataset.flashing = "1";
  const original = button.innerHTML;
  button.classList.add("added");
  button.innerHTML = button.classList.contains("add-round") ? ic.check : "Added";
  setTimeout(() => {
    button.classList.remove("added");
    button.innerHTML = original;
    delete button.dataset.flashing;
  }, 1000);
}

document.addEventListener("click", (event) => {
  const navLink = event.target.closest("[data-nav]");
  if (navLink) { event.preventDefault(); navigate(navLink.dataset.nav); return; }
  if (event.target.closest("[data-hero-next]")) { heroManual = true; showHeroSlide(activeHeroSlide + 1); return; }
  if (event.target.closest("[data-hero-prev]")) { heroManual = true; showHeroSlide(activeHeroSlide - 1); return; }
  const heroDot = event.target.closest("[data-hero-index]");
  if (heroDot) { heroManual = true; showHeroSlide(Number(heroDot.dataset.heroIndex)); return; }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    state.activeCategory = categoryButton.dataset.category;
    renderMenu();
    const section = document.querySelector("#menu-section");
    if (section.getBoundingClientRect().top < 0) section.scrollIntoView({ behavior: "auto", block: "start" });
    return;
  }
  const sizeButton = event.target.closest("[data-pick]");
  if (sizeButton) {
    const id = sizeButton.dataset.pick;
    const index = Number(sizeButton.dataset.i);
    variantChoice[id] = index;
    const item = menu.find((entry) => entry.id === id);
    document.querySelectorAll(`[data-pick="${CSS.escape(id)}"]`).forEach((button) => {
      const on = Number(button.dataset.i) === index;
      button.classList.toggle("on", on);
      button.setAttribute("aria-checked", String(on));
    });
    const variant = item && selectedVariant(item);
    if (variant) document.querySelectorAll(`[data-price-for="${CSS.escape(id)}"]`).forEach((node) => { node.innerHTML = priceHtml(variant.price); });
    return;
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const item = menu.find((entry) => entry.id === addButton.dataset.add);
    if (!item || item.available === false) return;
    addToCart(item, selectedVariant(item));
    if (addButton.classList.contains("btn-add") || addButton.classList.contains("add-round")) flashAdded(addButton);
    return;
  }
  const qtyButton = event.target.closest("[data-qty]");
  if (qtyButton) {
    changeQty(qtyButton.dataset.key, Number(qtyButton.dataset.qty));
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    const line = state.cart.find((entry) => entry.key === removeButton.dataset.remove);
    if (line) changeQty(line.key, -line.qty);
    return;
  }
  if (event.target.closest("#open-cart, #open-cart-bar")) { openCart(); return; }
  if (event.target.closest("#close-cart")) { closeCart(); return; }
  if (event.target.closest("#close-checkout")) { closeCheckout(); return; }
  if (event.target.closest("#browse-menu")) { closeCart(); navigate("menu"); return; }
  if (event.target.closest("#go-checkout")) { openCheckout(); return; }
  if (event.target.closest("#search-all")) { state.activeCategory = "All"; renderMenu(); return; }
  if (event.target.closest("#reset-search")) { state.query = ""; document.querySelector("#menu-search").value = ""; state.activeCategory = "All"; renderMenu(); return; }
  const goCategory = event.target.closest("[data-go-category]");
  if (goCategory) {
    state.activeCategory = goCategory.dataset.goCategory;
    renderMenu();
    navigate("menu");
    return;
  }
  const fulfilmentButton = event.target.closest("[data-fulfilment]");
  if (fulfilmentButton) { setFulfilment(fulfilmentButton.dataset.fulfilment); return; }
  if (event.target.closest("#success-done")) {
    document.querySelector("#success-modal").classList.remove("visible");
    document.querySelector("#success-modal").setAttribute("aria-hidden", "true");
    navigate("menu");
    return;
  }
  if (event.target.id === "overlay") {
    closeCart();
    if (state.checkoutOpen) closeCheckout();
  }
});

document.querySelector("#menu-search").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderMenu();
});

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  completeDemoOrder(event.currentTarget);
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    navigate("search");
  }
  if (event.key === "Escape") { closeCart(); closeCheckout(); }
});

// PWA install experience. Android Chromium browsers can offer a native install prompt.
// iOS does not expose that prompt API, so its install flow must use the browser's Share menu.
const installButton = document.querySelector("#install-app");
const installHelpModal = document.querySelector("#install-help-modal");
const installHelpTitle = document.querySelector("#install-help-title");
const installHelpIntro = document.querySelector("#install-help-intro");
const installSteps = document.querySelector("#install-steps");
const installNote = document.querySelector("#install-note");
let deferredInstallPrompt = null;

const userAgent = navigator.userAgent || "";
const isIOS = /iPhone|iPad|iPod/i.test(userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(userAgent);
const isEmbeddedBrowser = /Instagram|FBAN|FBAV|WhatsApp|Messenger|TikTok|LinkedInApp/i.test(userAgent);

const isRunningStandalone = () => window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

if (isRunningStandalone()) installButton.hidden = true;

function renderInstallGuidance() {
  if (isIOS) {
    installHelpTitle.textContent = "Add Huhu's to your iPhone";
    installHelpIntro.textContent = isEmbeddedBrowser
      ? "This page is open inside another app. Open it in Safari first, then add Huhu's to your Home Screen."
      : "Apple uses the Share menu for app installation. Follow these steps to add Huhu's to your Home Screen.";
    installSteps.innerHTML = isEmbeddedBrowser
      ? `<div><b>1. Open in Safari</b><span>Open the browser options in this app and choose “Open in Safari”.</span></div>
         <div><b>2. Tap Share</b><span>In Safari, tap the Share button on the page.</span></div>
         <div><b>3. Add Huhu's</b><span>Choose “Add to Home Screen”, turn on “Open as Web App” if shown, then tap Add.</span></div>`
      : `<div><b>1. Tap Share</b><span>In Safari, tap the Share button on the Huhu's page.</span></div>
         <div><b>2. Choose Add to Home Screen</b><span>Scroll through the Share options and tap “Add to Home Screen”.</span></div>
         <div><b>3. Confirm</b><span>Turn on “Open as Web App” if shown, then tap Add.</span></div>`;
    installNote.textContent = "This is normal on iPhone. Websites cannot open Apple's install sheet from their own button.";
    return;
  }

  if (isAndroid) {
    installHelpTitle.textContent = "Install Huhu's on Android";
    installHelpIntro.textContent = isEmbeddedBrowser
      ? "This page is open inside another app. Open it in Chrome to install Huhu's."
      : "Use Chrome or Samsung Internet to add Huhu's to your phone like an app.";
    installSteps.innerHTML = isEmbeddedBrowser
      ? `<div><b>1. Open in Chrome</b><span>Use the browser menu in this app and choose “Open in Chrome”.</span></div>
         <div><b>2. Open the browser menu</b><span>In Chrome, tap the three dots (⋮) at the top right.</span></div>
         <div><b>3. Install Huhu's</b><span>Tap “Install app” or “Add to Home screen”, then confirm.</span></div>`
      : `<div><b>1. Open the browser menu</b><span>In Chrome, tap the three dots (⋮) at the top right.</span></div>
         <div><b>2. Choose Install app</b><span>Tap “Install app”. If that option is not shown, choose “Add to Home screen”.</span></div>
         <div><b>3. Confirm</b><span>Accept the prompt. Huhu's will appear with your other apps.</span></div>`;
    installNote.textContent = "If Chrome does not show an install option, it has not offered installation for this visit yet. Open the page in Chrome, interact with it, and check the browser menu again.";
    return;
  }

  installHelpTitle.textContent = "Install the Huhu's app";
  installHelpIntro.textContent = "Add Huhu's to your device for an app-style experience and quicker access to the menu.";
  installSteps.innerHTML = `<div><b>Chrome or Edge</b><span>Use the install icon in the address bar or choose “Install Huhu's” from the browser menu.</span></div>`;
  installNote.textContent = "The exact install option depends on your browser.";
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = isRunningStandalone();
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installButton.hidden = true;
  showToast("Huhu's has been added to your device");
});

function openInstallHelp() {
  renderInstallGuidance();
  installHelpModal.classList.add("visible");
  installHelpModal.setAttribute("aria-hidden", "false");
}

installButton.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    const installPrompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice?.outcome === "accepted") {
        installButton.hidden = true;
        return;
      }
      openInstallHelp();
      return;
    } catch {
      openInstallHelp();
      return;
    }
  }
  openInstallHelp();
});

function closeInstallHelp() {
  installHelpModal.classList.remove("visible");
  installHelpModal.setAttribute("aria-hidden", "true");
}
document.querySelector("#close-install-help").addEventListener("click", closeInstallHelp);
document.querySelector("#close-install-help-done").addEventListener("click", closeInstallHelp);
installHelpModal.addEventListener("click", (event) => {
  if (event.target === installHelpModal) closeInstallHelp();
});

function updateNetworkStatus() {
  const status = document.querySelector("#network-status");
  status.textContent = navigator.onLine ? "Online" : "Offline mode";
  status.classList.toggle("offline", !navigator.onLine);
}
window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
updateNetworkStatus();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // The ordering demo remains usable online if service-worker registration is unavailable.
    });
  });
}

route();
renderMenu();
renderCart();
showHeroSlide(0);
setFulfilment("Delivery");
loadBackendMenu();
loadPaymentOptions();
initChatPreview();

}
