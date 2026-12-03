const WHATSAPP_NUMBER = "233507762570";

const inventory = [
  {
    id: "1",
    brand: "Apple",
    category: "Phones & Tablets",
    model: "Iphone 13",
    price: 999,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/iphone 13 ,128 gig.jpg"
  },
  {
    id: "2",
    brand: "Apple",
    category: "Phones & Tablets",
    model: "Iphone",
    price: 499,
    isNewArrival: true,
    inSlideshow: true,// show in slideshow
    imageUrl: "images/iphone 1.jpg"
  },
  {
    id: "3",
    brand: "Samsung",
    category: "Phones & Tablets",
    model: "Galaxy S24",
    price: 7800,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/samsung 8.jpg"
  },
  {
    id: "4",
    brand: "Air",
    category: "Electronics",
    model: "pods",
    price: 1100,
    isNewArrival: true,
    inSlideshow: true,// show in slideshow
    imageUrl: "images/Apple Airpods .jpg"
  },
  {
    id: "5",
    brand: "Lenovo",
    category: "Electronics",
    model: "Earbuds",
    price: 420,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Lenovo Earbuds 20.jpg"
  },
  {
    id: "6",
    brand: "Dell",
    category: "computing",
    model: "Vostro Laptop",
    price: 5400,
    isNewArrival: true,
    inSlideshow: true,// show in slideshow
    imageUrl: "images/Dell vostro 7.jpg"
  },
  {
    id: "7",
    brand: "computer",
    category: "Electronics",
    model: "webcam",
    price: 5900,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Computer webcam 13.jpg"
  },
  {
    id: "8",
    brand: "Sony",
    category: "Gaming",
    model: "PlayStation 4 Slim",
    price: 1100,
    isNewArrival: true,
    inSlideshow: true,
    imageUrl: "images/playstation 4 slim 12.jpg"
  },
  {
    id: "9",
    brand: "Singer",
    category: "Home & Office",
    model: "Electric Sewing Machine",
    price: 1100,
    isNewArrival: true,
    inSlideshow: false,
    imageUrl: "images/Electric Sewing Machine 33.jpg"
  },
  
  {
    id: "10",
    brand: "Home",
    category: "Home & Office",
    model: "Clothes Hanger",
    price: 150,
    isNewArrival: true,
    inSlideshow: false,
    imageUrl: "images/cloth Hanger with shoe 25.jpg"
  },
  {
    id: "11",
    brand: "Generic",
    category: "Home & Office",
    model: "Desk Alarm Clock",
    price: 120,
    isNewArrival: false,
    inSlideshow: true,// show in slideshow
    imageUrl: "images/Digital alarm 11.jpg"
  },
  {
    id: "12",
    brand: "Ultra",
    category: "Phones & Tablets",
    model: "Smart Watch",
    price: 120,
    isNewArrival: false,
    inSlideshow: true,// show in slideshow
    imageUrl: "images/Ultra smart watch 18.jpg"
  },
   {
    id: "13",
    brand: "Unisex",
    category: "",
    model: "Anti Blue light spectacle",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Unisex Anti Blue light spectacles 24.jpg"
  },
   {
    id: "14",
    brand: "stand",
    category: "Electronics",
    model: " with fan",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in lsideshow
    imageUrl: "images/Laptop stand with fan 16.jpg"
  },
   {
    id: "15",
    brand: "Oraimo",
    category: "Electronics",
    model: "Waterproof Earbuds",
    price: 120,
    isNewArrival: true,
    inSlideshow: false,
    imageUrl: "images/Oraimo waterproof Earbuds 19.jpg"
  },
   {
    id: "16",
    brand: "Portable",
    category: "Home",
    model: "Fabric Wardrobe",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Portable Fabric Wardrobe 29.jpg"
  },
   {
    id: "17",
    brand: "Rechargeable",
    category: "Home & Office",
    model: "vacuum cleaner",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Rechargeable vacuum cleaner 31.jpg"
  },
  {
    id: "18",
    brand: "Tummy",
    category: "Health & fithnes",
    model: "Trimmer",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Tummy Trimmer 23.jpg"
  },
  {
    id: "19",
    brand: "Universal",
    category: "Elecronics",
    model: "Dongle Modem",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Universal Dongle Modem 39.jpg"
  },
  {
    id: "20",
    brand: "2in1set",
    category: "FASHION & FOOTWEARS",
    model: "Couples Necklace",
    price: 80,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/2in1set Couples Necklace.jpg"
  },
  {
    id: "21",
    brand: "Big Men",
    category: "FASHION & FOOTWEARS",
    model: "Tops & Down",
    price: 250,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Big Men Tops & Down Attire.jpg"
  },
  {
    id: "22",
    brand: "Box 3",
    category: "Elecronics",
    model: " Led Bluetooth",
    price: 500,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Box 3 Led Bluetooth Speaker.jpg"
  },
  {
    id: "23",
    brand: "Ladies",
    category: "FASHION & FOOTWEARS",
    model: "Gift set",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Ladies Gift set.jpg"
  },
  {
    id: "24",
    brand: "Men long ",
    category: "FASHION & FOOTWEARS",
    model: "sleeves Hoodies",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Men long sleeves Hoodies 21.jpg"
  },
  {
    id: "25",
    brand: "Men Multi",
    category: "FASHION & FOOTWEARS",
    model: "Colours Sneaker",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Men Multi-Colours Sneaker.jpg"
  },
  {
    id: "26",
    brand: "Men stainless",
    category: "FASHION & FOOTWEARS",
    model: "steel Watch",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Men stainless steel Watch 15.jpg"
  },
  {
    id: "27",
    brand: "Men TOP & Down",
    category: "FASHION & FOOTWEARS",
    model: "All Black Attire",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Men Top & Down All Black Attire.jpg"
  },
  {
    id: "28",
    brand: "Roch x",
    category: "Elecronics",
    model: "Bass Home speaker",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Roch x-bass home 37.jpg"
  },
  {
    id: "29",
    brand: "Unisex",
    category: "FASHION & FOOTWEARS",
    model: "Sneaker",
    price: 120,
    isNewArrival: true,
    inSlideshow: true,//show in slideshow
    imageUrl: "images/Unisex Sneaker 31.jpg"
  },
  
];

const categoryData = [
  {
    name: "Phones & Tablets",
    groups: [
      {
        title: "SMARTPHONES",
        items: [
          { label: "iPhone", query: "apple iphone" },
          { label: "Samsung Galaxy", query: "samsung galaxy" },
          { label: "Android Phones", query: "galaxy android phone" }
        ]
      },
      {
        title: "TABLETS & WEARABLES",
        items: [
          { label: "iPads & Tabs", query: "ipad tab tablet" },
          { label: "Smartwatches", query: "watch smartwatch" }
        ]
      }
    ]
  },
  {
    name: "Electronics",
    groups: [
      {
        title: "AUDIO & SOUND",
        items: [
          { label: "AirPods & Earbuds", query: "air pods earbuds audio" },
          { label: "Bluetooth Speakers", query: "speaker bluetooth sound" },
          { label: "Headphones", query: "headphone headset audio" },
          { label: "Accesories", query: "webcam stand tripod modem wifi stand "}
        ]
      },
      {
        title: "TV & HOME APPLIANCES",
        items: [
          { label: "Smart TVs", query: "tv smart television" },
          { label: "Home Appliances", query: " cleaner appliance sewing machine" }
        ]
      }
    ]
  },
  {
    name: "Computing",
    groups: [
      {
        title: "LAPTOPS & COMPUTERS",
        items: [
          { label: "Laptops", query: "laptop dell hp lenovo vostro probook" },
          { label: "Desktop", query: "systemunit computers monitors" }
        ]
      }
    ]
  },
  {
    name: "Home & Office",
    groups: [
      {
        title: "WORKSPACE & HOME",
        items: [
          { label: "Desk Gear", query: "desk alarm clock" },
          { label: "Clothes Hangers & Storage", query: "hanger clothes wardrobe rack" },
          { label: "Appliances", query: " cleaner sewing machine appliance" }
        ]
      }
    ]
  },
  {
    name: "Gaming",
    groups: [
      {
        title: "CONSOLES & GAMING",
        items: [
          { label: "Gaming Consoles", query: "playstation gaming console ps4" }
        ]
      }
    ]
  },
   {
    name: "HEALTH & FITHNES",
    groups: [
      {
        title: "FITHNES",
        items: [
          { label: "Fithness", query: "Tummy" },
        ]
      }
    ]
  },
   {
    name: "FASHION & FOOTWEARS",
    groups: [
      {
        title: "FASHION & FOOTWEARS",
        items: [
          { label: "Fashion", query: "stainless steel   couples necklace set Gift" },
          { label: "Footwears", query: "sneaker shoe " },
          { label: "Tops & Downs", query: "tops down hoodies trousers "}
        ]
      }
    ]
  },
];

let cart = [];
let activeCategoryName = categoryData[0].name;
let slideIndex = 0;
let promoDiscountRate = 0;

function matchesQuery(item, queryStr) {
  const words = String(queryStr || "")
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return true;

  const haystack = `${item.brand || ""} ${item.model || ""} ${item.category || ""}`.toLowerCase();
  return words.some((word) => haystack.includes(word));
}

function getCartTotal() {
  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  return Math.max(0, subtotal * (1 - promoDiscountRate));
}

function renderSidebarCart() {
  const previewEl = document.getElementById("sidebarCartPreview");
  const totalEl = document.getElementById("sidebarCartTotal");
  if (!previewEl || !totalEl) return;

  if (cart.length === 0) {
    previewEl.innerHTML = `<div style="color:#64748b;">No items yet</div>`;
  } else {
    previewEl.innerHTML = cart
      .map(
        (item) => `
          <div class="sidebar-cart-row">
            <span>${item.brand} ${item.model}</span>
            <strong>GH₵ ${Number(item.price || 0).toFixed(0)}</strong>
          </div>
        `
      )
      .join("");
  }

  totalEl.textContent = getCartTotal().toFixed(2);
}

function renderModalCart() {
  const listEl = document.getElementById("modalCartItems");
  const totalEl = document.getElementById("modalCartTotal");
  if (!listEl || !totalEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="text-align:center; color:#64748b; padding:24px 0;">Your cart is empty. Add items to get started!</p>`;
    totalEl.textContent = "GH₵ 0.00";
    return;
  }

  listEl.innerHTML = cart
    .map((item, idx) => {
      const price = Number(item.price) || 0;
      return `
        <div class="modal-cart-row">
          <img src="${item.imageUrl || ""}" alt="${item.model || ""}" onerror="this.style.display='none'" />
          <div style="flex:1;">
            <strong>${item.brand || ""} ${item.model || ""}</strong>
            <div style="color:#0d9488; font-weight:700;">GH₵ ${price.toFixed(2)}</div>
          </div>
          <button type="button" onclick="removeFromModalCart(${idx})" style="background:#fee2e2; color:#b91c1c; border:none; padding:6px 10px; border-radius:6px; cursor:pointer; font-weight:600;">
            Remove
          </button>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = `GH₵ ${getCartTotal().toFixed(2)}`;
}

function updateCartUI() {
  const badgeEl = document.getElementById("bottomCartBadge");
  const summaryEl = document.getElementById("headerCartSummary");
  const total = getCartTotal();

  if (badgeEl) badgeEl.textContent = String(cart.length);
  if (summaryEl) {
    summaryEl.textContent = `${cart.length} ${cart.length === 1 ? "item" : "items"} - GH₵ ${total.toFixed(2)}`;
  }

  renderSidebarCart();
  renderModalCart();
}

function addToCartById(id) {
  const found = inventory.find((item) => String(item.id) === String(id));
  if (!found) return;
  cart.push({ ...found });
  updateCartUI();
}

function removeFromModalCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function clearAllCart() {
  cart = [];
  promoDiscountRate = 0;
  const statusEl = document.getElementById("promoStatusMessage");
  if (statusEl) statusEl.textContent = "";
  updateCartUI();
}

function openCartModal() {
  const modal = document.getElementById("cartDrawerModal");
  if (!modal) return;
  renderModalCart();
  modal.classList.add("is-open");
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
}

function closeCartModal() {
  const modal = document.getElementById("cartDrawerModal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}

function applyPromoCode(rawCode) {
  const statusEl = document.getElementById("promoStatusMessage");
  const code = String(rawCode || "").trim().toUpperCase();
  if (code === "SKY10") {
    promoDiscountRate = 0.1;
    if (statusEl) statusEl.textContent = "10% SKY10 discount applied!";
  } else {
    promoDiscountRate = 0;
    if (statusEl) statusEl.textContent = "Invalid promo code.";
  }
  updateCartUI();
}

function openWhatsAppUrl(url) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function checkoutOnWhatsApp() {
  if (!Array.isArray(cart) || cart.length === 0) {
    const statusEl = document.getElementById("promoStatusMessage");
    if (statusEl) {
      statusEl.textContent = "Add at least one item to your cart before checking out on WhatsApp.";
    }
    openCartModal();
    return;
  }

  const lines = cart.map(
    (item) => `- ${item.brand || ""} ${item.model || ""} (GH₵ ${Number(item.price || 0).toFixed(2)})`.trim()
  );
  const message =
    `Hello SKY GODS Enterprise, I would like to checkout:\n` +
    `${lines.join("\n")}\n` +
    `Total: GH₵ ${getCartTotal().toFixed(2)}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  openWhatsAppUrl(url);
}

function openWhatsAppChat() {
  const message = "Hello SKY GODS Enterprise, I need help with an order.";
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  openWhatsAppUrl(url);
}

let slideshowTimer = null;

function renderSlideshow() {
  const box = document.getElementById("newArrivalsSlideshow");
  if (!box) return;

  let slides = inventory.filter((item) => item.inSlideshow);
  if (slides.length < 2) {
    slides = inventory.slice(0, 6);
  }
  if (slides.length === 0) {
    box.innerHTML = "";
    return;
  }

  slideIndex = ((slideIndex % slides.length) + slides.length) % slides.length;
  const current = slides[slideIndex];

  box.innerHTML = `
    <img src="${current.imageUrl}" alt="${current.model}" onerror="this.style.display='none'" />
    <div><strong>${current.brand} ${current.model}</strong></div>
    <div class="product-price">GH₵ ${Number(current.price).toFixed(0)}</div>
    <button type="button" class="add-cart-btn" onclick="addToCartById('${current.id}')">Add to Cart</button>
    <div class="slide-controls">
      <button type="button" id="prevSlideBtn">&lt;</button>
      <button type="button" id="nextSlideBtn">&gt;</button>
    </div>
  `;

  document.getElementById("prevSlideBtn")?.addEventListener("click", () => {
    slideIndex -= 1;
    renderSlideshow();
  });

  document.getElementById("nextSlideBtn")?.addEventListener("click", () => {
    slideIndex += 1;
    renderSlideshow();
  });

  if (!slideshowTimer && slides.length > 1) {
    slideshowTimer = setInterval(() => {
      if (!document.hidden) {
        slideIndex += 1;
        renderSlideshow();
      }
    }, 3500);
  }
}

function renderMainProducts(searchText = "") {
  const grid = document.getElementById("mainProductsGrid");
  if (!grid) return;

  const filtered = inventory.filter(
    (item) => item.isNewArrival && matchesQuery(item, searchText)
  );

  grid.innerHTML = filtered
    .map(
      (item) => `
        <article class="product-card">
          <img src="${item.imageUrl}" alt="${item.model}" onerror="this.style.display='none'" />
          <div><strong>${item.brand} ${item.model}</strong></div>
          <div class="product-price">GH₵ ${Number(item.price).toFixed(0)}</div>
          <button type="button" class="add-cart-btn" onclick="addToCartById('${item.id}')">Add to Cart</button>
        </article>
      `
    )
    .join("");
}

function showFilteredCategoryProducts(label, queryStr) {
  const groupsEl = document.getElementById("subCategoryGroups");
  const wrapperEl = document.getElementById("categoryProductsWrapper");
  const titleEl = document.getElementById("categoryProductsTitle");
  const gridEl = document.getElementById("categoryProductsGrid");
  const bannerEl = document.getElementById("seeAllBanner");

  if (!groupsEl || !wrapperEl || !titleEl || !gridEl) return;

  const matches = inventory.filter((item) => matchesQuery(item, queryStr));
  groupsEl.style.display = "none";
  wrapperEl.style.display = "block";
  if (bannerEl) bannerEl.style.display = "flex";
  titleEl.textContent = label;

  if (matches.length === 0) {
    gridEl.innerHTML = `<p style="color:#64748b;">No matching products found for "${label}".</p>`;
    return;
  }

  gridEl.innerHTML = matches
    .map(
      (item) => `
        <article class="product-card">
          <img src="${item.imageUrl}" alt="${item.model}" onerror="this.style.display='none'" />
          <div><strong>${item.brand} ${item.model}</strong></div>
          <div class="product-price">GH₵ ${Number(item.price).toFixed(0)}</div>
          <button type="button" class="add-cart-btn" onclick="addToCartById('${item.id}')">Add to Cart</button>
        </article>
      `
    )
    .join("");
}

function resetSubCategoryView() {
  const groupsEl = document.getElementById("subCategoryGroups");
  const wrapperEl = document.getElementById("categoryProductsWrapper");
  const bannerEl = document.getElementById("seeAllBanner");

  if (groupsEl) groupsEl.style.display = "block";
  if (wrapperEl) wrapperEl.style.display = "none";
  if (bannerEl) bannerEl.style.display = "none";
}

function renderCategoryExplorer() {
  const sidebarEl = document.getElementById("categorySidebar");
  const groupsEl = document.getElementById("subCategoryGroups");
  if (!sidebarEl || !groupsEl) return;

  sidebarEl.innerHTML = categoryData
    .map(
      (cat) => `
        <button
          type="button"
          class="category-btn ${cat.name === activeCategoryName ? "active" : ""}"
          data-cat="${cat.name}"
        >
          ${cat.name}
        </button>
      `
    )
    .join("");

  sidebarEl.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategoryName = btn.getAttribute("data-cat");
      resetSubCategoryView();
      renderCategoryExplorer();
    });
  });

  const currentCat =
    categoryData.find((cat) => cat.name === activeCategoryName) || categoryData[0];

  resetSubCategoryView();
  groupsEl.innerHTML = currentCat.groups
    .map(
      (group) => `
        <div class="sub-group-title">${group.title}</div>
        <div class="sub-items-grid">
          ${group.items
            .map(
              (sub) => `
                <button
                  type="button"
                  class="sub-tile"
                  data-label="${sub.label}"
                  data-query="${sub.query}"
                >
                  <div>&#128722;</div>
                  <div><small>${sub.label}</small></div>
                </button>
              `
            )
            .join("")}
        </div>
      `
    )
    .join("");

  groupsEl.querySelectorAll(".sub-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const label = tile.getAttribute("data-label");
      const query = tile.getAttribute("data-query");
      showFilteredCategoryProducts(label, query);
    });
  });
}

function applyMobileTabVisibility(tabName) {
  const isCompact = window.innerWidth <= 900;
  const panels = {
    home: document.getElementById("homeSection"),
    categories: document.getElementById("categoriesSection"),
    account: document.getElementById("accountSection")
  };

  if (!isCompact) {
    document.body.classList.remove("mobile-tab-mode");
    Object.values(panels).forEach((el) => el?.classList.remove("mobile-active-panel"));
    return;
  }

  if (tabName === "home" || tabName === "categories" || tabName === "account") {
    document.body.classList.add("mobile-tab-mode");
    Object.entries(panels).forEach(([key, el]) => {
      if (!el) return;
      el.classList.toggle("mobile-active-panel", key === tabName);
    });
  }
}

function switchBottomTab(tabName, clickedEl) {
  document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
    btn.classList.remove("active");
  });

  const targetBtn =
    clickedEl || document.querySelector(`.bottom-nav .nav-item[data-tab="${tabName}"]`);
  if (targetBtn) {
    targetBtn.classList.add("active");
  }

  if (tabName === "cart") {
    openCartModal();
    return;
  }

  closeCartModal();
  applyMobileTabVisibility(tabName);

  if (tabName === "home") {
    const homeEl = document.getElementById("homeSection");
    if (homeEl) {
      homeEl.scrollTop = 0;
      homeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  } else if (tabName === "categories") {
    const catEl = document.getElementById("categoriesSection");
    if (catEl) {
      catEl.scrollTop = 0;
      catEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  } else if (tabName === "account") {
    const accEl = document.getElementById("accountSection");
    if (accEl) {
      accEl.scrollTop = 0;
      accEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  closeCartModal();
  renderSlideshow();
  renderMainProducts();
  renderCategoryExplorer();
  updateCartUI();
  applyMobileTabVisibility("home");

  window.addEventListener("resize", () => {
    const activeTab =
      document.querySelector(".bottom-nav .nav-item.active")?.getAttribute("data-tab") || "home";
    applyMobileTabVisibility(activeTab);
  });

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    renderMainProducts(e.target.value);
  });

  document.getElementById("backToCategoriesBtn")?.addEventListener("click", () => {
    resetSubCategoryView();
  });

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
  });

  document.getElementById("clearCartBtn")?.addEventListener("click", clearAllCart);
  document.getElementById("modalClearCartBtn")?.addEventListener("click", clearAllCart);

  document.getElementById("modalCheckoutBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    checkoutOnWhatsApp();
  });

  document.getElementById("sidebarCheckoutBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    checkoutOnWhatsApp();
  });

  document.getElementById("sidebarChatBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsAppChat();
  });

  document.getElementById("modalApplyPromoBtn")?.addEventListener("click", () => {
    applyPromoCode(document.getElementById("modalPromoInput")?.value);
  });

  document.getElementById("sidebarApplyPromoBtn")?.addEventListener("click", () => {
    applyPromoCode(document.getElementById("sidebarPromoInput")?.value);
  });

  document.addEventListener("click", (e) => {
    const modal = document.getElementById("cartDrawerModal");
    if (!modal) return;

    if (e.target.closest("#openCartFromHeaderBtn")) {
      openCartModal();
    } else if (e.target.closest("#closeCartModalBtn") || e.target === modal) {
      closeCartModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCartModal();
    }
  });
});
(() => {
  const ADMIN_PASSCODE = "sky2026";
  const STORAGE_KEY = "sky_flyers_v2";

  // Replace with your real files inside ./flyers/
  const FLYER_LIST = [
    {
      id: "base_1",
      title: "Featured Flyer 1",
      category: "Promo",
      note: "Full-screen flyer with sound support.",
      src: "./flyers/flyer1.mp4"
    },
    {
      id: "base_2",
      title: "Featured Flyer 2",
      category: "Special Offer",
      note: "Full-screen image flyer.",
      src: "./flyers/flyer2.mp4"
    },
    {
      id: "base_3",
      title: "Featured Flyer 3",
      category: "Special Offer",
      note: "Full-screen image flyer.",
      src: "./flyers/flyer3.mp4"
    },{
      id: "base_4",
      title: "Featured Flyer 4",
      category: "Special Offer",
      note: "Full-screen image flyer.",
      src: "./flyers/flyer4.mp4"
    }
  ];

  let currentPos = 0;
  let adminUnlocked = false;
  let overlayEl = null;

  function getSavedFlyers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function setSavedFlyers(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function getAllFlyers() {
    return [...getSavedFlyers(), ...FLYER_LIST];
  }

  function isVideo(src) {
    return typeof src === "string" && /\.(mp4|webm|ogg|mov)($|\?)/i.test(src);
  }

  function injectStyles() {
    if (document.getElementById("skyFlyerBoxStyle")) return;
    const style = document.createElement("style");
    style.id = "skyFlyerBoxStyle";
    style.textContent = `
      #skyFlyerBox {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        z-index: 2147483647;
        background: #060911;
        color: #f8fafc;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 12px;
        padding: 16px;
        box-sizing: border-box;
        font-family: system-ui, -apple-system, sans-serif;
      }
      .sfb-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .sfb-meta {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .sfb-tag {
        background: #2563eb;
        color: #fff;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 700;
      }
      .sfb-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .sfb-btn {
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 8px;
        padding: 8px 12px;
        cursor: pointer;
        font-size: 0.85rem;
      }
      .sfb-btn-primary {
        background: #1d4ed8;
        border-color: #1d4ed8;
        font-weight: 600;
      }
      .sfb-btn-danger {
        background: #dc2626;
        border-color: #dc2626;
        font-weight: 700;
      }
      .sfb-admin {
        background: #111827;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 10px;
        display: none;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      .sfb-admin.open {
        display: flex;
      }
      .sfb-admin input {
        background: #090d16;
        color: #fff;
        border: 1px solid #475569;
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 0.85rem;
      }
      .sfb-stage {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      .sfb-stage img,
      .sfb-stage video {
        max-width: 95vw;
        max-height: 70vh;
        border-radius: 12px;
        object-fit: contain;
        background: #000;
      }
      .sfb-note {
        margin: 0;
        text-align: center;
        color: #cbd5e1;
        max-width: 720px;
      }
    `;
    document.head.appendChild(style);
  }

  function renderAdminBox(box) {
    const adminRow = box.querySelector(".sfb-admin");
    const adminBtn = box.querySelector(".sfb-admin-toggle");
    if (!adminRow) return;

    adminBtn.textContent = adminUnlocked ? "Admin (Unlocked)" : "Admin";

    if (!adminUnlocked) {
      adminRow.innerHTML = `
        <input type="password" class="sfb-code-input" placeholder="Enter admin code" autocomplete="off" />
        <button type="button" class="sfb-btn sfb-btn-primary sfb-unlock-btn">Unlock</button>
      `;
      const input = adminRow.querySelector(".sfb-code-input");
      const unlock = () => {
        if ((input.value || "").trim() === ADMIN_PASSCODE) {
          adminUnlocked = true;
          renderAdminBox(box);
        } else {
          alert("Wrong code");
        }
      };
      adminRow.querySelector(".sfb-unlock-btn").onclick = unlock;
      input.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          unlock();
        }
      };
      input.focus();
    } else {
      adminRow.innerHTML = `
        <input type="text" class="sfb-in-title" placeholder="Flyer title" />
        <input type="text" class="sfb-in-cat" placeholder="Category (e.g. Promo)" />
        <input type="text" class="sfb-in-file" placeholder="./flyers/name.mp4 or .jpg" />
        <input type="text" class="sfb-in-note" placeholder="Short description" />
        <button type="button" class="sfb-btn sfb-btn-primary sfb-add-btn">Post Flyer</button>
        <button type="button" class="sfb-btn sfb-btn-danger sfb-del-btn">Delete Current</button>
        <button type="button" class="sfb-btn sfb-lock-btn">Lock</button>
      `;

      adminRow.querySelector(".sfb-add-btn").onclick = () => {
        const title = adminRow.querySelector(".sfb-in-title").value.trim();
        const category = adminRow.querySelector(".sfb-in-cat").value.trim() || "Promo";
        const rawFile = adminRow.querySelector(".sfb-in-file").value.trim();
        const note = adminRow.querySelector(".sfb-in-note").value.trim();
        if (!title || !rawFile) {
          alert("Enter both a title and a file path.");
          return;
        }
        const src =
          rawFile.startsWith("./") || rawFile.startsWith("/") || rawFile.startsWith("http")
            ? rawFile
            : `./flyers/${rawFile}`;

        const updated = getSavedFlyers();
        updated.unshift({
          id: "custom_" + Date.now(),
          title,
          category,
          note,
          src
        });
        setSavedFlyers(updated);
        currentPos = 0;
        renderSlide(box);
      };

      adminRow.querySelector(".sfb-del-btn").onclick = () => {
        const all = getAllFlyers();
        const active = all[currentPos];
        if (!active || String(active.id).startsWith("base_")) {
          alert("Default flyers cannot be deleted here.");
          return;
        }
        const remaining = getSavedFlyers().filter((item) => item.id !== active.id);
        setSavedFlyers(remaining);
        currentPos = 0;
        renderSlide(box);
      };

      adminRow.querySelector(".sfb-lock-btn").onclick = () => {
        adminUnlocked = false;
        adminRow.classList.remove("open");
        renderAdminBox(box);
      };
    }
  }

  function renderSlide(box) {
    const all = getAllFlyers();
    const stage = box.querySelector(".sfb-stage");
    const titleEl = box.querySelector(".sfb-title");
    const tagEl = box.querySelector(".sfb-tag");
    stage.innerHTML = "";

    if (!all.length) {
      tagEl.textContent = "Flyers";
      titleEl.textContent = "No flyers available";
      return;
    }

    currentPos = ((currentPos % all.length) + all.length) % all.length;
    const item = all[currentPos];

    tagEl.textContent = item.category || "Flyer";
    titleEl.textContent = `${item.title || "Flyer"} (${currentPos + 1}/${all.length})`;

    if (isVideo(item.src)) {
      const vid = document.createElement("video");
      vid.src = item.src;
      vid.controls = true;
      vid.playsInline = true;
      vid.muted = false;
      stage.appendChild(vid);
      vid.play().catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    } else if (item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Flyer";
      stage.appendChild(img);
    }

    if (item.note) {
      const p = document.createElement("p");
      p.className = "sfb-note";
      p.textContent = item.note;
      stage.appendChild(p);
    }
  }

  function closeSkyFlyerBox() {
    if (!overlayEl) return;
    const vid = overlayEl.querySelector("video");
    if (vid) vid.pause();
    overlayEl.remove();
    overlayEl = null;
  }

  function openSkyFlyerBox() {
    closeSkyFlyerBox();
    injectStyles();

    const box = document.createElement("div");
    box.id = "skyFlyerBox";
    box.innerHTML = `
      <div class="sfb-bar">
        <div class="sfb-meta">
          <span class="sfb-tag">Flyer</span>
          <strong class="sfb-title">Flyer</strong>
        </div>
        <div class="sfb-actions">
          <button type="button" class="sfb-btn sfb-sound-btn">Unmute / Play</button>
          <button type="button" class="sfb-btn sfb-prev-btn">Prev</button>
          <button type="button" class="sfb-btn sfb-next-btn">Next</button>
          <button type="button" class="sfb-btn sfb-admin-toggle">Admin</button>
          <button type="button" class="sfb-btn sfb-btn-danger sfb-close-btn">&times;</button>
        </div>
      </div>
      <div class="sfb-admin"></div>
      <div class="sfb-stage"></div>
    `;

    box.querySelector(".sfb-prev-btn").onclick = () => {
      currentPos -= 1;
      renderSlide(box);
    };

    box.querySelector(".sfb-next-btn").onclick = () => {
      currentPos += 1;
      renderSlide(box);
    };

    box.querySelector(".sfb-sound-btn").onclick = () => {
      const vid = box.querySelector("video");
      if (vid) {
        vid.muted = false;
        vid.play().catch(() => {});
      }
    };

    box.querySelector(".sfb-admin-toggle").onclick = () => {
      const adminRow = box.querySelector(".sfb-admin");
      adminRow.classList.toggle("open");
      if (adminRow.classList.contains("open")) {
        renderAdminBox(box);
      }
    };

    box.querySelector(".sfb-close-btn").onclick = closeSkyFlyerBox;

    document.body.appendChild(box);
    overlayEl = box;
    renderSlide(box);
  }

  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("#openFlyerFullscreenBtn, .open-flyer-fullscreen-btn");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      openSkyFlyerBox();
    },
    true
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlayEl) {
      closeSkyFlyerBox();
    }
  });
})();
// --- Virtual Try-On Integration ---
const TRYON_WORKER_URL = "https://sky-tryon-api.kornyonathaniel769.workers.dev";

async function applyVirtualTryOn({ modelImageUrl, garmentPath, category = "auto", resultImgEl, statusEl }) {
  const garmentImageUrl = new URL(garmentPath, window.location.href).href;

  if (statusEl) statusEl.textContent = "Generating try-on look...";

  try {
    const response = await fetch(TRYON_WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modelImage: modelImageUrl,
        garmentImage: garmentImageUrl,
        category
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || data.detail || data.message || "Try-on request failed");
    }

    const generatedImageUrl = data.images?.[0]?.url;
    if (!generatedImageUrl) {
      throw new Error("No image returned from try-on service");
    }

    if (resultImgEl) {
      resultImgEl.src = generatedImageUrl;
    }
    if (statusEl) statusEl.textContent = "";

    return generatedImageUrl;
  } catch (err) {
    if (statusEl) statusEl.textContent = `Try-on error: ${err.message}`;
    throw err;
  }
}
function fileToDataUrl(file, maxWidth = 1024) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.9));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("tryon-modal");
  const openModalBtn = document.getElementById("open-tryon-modal");
  const closeModalBtn = document.getElementById("close-tryon-modal");
  const tryOnBtn = document.getElementById("tryon-btn");
  const fileInput = document.getElementById("model-photo-file");
  const resultImgEl = document.getElementById("tryon-result-img");
  const statusEl = document.getElementById("tryon-status");

  // Open popup when clicking the bottom-bar Try-On button
  if (openModalBtn && modal) {
    openModalBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  }

  // Close popup on X click or dark backdrop click
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  }

  if (!tryOnBtn) return;

  tryOnBtn.addEventListener("click", async () => {
    const file = fileInput?.files?.[0];
    if (!file) {
      if (statusEl) statusEl.textContent = "Please choose a photo from your device first.";
      return;
    }

    tryOnBtn.disabled = true;
    if (statusEl) statusEl.textContent = "Preparing your photo...";

    try {
      const modelImageDataUrl = await fileToDataUrl(file);
      await applyVirtualTryOn({
        modelImageUrl: modelImageDataUrl,
        garmentPath: "images/Men long sleeves Hoodies 21.jpg", // Replace with an actual clothing image in your images/ folder
        category: "auto",
        resultImgEl,
        statusEl
      });
      if (resultImgEl) resultImgEl.style.display = "block";
    } finally {
      tryOnBtn.disabled = false;
    }
  });
});
