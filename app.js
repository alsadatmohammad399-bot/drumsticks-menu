// Drumsticks Interactive Menu Application
(function () {
  "use strict";

  const DATA = window.DRUMSTICKS_DATA;

  const I18N = {
    ar: {
      brandSub: "منيو المطعم الرسمي",
      branchCairoShort: "القاهرة - الشروق",
      branchSuezShort: "السويس - السلام 1",
      heroBadge: "مفتوح الآن • توصيل واستلام من الفرع",
      heroTitle: 'طعم القرمشة الأصلي مع <span>درامستيكس</span>',
      heroDesc:
        "استكشف المنيو الكامل: سماش برجر طازج، ناشفيل فرايد تشيكن حار، بيتزا بالجبنة السايحة، كريب محشو، لودد فرايز ووافل مبتكر.",
      browseMenu: "تصفح المنيو",
      statItems: "صنف متنوع",
      statCats: "قسم مميز",
      statBranches: "فرع (القاهرة والسويس)",
      cairoLabel: "فرع القاهرة",
      cairoAddr: "مدينة الشروق - فاليو مول",
      suezLabel: "فرع السويس",
      suezAddr: "السلام 1 - ش عمر بن الخطاب",
      hotlineLabel: "الخط الساخن للطلبات",
      searchPlaceholder: "ابحث عن سماش برجر، ناشفيل، بيتزا، كريب...",
      filterPopular: "الأكثر طلباً",
      filterSpicy: "سبايسي",
      addToCart: "إضافة إلى السلة",
      quickAdd: "أضف للسلة",
      customize: "تخصيص الصنف",
      itemsLabel: "صنف",
      extrasTitle: "الإضافات الجانبية (Extra & Adds)",
      extrasSub: "يمكنك إضافتها مباشرة من نافذة تخصيص أي ساندوتش أو بيتزا",
      extraSandwichTab: "إضافات الساندوتشات",
      extraPizzaTab: "إضافات البيتزا",
      footerDesc:
        "نقدم أشهى السماش برجر والفرايد تشيكن والناشفيل والبيتزا والكريب بأعلى جودة وأطازج المكونات يومياً.",
      footerBranches: "الفروع",
      footerContact: "الطلب والتواصل",
      whatsappReady: "إرسال الطلب مباشرة عبر واتساب من سلة المشتريات",
      allRights: "جميع الحقوق محفوظة",
      chooseSize: "اختر الحجم / النوع",
      chooseExtras: "إضافات اختيارية",
      required: "مطلوب",
      optional: "اختياري",
      notesLabel: "ملاحظات خاصة",
      notesPlaceholder: "مثال: بدون بصل، صوص زيادة على الجنب...",
      cartTitle: "سلة الطلبات",
      selectedBranch: "الفرع المختار",
      itemsCountLabel: "عدد الأصناف",
      subtotalLabel: "الإجمالي التقديري",
      orderWhatsApp: "إرسال الطلب عبر واتساب",
      clearCart: "إفراغ السلة",
      viewCart: "عرض السلة",
      emptyCartTitle: "سلتك فارغة حالياً",
      emptyCartDesc: "ابدأ بإضافة أصنافك المفضلة من منيو درامستيكس!",
      noResultsTitle: "لا توجد نتائج مطابقة",
      noResultsDesc: "جرب البحث بكلمة أخرى أو إزالة الفلاتر الحالية.",
      resetFilters: "إعادة ضبط البحث",
      addedToast: "تمت الإضافة إلى السلة ✓",
      clearedToast: "تم إفراغ السلة",
      currency: "ج.م",
      delivery: "توصيل",
      pickup: "استلام من الفرع",
      customerName: "الاسم (اختياري)",
      customerNamePh: "اسمك الكريم",
      customerPhone: "رقم الموبايل",
      customerPhonePh: "01xxxxxxxxx",
      customerAddress: "عنوان التوصيل",
      customerAddressPh: "الشارع، العمارة، الشقة...",
      orderType: "طريقة الاستلام",
      bestSellersTitle: "الأكثر مبيعاً",
      bestSellersSub: "BEST SELLERS"
    },
    en: {
      brandSub: "Official Digital Menu",
      branchCairoShort: "Cairo - Shorouk",
      branchSuezShort: "Suez - El Salam 1",
      heroBadge: "Open Now • Delivery & Pickup",
      heroTitle: 'Bold Crunch & Melt at <span>Drumsticks</span>',
      heroDesc:
        "Explore our full menu: freshly smashed burgers, Nashville hot fried chicken, cheese lava pizzas, stuffed crepes, loaded fries & savory waffles.",
      browseMenu: "Browse Menu",
      statItems: "Menu Items",
      statCats: "Categories",
      statBranches: "Branches (Cairo & Suez)",
      cairoLabel: "Cairo Branch",
      cairoAddr: "El Shorouk City - Value Mall",
      suezLabel: "Suez Branch",
      suezAddr: "El Salam 1 - Omar Ibn El Khattab St.",
      hotlineLabel: "Order Hotline",
      searchPlaceholder: "Search smash burger, nashville, pizza, crepe...",
      filterPopular: "Popular",
      filterSpicy: "Spicy",
      addToCart: "Add to Cart",
      quickAdd: "Add",
      customize: "Customize",
      itemsLabel: "items",
      extrasTitle: "Extra Add-ons",
      extrasSub: "Add directly from any sandwich or pizza customization window",
      extraSandwichTab: "Sandwich Extras",
      extraPizzaTab: "Pizza Adds",
      footerDesc:
        "Serving bold smash burgers, crispy Nashville chicken, artisan pizzas, and loaded crepes fresh every day.",
      footerBranches: "Branches",
      footerContact: "Order & Contact",
      whatsappReady: "Send your order straight to WhatsApp from the cart",
      allRights: "All rights reserved",
      chooseSize: "Choose Size / Option",
      chooseExtras: "Optional Extras",
      required: "Required",
      optional: "Optional",
      notesLabel: "Special Notes",
      notesPlaceholder: "e.g. No onions, extra sauce on the side...",
      cartTitle: "Your Order",
      selectedBranch: "Selected Branch",
      itemsCountLabel: "Total Items",
      subtotalLabel: "Estimated Total",
      orderWhatsApp: "Order via WhatsApp",
      clearCart: "Clear Cart",
      viewCart: "View Cart",
      emptyCartTitle: "Your cart is empty",
      emptyCartDesc: "Start adding your favorites from Drumsticks!",
      noResultsTitle: "No matching items",
      noResultsDesc: "Try a different keyword or clear active filters.",
      resetFilters: "Reset Filters",
      addedToast: "Added to cart ✓",
      clearedToast: "Cart cleared",
      currency: "EGP",
      delivery: "Delivery",
      pickup: "Pickup",
      customerName: "Name (optional)",
      customerNamePh: "Your name",
      customerPhone: "Phone number",
      customerPhonePh: "01xxxxxxxxx",
      customerAddress: "Delivery address",
      customerAddressPh: "Street, building, apt...",
      orderType: "Order Type",
      bestSellersTitle: "Best Sellers",
      bestSellersSub: "MOST ORDERED"
    }
  };

  // Beverage inline SVG illustrations (no broken external assets)
  const BEVERAGE_SVGS = {
    "beverage-water": `<svg viewBox="0 0 64 64" fill="none">
      <rect x="23" y="7" width="18" height="7" rx="2.5" fill="#bae6fd"/>
      <path d="M21 18c0-2.5 2-4 4.5-4h13c2.5 0 4.5 1.5 4.5 4v32c0 4.4-3.6 8-8 8h-6c-4.4 0-8-3.6-8-8V18z" fill="url(#wgrad)" stroke="#7dd3fc" stroke-width="2"/>
      <path d="M21 34c4 3 8-3 12 0s6 3 10 0v16c0 4.4-3.6 8-8 8h-6c-4.4 0-8-3.6-8-8V34z" fill="rgba(56,189,248,0.45)"/>
      <defs><linearGradient id="wgrad" x1="21" y1="14" x2="43" y2="58" gradientUnits="userSpaceOnUse"><stop stop-color="#0ea5e9" stop-opacity="0.35"/><stop offset="1" stop-color="#0369a1" stop-opacity="0.7"/></linearGradient></defs>
    </svg>`,
    "beverage-cola": `<svg viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="44" rx="6" fill="url(#cgrad)" stroke="#fb923c" stroke-width="2"/>
      <ellipse cx="32" cy="10" rx="14" ry="3.5" fill="#e2e8f0"/>
      <path d="M18 26h28v13H18z" fill="#ff6b00" opacity="0.9"/>
      <text x="32" y="36" text-anchor="middle" fill="#fff" font-size="11" font-weight="900" font-family="Space Grotesk, sans-serif">V</text>
      <defs><linearGradient id="cgrad" x1="18" y1="10" x2="46" y2="54" gradientUnits="userSpaceOnUse"><stop stop-color="#1c1917"/><stop offset="1" stop-color="#431407"/></linearGradient></defs>
    </svg>`,
    "beverage-soda": `<svg viewBox="0 0 64 64" fill="none">
      <path d="M36 6l-6 14" stroke="#ffb347" stroke-width="3" stroke-linecap="round"/>
      <path d="M17 18h30l-4 34a4 4 0 0 1-4 3.5H25a4 4 0 0 1-4-3.5L17 18z" fill="url(#sgrad)" stroke="#fdba74" stroke-width="2"/>
      <circle cx="27" cy="30" r="3.5" fill="#fff" opacity="0.55"/>
      <circle cx="36" cy="38" r="2.5" fill="#fff" opacity="0.55"/>
      <circle cx="30" cy="45" r="2" fill="#fff" opacity="0.45"/>
      <defs><linearGradient id="sgrad" x1="17" y1="18" x2="47" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#ff7a18"/><stop offset="1" stop-color="#be123c"/></linearGradient></defs>
    </svg>`,
    "beverage-shake": `<svg viewBox="0 0 64 64" fill="none">
      <path d="M40 5l-5 15" stroke="#ff6b00" stroke-width="3" stroke-linecap="round"/>
      <path d="M18 22c0-5 5-9 14-9s14 4 14 9" fill="#fef3c7" stroke="#fde68a" stroke-width="2"/>
      <path d="M19 22h26l-4 31a4 4 0 0 1-4 3.5H27a4 4 0 0 1-4-3.5L19 22z" fill="url(#mgrad)" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="32" cy="14" r="3" fill="#ef4444"/>
      <defs><linearGradient id="mgrad" x1="19" y1="22" x2="45" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#b45309"/><stop offset="1" stop-color="#451a03"/></linearGradient></defs>
    </svg>`
  };

  // Resolve image source — supports both file-based project (`assets/*.jpg`)
  // and self-contained embedded `window.DRUMSTICKS_IMAGES` data URIs.
  function resolveImgSrc(imageKey) {
    if (window.DRUMSTICKS_IMAGES && window.DRUMSTICKS_IMAGES[imageKey]) {
      return window.DRUMSTICKS_IMAGES[imageKey];
    }
    return `assets/${imageKey}.jpg`;
  }

  function renderMediaHTML(imageKey, altText) {
    if (imageKey && imageKey.startsWith("beverage-")) {
      return `<div class="bev-art ${imageKey}">${BEVERAGE_SVGS[imageKey] || ""}</div>`;
    }
    return `<img src="${resolveImgSrc(imageKey)}" alt="${escapeHtml(altText)}" loading="lazy" />`;
  }

  // Application State
  const state = {
    lang: localStorage.getItem("ds_lang") || "ar",
    branch: localStorage.getItem("ds_branch") || "cairo",
    activeCategory: "all",
    search: "",
    filterPopular: false,
    filterSpicy: false,
    extraTab: "sandwich",
    selectedVariantByItem: {},
    cart: JSON.parse(localStorage.getItem("ds_cart") || "[]"),
    orderType: "delivery",
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    modal: {
      item: null,
      variantIdx: 0,
      selectedAddons: new Set(),
      qty: 1,
      note: ""
    }
  };

  // Initialize default variant index for every item
  DATA.items.forEach((item) => {
    state.selectedVariantByItem[item.id] = 0;
  });

  // Helpers
  const t = (key) => I18N[state.lang][key] || key;
  const itemName = (item) => (state.lang === "ar" ? item.nameAr : item.nameEn);
  const itemAlt = (item) => (state.lang === "ar" ? item.nameEn : item.nameAr);
  const itemDesc = (item) => (state.lang === "ar" ? item.descAr : item.descEn);
  const catName = (cat) => (state.lang === "ar" ? cat.nameAr : cat.nameEn);
  const variantLabel = (v) => (state.lang === "ar" ? v.labelAr : v.labelEn);
  const fmtPrice = (num) => `${num} ${t("currency")}`;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function saveCart() {
    localStorage.setItem("ds_cart", JSON.stringify(state.cart));
  }

  // DOM References
  const $ = (id) => document.getElementById(id);

  // ================= LANGUAGE & BRANCH =================
  function applyLanguage() {
    const isAr = state.lang === "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    $("langToggle").textContent = isAr ? "EN" : "عربي";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });

    $("heroTitle").innerHTML = t("heroTitle");
    $("searchInput").placeholder = t("searchPlaceholder");
    $("modalNote").placeholder = t("notesPlaceholder");

    // Update hero hero image in case embedded data URI is present
    const heroImg = document.querySelector(".hero-bg");
    if (heroImg) heroImg.src = resolveImgSrc("burger");

    updateBranchUI();
    renderCategoryTabs();
    renderMenu();
    renderExtrasRef();
    renderCart();
  }

  function updateBranchUI() {
    document.querySelectorAll(".branch-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.branch === state.branch);
    });
    const branchObj = DATA.brand.branches.find((b) => b.id === state.branch) || DATA.brand.branches[0];
    $("cartBranchLabel").textContent = state.lang === "ar" ? branchObj.nameAr : branchObj.nameEn;
  }

  // ================= CATEGORY TABS =================
  function getCategoryCount(catId) {
    if (catId === "all") return DATA.items.length;
    return DATA.items.filter((i) => i.category === catId).length;
  }

  function renderCategoryTabs() {
    const nav = $("categoryTabs");
    nav.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.activeCategory === cat.id ? "active" : "";
        return `
          <button type="button" class="cat-tab ${active}" data-cat="${cat.id}">
            <span>${escapeHtml(catName(cat))}</span>
            <span class="cat-count">${getCategoryCount(cat.id)}</span>
          </button>
        `;
      })
      .join("");

    nav.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.cat;
        renderCategoryTabs();
        renderMenu();
        // Smooth scroll to menu container if scrolled above
        const target = $("menuContainer");
        if (target && window.scrollY > target.offsetTop - 160) {
          window.scrollTo({ top: target.offsetTop - 170, behavior: "smooth" });
        }
      });
    });
  }

  // ================= MENU FILTER & RENDER =================
  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return DATA.items.filter((item) => {
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) return false;
      if (state.filterPopular && !item.popular) return false;
      if (state.filterSpicy && !item.spicy) return false;
      if (q) {
        const hay = `${item.nameAr} ${item.nameEn} ${item.descAr} ${item.descEn} ${item.subGroup || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function buildCardHTML(item) {
    const activeVIdx = state.selectedVariantByItem[item.id] || 0;
    const activeVariant = item.variants[activeVIdx] || item.variants[0];
    const badge = state.lang === "ar" ? item.badgeAr : item.badgeEn;

    const badgesHTML = [];
    if (badge) {
      badgesHTML.push(
        `<span class="badge ${item.spicy ? "badge-spicy" : "badge-hot"}">${escapeHtml(badge)}</span>`
      );
    }

    const variantsHTML =
      item.variants.length > 1
        ? `<div class="variant-row">
            ${item.variants
              .map(
                (v, idx) => `
              <button type="button" class="variant-chip ${idx === activeVIdx ? "active" : ""}" data-item-id="${item.id}" data-v-idx="${idx}">
                <span>${escapeHtml(variantLabel(v))}</span>
                <span class="v-price">${v.price}</span>
              </button>`
              )
              .join("")}
          </div>`
        : "";

    const canCustomize = item.addonType && item.addonType !== "none";

    return `
      <article class="menu-card" data-card-id="${item.id}">
        <div class="card-media" data-open-modal="${item.id}">
          ${renderMediaHTML(item.imageKey, itemName(item))}
          ${badgesHTML.length ? `<div class="card-badges">${badgesHTML.join("")}</div>` : ""}
          <div class="card-price-pill" data-price-pill="${item.id}">${fmtPrice(activeVariant.price)}</div>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <div data-open-modal="${item.id}">
              <h3 class="card-title">${escapeHtml(itemName(item))}</h3>
              <div class="card-title-alt">${escapeHtml(itemAlt(item))}</div>
            </div>
          </div>
          <p class="card-desc">${escapeHtml(itemDesc(item))}</p>
          ${variantsHTML}
          <div class="card-footer">
            <button type="button" class="btn-customize" data-open-modal="${item.id}" title="${t("customize")}" aria-label="${t("customize")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
            </button>
            <button type="button" class="btn-add" data-quick-add="${item.id}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>
              <span>${canCustomize ? t("quickAdd") : t("addToCart")}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderMenu() {
    const container = $("menuContainer");
    const items = getFilteredItems();

    if (!items.length) {
      container.innerHTML = `
        <div class="empty-state">
          <div style="font-size:2.8rem;">🍽️</div>
          <h3>${t("noResultsTitle")}</h3>
          <p>${t("noResultsDesc")}</p>
          <button type="button" class="btn-primary" id="resetFiltersBtn">${t("resetFilters")}</button>
        </div>
      `;
      $("resetFiltersBtn").addEventListener("click", () => {
        state.search = "";
        state.filterPopular = false;
        state.filterSpicy = false;
        state.activeCategory = "all";
        $("searchInput").value = "";
        $("searchClear").classList.remove("visible");
        $("popularToggle").classList.remove("active");
        $("spicyToggle").classList.remove("active");
        renderCategoryTabs();
        renderMenu();
      });
      return;
    }

    // Group by category in defined order
    const realCats = DATA.categories.filter((c) => c.id !== "all");
    let html = "";

    // Show Best Sellers highlight row when viewing All with no search/filters
    if (state.activeCategory === "all" && !state.search.trim() && !state.filterPopular && !state.filterSpicy) {
      const featured = DATA.items.filter((i) =>
        ["smash-burger", "classic-nashville", "pz-cheese-lava", "cr-lkhpateta", "waffle-smash-burger", "nashville-fries"].includes(i.id)
      );
      html += `
        <section class="menu-section best-sellers-strip">
          <div class="section-header">
            <div class="section-title-group">
              <div class="section-accent-bar"></div>
              <div>
                <h2 class="section-title">${t("bestSellersTitle")}</h2>
                <div class="section-subtitle">${t("bestSellersSub")}</div>
              </div>
            </div>
            <span class="section-count">${featured.length} ${t("itemsLabel")}</span>
          </div>
          <div class="menu-grid">${featured.map(buildCardHTML).join("")}</div>
        </section>
      `;
    }

    realCats.forEach((cat) => {
      const catItems = items.filter((i) => i.category === cat.id);
      if (!catItems.length) return;
      html += `
        <section class="menu-section" id="sec-${cat.id}">
          <div class="section-header">
            <div class="section-title-group">
              <div class="section-accent-bar"></div>
              <div>
                <h2 class="section-title">${escapeHtml(catName(cat))}</h2>
                <div class="section-subtitle">${escapeHtml(state.lang === "ar" ? cat.nameEn.toUpperCase() : cat.nameAr)}</div>
              </div>
            </div>
            <span class="section-count">${catItems.length} ${t("itemsLabel")}</span>
          </div>
          <div class="menu-grid">${catItems.map(buildCardHTML).join("")}</div>
        </section>
      `;
    });

    container.innerHTML = html;

    // Bind inline variant chips
    container.querySelectorAll(".variant-chip").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        const itemId = chip.dataset.itemId;
        const vIdx = Number(chip.dataset.vIdx);
        state.selectedVariantByItem[itemId] = vIdx;

        // Update active styling inside all matching cards (handles featured + category duplicate)
        const item = DATA.items.find((i) => i.id === itemId);
        if (!item) return;
        container.querySelectorAll(`.variant-chip[data-item-id="${itemId}"]`).forEach((c) => {
          c.classList.toggle("active", Number(c.dataset.vIdx) === vIdx);
        });
        container.querySelectorAll(`[data-price-pill="${itemId}"]`).forEach((p) => {
          p.textContent = fmtPrice(item.variants[vIdx].price);
        });
      });
    });

    // Bind quick add
    container.querySelectorAll("[data-quick-add]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.quickAdd;
        const item = DATA.items.find((i) => i.id === itemId);
        if (!item) return;
        const vIdx = state.selectedVariantByItem[itemId] || 0;
        addToCart(item, vIdx, [], 1, "");
      });
    });

    // Bind open modal
    container.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        openItemModal(el.dataset.openModal);
      });
    });
  }

  // ================= EXTRAS REFERENCE PANEL =================
  function renderExtrasRef() {
    const grid = $("extrasRefGrid");
    document.querySelectorAll(".extras-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.extraTab === state.extraTab);
    });

    if (state.extraTab === "sandwich") {
      grid.innerHTML = DATA.sandwichExtras
        .map(
          (ex) => `
          <div class="extra-ref-item">
            <span>${escapeHtml(state.lang === "ar" ? ex.nameAr : ex.nameEn)}</span>
            <span class="extra-ref-price">${fmtPrice(ex.price)}</span>
          </div>`
        )
        .join("");
    } else {
      grid.innerHTML = DATA.pizzaAdds
        .map(
          (pa) => `
          <div class="extra-ref-item" style="flex-direction:column;align-items:flex-start;gap:6px;">
            <strong>${escapeHtml(state.lang === "ar" ? pa.nameAr : pa.nameEn)}</strong>
            <div class="pizza-add-sizes">
              <span>S: ${pa.prices.S}</span>
              <span>M: ${pa.prices.M}</span>
              <span>L: ${pa.prices.L}</span>
            </div>
          </div>`
        )
        .join("");
    }
  }

  // ================= CUSTOMIZATION MODAL =================
  function openItemModal(itemId) {
    const item = DATA.items.find((i) => i.id === itemId);
    if (!item) return;

    state.modal.item = item;
    state.modal.variantIdx = state.selectedVariantByItem[item.id] || 0;
    state.modal.selectedAddons = new Set();
    state.modal.qty = 1;
    state.modal.note = "";

    $("modalMediaHost").innerHTML = renderMediaHTML(item.imageKey, itemName(item));
    $("modalTitle").textContent = itemName(item);
    $("modalSub").textContent = itemAlt(item);
    $("modalDesc").textContent = itemDesc(item);
    $("modalNote").value = "";
    $("modalQtyVal").textContent = "1";

    renderModalVariants();
    renderModalAddons();
    updateModalPrice();

    $("itemModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeItemModal() {
    $("itemModal").classList.remove("open");
    document.body.style.overflow = "";
    state.modal.item = null;
  }

  function getPizzaSizeKey() {
    const v = state.modal.item.variants[state.modal.variantIdx];
    if (!v) return "S";
    if (v.labelEn === "M" || v.labelEn === "Medium") return "M";
    if (v.labelEn === "L" || v.labelEn === "Large") return "L";
    return "S";
  }

  function renderModalVariants() {
    const item = state.modal.item;
    $("modalVariants").innerHTML = item.variants
      .map(
        (v, idx) => `
        <button type="button" class="modal-variant-opt ${idx === state.modal.variantIdx ? "active" : ""}" data-mv-idx="${idx}">
          <span class="mv-name">${escapeHtml(variantLabel(v))}</span>
          <span class="mv-price">${fmtPrice(v.price)}</span>
        </button>`
      )
      .join("");

    $("modalVariants").querySelectorAll(".modal-variant-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modal.variantIdx = Number(btn.dataset.mvIdx);
        renderModalVariants();
        renderModalAddons();
        updateModalPrice();
      });
    });
  }

  function getAvailableAddonsForModal() {
    const item = state.modal.item;
    if (!item || item.addonType === "none") return [];
    if (item.addonType === "pizza") {
      const sz = getPizzaSizeKey();
      return DATA.pizzaAdds.map((pa) => ({
        id: pa.id,
        nameAr: pa.nameAr,
        nameEn: pa.nameEn,
        price: pa.prices[sz]
      }));
    }
    return DATA.sandwichExtras;
  }

  function renderModalAddons() {
    const wrap = $("modalAddonsWrap");
    const addons = getAvailableAddonsForModal();
    if (!addons.length) {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "block";
    $("modalAddons").innerHTML = addons
      .map((ad) => {
        const checked = state.modal.selectedAddons.has(ad.id);
        return `
          <div class="addon-row ${checked ? "checked" : ""}" data-addon-id="${ad.id}">
            <div class="addon-left">
              <span class="addon-check">${checked ? "✓" : ""}</span>
              <span>${escapeHtml(state.lang === "ar" ? ad.nameAr : ad.nameEn)}</span>
            </div>
            <span class="addon-price">+${ad.price}</span>
          </div>
        `;
      })
      .join("");

    $("modalAddons").querySelectorAll(".addon-row").forEach((row) => {
      row.addEventListener("click", () => {
        const id = row.dataset.addonId;
        if (state.modal.selectedAddons.has(id)) {
          state.modal.selectedAddons.delete(id);
        } else {
          state.modal.selectedAddons.add(id);
        }
        renderModalAddons();
        updateModalPrice();
      });
    });
  }

  function updateModalPrice() {
    const item = state.modal.item;
    if (!item) return;
    const base = item.variants[state.modal.variantIdx].price;
    const addons = getAvailableAddonsForModal();
    let addonsTotal = 0;
    addons.forEach((ad) => {
      if (state.modal.selectedAddons.has(ad.id)) addonsTotal += ad.price;
    });
    const total = (base + addonsTotal) * state.modal.qty;
    $("modalTotalPrice").textContent = fmtPrice(total);
  }

  // ================= CART =================
  function addToCart(item, variantIdx, selectedAddonsList, qty, note) {
    const variant = item.variants[variantIdx] || item.variants[0];
    const addonsKey = selectedAddonsList.map((a) => a.id).sort().join(",");
    const cartKey = `${item.id}|${variantIdx}|${addonsKey}|${note.trim()}`;

    const existing = state.cart.find((c) => c.key === cartKey);
    const addonsPrice = selectedAddonsList.reduce((acc, a) => acc + a.price, 0);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key: cartKey,
        itemId: item.id,
        imageKey: item.imageKey,
        nameAr: item.nameAr,
        nameEn: item.nameEn,
        variantAr: variant.labelAr,
        variantEn: variant.labelEn,
        unitPrice: variant.price + addonsPrice,
        addons: selectedAddonsList,
        qty,
        note: note.trim()
      });
    }

    saveCart();
    renderCart();
    showToast(t("addedToast"));
  }

  function openCart() {
    $("cartDrawer").classList.add("open");
    $("cartBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    $("cartDrawer").classList.remove("open");
    $("cartBackdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  function getCartTotals() {
    let count = 0;
    let total = 0;
    state.cart.forEach((c) => {
      count += c.qty;
      total += c.unitPrice * c.qty;
    });
    return { count, total };
  }

  function renderCart() {
    const { count, total } = getCartTotals();
    $("topCartCount").textContent = count;
    $("cartItemsCount").textContent = count;
    $("cartSubtotal").textContent = fmtPrice(total);
    $("fcbCount").textContent = count;
    $("fcbTotal").textContent = fmtPrice(total);
    $("floatingCartBar").classList.toggle("visible", count > 0);

    const body = $("cartBody");
    const footer = $("cartFooter");

    if (!state.cart.length) {
      body.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:3rem;margin-bottom:10px;">🛒</div>
          <h3 style="color:#fff;margin-bottom:6px;">${t("emptyCartTitle")}</h3>
          <p>${t("emptyCartDesc")}</p>
        </div>
      `;
      footer.style.display = "none";
      return;
    }

    footer.style.display = "block";
    const itemsHTML = state.cart
      .map((c, idx) => {
        const title = state.lang === "ar" ? c.nameAr : c.nameEn;
        const vText = state.lang === "ar" ? c.variantAr : c.variantEn;
        const addonsText = c.addons.map((a) => (state.lang === "ar" ? a.nameAr : a.nameEn)).join("، ");
        const thumbHTML = c.imageKey.startsWith("beverage-")
          ? `<div class="cart-item-img bev-art ${c.imageKey}" style="border-radius:10px;">${BEVERAGE_SVGS[c.imageKey] || ""}</div>`
          : `<img src="${resolveImgSrc(c.imageKey)}" alt="${escapeHtml(title)}" class="cart-item-img" />`;

        return `
          <div class="cart-item">
            ${thumbHTML}
            <div class="cart-item-info">
              <div style="display:flex;justify-content:space-between;gap:6px;">
                <div class="cart-item-name">${escapeHtml(title)}</div>
                <button type="button" class="cart-remove-btn" data-remove-idx="${idx}" aria-label="Remove">🗑</button>
              </div>
              <div class="cart-item-meta">${escapeHtml(vText)}${addonsText ? " • + " + escapeHtml(addonsText) : ""}</div>
              ${c.note ? `<div class="cart-item-meta" style="color:var(--gold);">📝 ${escapeHtml(c.note)}</div>` : ""}
              <div class="cart-item-bottom">
                <span class="cart-item-price">${fmtPrice(c.unitPrice * c.qty)}</span>
                <div class="cart-mini-qty">
                  <button type="button" data-qty-delta="-1" data-cart-idx="${idx}">−</button>
                  <span>${c.qty}</span>
                  <button type="button" data-qty-delta="1" data-cart-idx="${idx}">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const checkoutHTML = `
      <div class="checkout-form">
        <span class="form-label">${t("orderType")}</span>
        <div class="order-type-toggle">
          <button type="button" class="order-type-btn ${state.orderType === "delivery" ? "active" : ""}" data-otype="delivery">🛵 ${t("delivery")}</button>
          <button type="button" class="order-type-btn ${state.orderType === "pickup" ? "active" : ""}" data-otype="pickup">🏪 ${t("pickup")}</button>
        </div>
        <div>
          <label class="form-label" for="custName">${t("customerName")}</label>
          <input id="custName" class="form-input" type="text" value="${escapeHtml(state.customerName)}" placeholder="${t("customerNamePh")}" />
        </div>
        <div>
          <label class="form-label" for="custPhone">${t("customerPhone")}</label>
          <input id="custPhone" class="form-input" type="tel" value="${escapeHtml(state.customerPhone)}" placeholder="${t("customerPhonePh")}" dir="ltr" />
        </div>
        ${
          state.orderType === "delivery"
            ? `<div>
                <label class="form-label" for="custAddr">${t("customerAddress")}</label>
                <input id="custAddr" class="form-input" type="text" value="${escapeHtml(state.customerAddress)}" placeholder="${t("customerAddressPh")}" />
              </div>`
            : ""
        }
      </div>
    `;

    body.innerHTML = itemsHTML + checkoutHTML;

    // Bind qty & remove
    body.querySelectorAll("[data-qty-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.cartIdx);
        const delta = Number(btn.dataset.qtyDelta);
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        saveCart();
        renderCart();
      });
    });

    body.querySelectorAll("[data-remove-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cart.splice(Number(btn.dataset.removeIdx), 1);
        saveCart();
        renderCart();
      });
    });

    body.querySelectorAll("[data-otype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.orderType = btn.dataset.otype;
        renderCart();
      });
    });

    const nEl = $("custName");
    const pEl = $("custPhone");
    const aEl = $("custAddr");
    if (nEl) nEl.addEventListener("input", (e) => (state.customerName = e.target.value));
    if (pEl) pEl.addEventListener("input", (e) => (state.customerPhone = e.target.value));
    if (aEl) aEl.addEventListener("input", (e) => (state.customerAddress = e.target.value));
  }

  function sendWhatsAppOrder() {
    if (!state.cart.length) return;
    const branchObj = DATA.brand.branches.find((b) => b.id === state.branch) || DATA.brand.branches[0];
    const { total } = getCartTotals();

    const lines = [
      `🔥 *طلب جديد - DRUMSTICKS*`,
      `📍 الفرع: ${branchObj.nameAr} (${branchObj.addressAr})`,
      `🚚 النوع: ${state.orderType === "delivery" ? "توصيل للمنزل" : "استلام من الفرع"}`,
      state.customerName ? `👤 الاسم: ${state.customerName}` : "",
      state.customerPhone ? `📞 الهاتف: ${state.customerPhone}` : "",
      state.orderType === "delivery" && state.customerAddress ? `🏠 العنوان: ${state.customerAddress}` : "",
      ``,
      `*تفاصيل الطلب:*`
    ].filter(Boolean);

    state.cart.forEach((c, i) => {
      const addons = c.addons.length ? ` (+ ${c.addons.map((a) => a.nameAr).join("، ")})` : "";
      lines.push(`${i + 1}. ${c.nameAr} (${c.variantAr})${addons} × ${c.qty} = ${c.unitPrice * c.qty} ج.م`);
      if (c.note) lines.push(`   ↳ ملاحظة: ${c.note}`);
    });

    lines.push(``);
    lines.push(`💰 *الإجمالي التقديري: ${total} ج.م*`);

    const url = `https://wa.me/${DATA.brand.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // ================= WIRE GLOBAL EVENTS =================
  function init() {
    $("statItemsCount").textContent = `${DATA.items.length}`;
    $("yearNow").textContent = new Date().getFullYear();

    // Language switch
    $("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      localStorage.setItem("ds_lang", state.lang);
      applyLanguage();
    });

    // Branch switchers (desktop + mobile)
    document.querySelectorAll(".branch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.branch = btn.dataset.branch;
        localStorage.setItem("ds_branch", state.branch);
        updateBranchUI();
      });
    });

    // Search
    const searchInput = $("searchInput");
    const searchClear = $("searchClear");
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      searchClear.classList.toggle("visible", !!state.search.trim());
      renderMenu();
    });
    searchClear.addEventListener("click", () => {
      state.search = "";
      searchInput.value = "";
      searchClear.classList.remove("visible");
      searchInput.focus();
      renderMenu();
    });

    // Filter chips
    $("popularToggle").addEventListener("click", () => {
      state.filterPopular = !state.filterPopular;
      $("popularToggle").classList.toggle("active", state.filterPopular);
      renderMenu();
    });
    $("spicyToggle").addEventListener("click", () => {
      state.filterSpicy = !state.filterSpicy;
      $("spicyToggle").classList.toggle("active", state.filterSpicy);
      renderMenu();
    });

    // Extras reference tabs
    document.querySelectorAll(".extras-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.extraTab = btn.dataset.extraTab;
        renderExtrasRef();
      });
    });

    // Modal controls
    $("modalCloseBtn").addEventListener("click", closeItemModal);
    $("itemModal").addEventListener("click", (e) => {
      if (e.target === $("itemModal")) closeItemModal();
    });
    $("modalQtyMinus").addEventListener("click", () => {
      if (state.modal.qty > 1) {
        state.modal.qty--;
        $("modalQtyVal").textContent = state.modal.qty;
        updateModalPrice();
      }
    });
    $("modalQtyPlus").addEventListener("click", () => {
      state.modal.qty++;
      $("modalQtyVal").textContent = state.modal.qty;
      updateModalPrice();
    });
    $("modalAddBtn").addEventListener("click", () => {
      if (!state.modal.item) return;
      const addons = getAvailableAddonsForModal().filter((ad) =>
        state.modal.selectedAddons.has(ad.id)
      );
      addToCart(
        state.modal.item,
        state.modal.variantIdx,
        addons,
        state.modal.qty,
        $("modalNote").value
      );
      closeItemModal();
    });

    // Cart controls
    $("openCartBtn").addEventListener("click", openCart);
    $("floatingCartBar").addEventListener("click", openCart);
    $("closeCartBtn").addEventListener("click", closeCart);
    $("cartBackdrop").addEventListener("click", closeCart);
    $("clearCartBtn").addEventListener("click", () => {
      state.cart = [];
      saveCart();
      renderCart();
      showToast(t("clearedToast"));
    });
    $("whatsappCheckoutBtn").addEventListener("click", sendWhatsAppOrder);

    // Escape key closes modal/drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeItemModal();
        closeCart();
      }
    });

    applyLanguage();
  }

  init();
})();
