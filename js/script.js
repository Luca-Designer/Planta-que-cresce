// Os dados WHATSAPP_NUMBER, seedsList, seedlingsList e allItems vêm de js/catalogo-data.js

// Oferta de Serviços (8 serviços exatos com fotos)
const services = [
  {
    title: "Projetos de recuperação florestal e proteção de nascentes",
    image: "img/servico-recuperacao.jpg",
    desc: "Planejamento e execução de plantio de espécies nativas para recomposição florestal e proteção de nascentes."
  },
  {
    title: "Projeto produtor de água",
    image: "img/servico-agua.jpg",
    desc: "Ações de conservação do solo e da água voltadas à recarga hídrica e preservação de bacias rurais."
  },
  {
    title: "Tratamento de lixo",
    image: "img/servico-lixo.jpg",
    desc: "Soluções sustentáveis para manejo, destinação adequada e tratamento de resíduos sólidos."
  },
  {
    title: "Tratamento de dejetos animais",
    image: "img/servico-dejetos.jpg",
    desc: "Manejo e tratamento adequado de dejetos da pecuária com proteção do solo e dos recursos hídricos."
  },
  {
    title: "Licenciamento ambiental",
    image: "img/servico-licenciamento.jpg",
    desc: "Elaboração de estudos, documentação técnica e acompanhamento junto aos órgãos ambientais."
  },
  {
    title: "PRAD",
    image: "img/servico-prad.jpg",
    desc: "Elaboração e execução de Plano de Recuperação de Áreas Degradadas conforme exigências técnicas."
  },
  {
    title: "Educação Ambiental",
    image: "img/servico-educacao.jpg",
    desc: "Oficinas, palestras e ações educativas voltadas à preservação ambiental para escolas, empresas e comunidades."
  },
  {
    title: "Georreferenciamento",
    image: "img/servico-georreferenciamento.jpg",
    desc: "Mapeamento geoespacial, demarcação de áreas de preservação e levantamento técnico de imóveis rurais."
  }
];

let activeTab = "mudas";
let searchQuery = "";
let showAllCatalog = false;
let cart = loadStoredCart();
let wishlist = loadStoredWishlist();
let drawerMode = "cart";
let carouselSlides = [];
let carouselIndex = 0;
let carouselTimer = null;
let carouselPaused = false;
let customSpotlightItem = null;

const INITIAL_VISIBLE_COUNT = 6;

// Elementos
const productsGrid = document.getElementById("productsGrid");
const catalogExtraGrid = document.getElementById("catalogExtraGrid");
const catalogMoreActions = document.getElementById("catalogMoreActions");
const viewAllMudasBtn = document.getElementById("viewAllMudasBtn");
const viewAllSementesBtn = document.getElementById("viewAllSementesBtn");
const servicesGrid = document.getElementById("servicesGrid");
const emptyState = document.getElementById("emptyState");
const catalogSplit = document.getElementById("catalogSplit");
const catalogCarouselPanel = document.getElementById("catalogCarouselPanel");
const carouselKicker = document.getElementById("carouselKicker");
const carouselStageCard = document.getElementById("carouselStageCard");
const carouselDots = document.getElementById("carouselDots");
const carouselPrevBtn = document.getElementById("carouselPrevBtn");
const carouselNextBtn = document.getElementById("carouselNextBtn");
const catalogCounter = document.getElementById("catalogCounter");
const catalogHeading = document.getElementById("catalogHeading");
const catalogSubtitle = document.getElementById("catalogSubtitle");
const headerSearchContainer = document.getElementById("headerSearchContainer");
const headerSearchInput = document.getElementById("headerSearchInput");
const headerSearchClearBtn = document.getElementById("headerSearchClearBtn");
const headerSearchBtn = document.getElementById("headerSearchBtn");
const smartSearchDropdown = document.getElementById("smartSearchDropdown");
const catalogClearSearchChip = document.getElementById("catalogClearSearchChip");
const filterPills = document.querySelectorAll(".filter-pill");

const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerTitle = document.getElementById("drawerTitle");
const drawerBody = document.getElementById("drawerBody");
const drawerFooter = document.getElementById("drawerFooter");
const cartTotalQtyEl = document.getElementById("cartTotalQty");

const CART_PILL_ICON = `
  <span>+</span>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="9" cy="20" r="1.4"></circle>
    <circle cx="18" cy="20" r="1.4"></circle>
    <path d="M2 3h3l2.4 11.4a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.8-1.4L21 7H6.2"></path>
  </svg>
`;

function buildMediaMarkup(item, eager = false) {
  if (item.image) {
    return `<img src="${item.image}" alt="${item.typeLabel} de ${item.name}" ${eager ? "" : 'loading="lazy"'} />`;
  }
  const botanicalSvg =
    item.type === "muda"
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <path d="M12 22v-9"></path>
           <path d="M12 13C12 8 16 5 21 5c0 5-3 9-9 8Z"></path>
           <path d="M12 15C12 10 8 7 3 7c0 5 3 9 9 8Z"></path>
         </svg>`
      : `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <path d="M12 3c4.2 3.2 6.5 7 6.5 10.5a6.5 6.5 0 1 1-13 0C5.5 10 7.8 6.2 12 3Z"></path>
           <path d="M12 8v9"></path>
         </svg>`;

  return `<div class="plnts-placeholder">
    <span class="leaf-mark" aria-hidden="true">${botanicalSvg}</span>
    <span class="sci-label">${item.scientific}</span>
  </div>`;
}

function buildProductCard(item, options = {}) {
  const { showTag = true, interactiveSelect = false } = options;
  const isFav = wishlist.includes(item.id);
  const media = buildMediaMarkup(item);
  const selectAttr = interactiveSelect ? `onclick="focusInCarousel('${item.id}')"` : "";

  return `
    <article class="plnts-card" data-item-id="${item.id}">
      <div class="plnts-card-media" ${selectAttr}>
        ${media}
        <button class="wishlist-circle ${isFav ? "active" : ""}" onclick="event.stopPropagation(); toggleWishlist('${item.id}')" aria-label="Favoritar ${item.name}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        ${
          showTag
            ? `<span class="card-tag ${item.type === "muda" ? "in-stock" : "on-order"}">${item.typeLabel}</span>`
            : ""
        }
      </div>
      <div class="plnts-card-title" ${selectAttr}>${item.name}</div>
      <div class="plnts-card-sci">${item.scientific}</div>
      <div class="plnts-card-bottom">
        <span class="plnts-card-meta">${item.type === "muda" ? "Muda disponível" : "Semente nativa"}</span>
        <button class="plnts-add-pill" onclick="addToCartById('${item.id}')" aria-label="Adicionar ${item.typeLabel} de ${item.name} ao orçamento">
          ${CART_PILL_ICON}
        </button>
      </div>
    </article>
  `;
}

function getActiveCarouselItem() {
  if (customSpotlightItem) return customSpotlightItem;
  if (carouselSlides.length === 0) return null;
  return carouselSlides[carouselIndex % carouselSlides.length];
}

function syncActiveCardHighlight() {
  const current = getActiveCarouselItem();
  const activeId = current ? current.id : null;
  document.querySelectorAll("#catalogo .plnts-card[data-item-id]").forEach((card) => {
    card.classList.toggle("is-featured-now", card.dataset.itemId === activeId);
  });
}

function renderCarouselSlide() {
  const item = getActiveCarouselItem();
  if (!item) {
    carouselStageCard.innerHTML = "";
    carouselDots.innerHTML = "";
    return;
  }

  const isFav = wishlist.includes(item.id);
  const media = buildMediaMarkup(item, true);

  carouselStageCard.innerHTML = `
    <div class="carousel-slide" data-slide-id="${item.id}">
      <div class="carousel-slide-media">
        ${media}
        <button class="wishlist-circle ${isFav ? "active" : ""}" onclick="toggleWishlist('${item.id}')" aria-label="Favoritar ${item.name}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="carousel-slide-info">
        <div class="carousel-slide-title">${item.name}</div>
        <div class="carousel-slide-sci">${item.scientific}</div>
        <div class="carousel-slide-bottom">
          <span class="carousel-slide-meta">${item.type === "muda" ? "Muda disponível" : "Semente nativa"}</span>
          <button class="plnts-add-pill" onclick="addToCartById('${item.id}')" aria-label="Adicionar ${item.typeLabel} de ${item.name} ao orçamento">
            ${CART_PILL_ICON}
          </button>
        </div>
      </div>
    </div>
  `;

  const hasMultiple = carouselSlides.length > 1;
  carouselPrevBtn.hidden = !hasMultiple;
  carouselNextBtn.hidden = !hasMultiple;

  if (hasMultiple && carouselSlides.length <= 10) {
    carouselDots.innerHTML = carouselSlides
      .map(
        (slide, idx) => `
          <button
            type="button"
            class="carousel-dot ${!customSpotlightItem && idx === carouselIndex ? "active" : ""}"
            onclick="goToCarouselSlide(${idx})"
            aria-label="Ver ${slide.name}"
            aria-selected="${!customSpotlightItem && idx === carouselIndex ? "true" : "false"}"
          ></button>
        `
      )
      .join("");
  } else if (hasMultiple) {
    carouselDots.innerHTML = `<span class="carousel-counter-pill">${carouselIndex + 1} / ${carouselSlides.length}</span>`;
  } else {
    carouselDots.innerHTML = "";
  }

  syncActiveCardHighlight();
}

function stopCarouselAutoplay() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  if (carouselSlides.length <= 1 || carouselPaused) return;
  carouselTimer = setInterval(() => {
    customSpotlightItem = null;
    carouselIndex = (carouselIndex + 1) % carouselSlides.length;
    renderCarouselSlide();
  }, 4200);
}

function stepCarousel(delta) {
  if (carouselSlides.length <= 1) return;
  customSpotlightItem = null;
  carouselIndex = (carouselIndex + delta + carouselSlides.length) % carouselSlides.length;
  renderCarouselSlide();
  startCarouselAutoplay();
}

function goToCarouselSlide(idx) {
  if (idx < 0 || idx >= carouselSlides.length) return;
  customSpotlightItem = null;
  carouselIndex = idx;
  renderCarouselSlide();
  startCarouselAutoplay();
}

function focusInCarousel(itemId) {
  const slideIdx = carouselSlides.findIndex((s) => s.id === itemId);
  if (slideIdx !== -1) {
    goToCarouselSlide(slideIdx);
    return;
  }
  const found = allItems.find((p) => p.id === itemId);
  if (!found) return;
  customSpotlightItem = found;
  renderCarouselSlide();
  startCarouselAutoplay();
}

function updateMoreButtons() {
  const isShowingAllMudas = activeTab === "mudas" && showAllCatalog;
  const isShowingAllSementes = activeTab === "sementes" && showAllCatalog;

  viewAllMudasBtn.textContent = isShowingAllMudas
    ? "Mostrar menos mudas"
    : "Ver todas as mudas";
  viewAllSementesBtn.textContent = isShowingAllSementes
    ? "Mostrar menos sementes"
    : "Ver todas as sementes";

  viewAllMudasBtn.classList.toggle("pill-dark-solid", activeTab === "mudas");
  viewAllMudasBtn.classList.toggle("pill-dark-outline", activeTab !== "mudas");

  viewAllSementesBtn.classList.toggle("pill-dark-solid", activeTab === "sementes");
  viewAllSementesBtn.classList.toggle("pill-dark-outline", activeTab !== "sementes");
}

function normalizeSearchText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function parseSearchIntent(rawQuery) {
  const norm = normalizeSearchText(rawQuery);
  if (!norm) return { intentTab: null, cleanNorm: "", rawTrimmed: "" };

  const words = norm.split(/\s+/).filter(Boolean);
  let intentTab = null;
  const stopWords = new Set(["de", "do", "da", "dos", "das"]);
  const remaining = [];

  for (const w of words) {
    if (w === "muda" || w === "mudas") {
      intentTab = "mudas";
    } else if (w === "semente" || w === "sementes") {
      intentTab = "sementes";
    } else {
      remaining.push(w);
    }
  }

  while (remaining.length > 1 && stopWords.has(remaining[0])) {
    remaining.shift();
  }

  return {
    intentTab,
    cleanNorm: remaining.join(" "),
    rawTrimmed: String(rawQuery || "").trim()
  };
}

function itemMatchesQuery(item, cleanNorm) {
  if (!cleanNorm) return true;
  const hay = normalizeSearchText(`${item.name} ${item.scientific}`);
  if (hay.includes(cleanNorm)) return true;

  // Tolerância leve a erro de digitação (1 letra) para buscas >= 4 letras
  if (cleanNorm.length >= 4) {
    const tokens = hay.split(/[\s-]+/).filter(Boolean);
    return tokens.some((tok) => {
      if (Math.abs(tok.length - cleanNorm.length) > 2) return false;
      const cmp = tok.slice(0, Math.max(cleanNorm.length, Math.min(tok.length, cleanNorm.length + 1)));
      return editDistanceLeq1(cleanNorm, cmp);
    });
  }
  return false;
}

function editDistanceLeq1(a, b) {
  if (a === b) return true;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;

  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (la > lb) i++;
      else if (lb > la) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < la || j < lb) edits++;
  return edits <= 1;
}

// Diretório unificado das 39 espécies (juntando muda + semente de mesma espécie)
const speciesDirectory = (() => {
  const map = new Map();
  for (const item of seedlingsList) {
    const key = normalizeSearchText(item.name);
    map.set(key, {
      key,
      name: item.name,
      scientific: item.scientific,
      nameNorm: key,
      sciNorm: normalizeSearchText(item.scientific),
      tokens: key.split(/[\s-]+/).filter(Boolean),
      sciTokens: normalizeSearchText(item.scientific).split(/[\s-]+/).filter(Boolean),
      mudaItem: item,
      sementeItem: null
    });
  }
  for (const item of seedsList) {
    const key = normalizeSearchText(item.name);
    if (map.has(key)) {
      map.get(key).sementeItem = item;
    } else {
      map.set(key, {
        key,
        name: item.name,
        scientific: item.scientific,
        nameNorm: key,
        sciNorm: normalizeSearchText(item.scientific),
        tokens: key.split(/[\s-]+/).filter(Boolean),
        sciTokens: normalizeSearchText(item.scientific).split(/[\s-]+/).filter(Boolean),
        mudaItem: null,
        sementeItem: item
      });
    }
  }
  return Array.from(map.values());
})();

function renderProducts(options = {}) {
  const { resetCarousel = true } = options;
  const { intentTab, cleanNorm, rawTrimmed } = parseSearchIntent(searchQuery);

  if (intentTab && intentTab !== activeTab) {
    activeTab = intentTab;
    filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === activeTab));
  }

  let source = activeTab === "mudas" ? seedlingsList : seedsList;
  let filtered = source.filter((item) => itemMatchesQuery(item, cleanNorm));

  // Se não houver resultado na aba atual, verifica automaticamente na outra aba
  if (cleanNorm && filtered.length === 0 && !intentTab) {
    const otherTab = activeTab === "mudas" ? "sementes" : "mudas";
    const otherSource = otherTab === "mudas" ? seedlingsList : seedsList;
    const otherFiltered = otherSource.filter((item) => itemMatchesQuery(item, cleanNorm));
    if (otherFiltered.length > 0) {
      activeTab = otherTab;
      source = otherSource;
      filtered = otherFiltered;
      filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === activeTab));
    }
  }

  // Ordena resultados de busca priorizando prefixo no nome popular
  let ordered;
  if (cleanNorm) {
    ordered = [...filtered].sort((a, b) => {
      const an = normalizeSearchText(a.name);
      const bn = normalizeSearchText(b.name);
      const aStarts = an.startsWith(cleanNorm) ? 0 : 1;
      const bStarts = bn.startsWith(cleanNorm) ? 0 : 1;
      if (aStarts !== bStarts) return aStarts - bStarts;
      return an.localeCompare(bn, "pt-BR");
    });
  } else {
    ordered = [
      ...filtered.filter((item) => Boolean(item.image)),
      ...filtered.filter((item) => !item.image)
    ];
  }

  if (catalogClearSearchChip) {
    if (rawTrimmed.length > 0) {
      catalogClearSearchChip.hidden = false;
      catalogClearSearchChip.textContent = `Busca: "${rawTrimmed}" ✕`;
    } else {
      catalogClearSearchChip.hidden = true;
    }
  }

  const isExpanded = showAllCatalog || rawTrimmed.length > 0;
  const primaryItems = ordered.slice(0, INITIAL_VISIBLE_COUNT);
  const extraItems = isExpanded ? ordered.slice(INITIAL_VISIBLE_COUNT) : [];
  const visibleCount = primaryItems.length + extraItems.length;

  if (activeTab === "mudas") {
    catalogHeading.innerHTML = `Lista de <em>mudas</em>`;
    catalogSubtitle.textContent = "Selecione as mudas desejadas para montar sua lista de orçamento e enviar diretamente pelo WhatsApp.";
    catalogCounter.textContent = `Exibindo ${visibleCount} de ${seedlingsList.length} mudas`;
    carouselKicker.textContent = "Destaques em mudas";
  } else {
    catalogHeading.innerHTML = `Lista de <em>sementes</em>`;
    catalogSubtitle.textContent = "Selecione as sementes nativas do Cerrado desejadas para solicitar orçamento pelo WhatsApp.";
    catalogCounter.textContent = `Exibindo ${visibleCount} de ${seedsList.length} sementes`;
    carouselKicker.textContent = "Destaques em sementes";
  }

  if (ordered.length === 0) {
    stopCarouselAutoplay();
    productsGrid.innerHTML = "";
    catalogExtraGrid.innerHTML = "";
    catalogExtraGrid.hidden = true;
    catalogMoreActions.hidden = false;
    carouselStageCard.innerHTML = "";
    carouselDots.innerHTML = "";
    catalogSplit.hidden = true;
    emptyState.hidden = false;
    updateMoreButtons();
    return;
  }

  emptyState.hidden = true;
  catalogSplit.hidden = false;
  catalogMoreActions.hidden = rawTrimmed.length > 0;

  const visibleItems = isExpanded ? ordered : primaryItems;
  const withPhotos = visibleItems.filter((item) => Boolean(item.image));
  carouselSlides = withPhotos.length > 0 ? withPhotos : visibleItems;

  if (resetCarousel) {
    carouselIndex = 0;
    customSpotlightItem = null;
  } else if (carouselIndex >= carouselSlides.length) {
    carouselIndex = 0;
  }

  productsGrid.innerHTML = primaryItems
    .map((item) => buildProductCard(item, { showTag: false, interactiveSelect: true }))
    .join("");

  if (extraItems.length > 0) {
    catalogExtraGrid.innerHTML = extraItems
      .map((item) => buildProductCard(item, { showTag: false, interactiveSelect: true }))
      .join("");
    catalogExtraGrid.hidden = false;
  } else {
    catalogExtraGrid.innerHTML = "";
    catalogExtraGrid.hidden = true;
  }

  updateMoreButtons();
  renderCarouselSlide();
  startCarouselAutoplay();
}

function renderServices() {
  servicesGrid.innerHTML = services
    .map(
      (s) => `
      <article class="service-card-plnts">
        <div class="service-card-media">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
        </div>
        <div class="service-card-body">
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <button class="service-pill-btn" onclick="requestService('${s.title}')">Solicitar proposta →</button>
        </div>
      </article>
    `
    )
    .join("");
}

function selectFilterFromNav(tab) {
  activeTab = tab;
  showAllCatalog = false;
  searchQuery = "";
  headerSearchInput.value = "";
  if (typeof updateSearchClearVisibility === "function") updateSearchClearVisibility();
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === tab));
  renderProducts();
  document.querySelector(".header-nav-bar").classList.remove("open");
}

function handleViewAllClick(targetTab) {
  searchQuery = "";
  headerSearchInput.value = "";
  if (typeof updateSearchClearVisibility === "function") updateSearchClearVisibility();
  const tabChanged = activeTab !== targetTab;
  if (!tabChanged && showAllCatalog) {
    showAllCatalog = false;
  } else {
    activeTab = targetTab;
    showAllCatalog = true;
  }
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === activeTab));
  renderProducts({ resetCarousel: tabChanged });
  if (typeof updateActiveNav === "function") updateActiveNav();
}

function toggleWishlist(itemId) {
  if (wishlist.includes(itemId)) {
    wishlist = wishlist.filter((id) => id !== itemId);
  } else {
    wishlist.push(itemId);
  }
  saveStoredWishlist(wishlist);
  wishlistCount.textContent = wishlist.length;
  renderProducts({ resetCarousel: false });
  if (cartDrawer.classList.contains("open") && drawerMode === "wishlist") {
    renderDrawer();
  }
}

function addToCartById(itemId, sizeKey = DEFAULT_MUDA_SIZE_KEY) {
  const item = allItems.find((p) => p.id === itemId);
  if (!item) return;

  const resolvedSize = item.type === "muda" ? getMudaSizeOption(sizeKey).key : null;
  const cartKey = makeCartKey(item.id, item.type, resolvedSize);
  const existing = cart.find((c) => c.cartKey === cartKey);

  if (existing) existing.qty += 1;
  else cart.push({ ...item, sizeKey: resolvedSize, cartKey, qty: 1 });

  saveStoredCart(cart);
  updateBadges();
  if (typeof renderOrderSummary === "function") renderOrderSummary();
  openDrawer("cart");
}

function addToCart(type, name, sizeKey = DEFAULT_MUDA_SIZE_KEY) {
  const item = allItems.find((p) => p.type === type && p.name === name);
  if (item) addToCartById(item.id, sizeKey);
}

function changeQty(cartKey, delta) {
  const item = cart.find((i) => i.cartKey === cartKey || i.id === cartKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.cartKey !== item.cartKey);
  saveStoredCart(cart);
  updateBadges();
  renderDrawer();
  if (typeof renderOrderSummary === "function") renderOrderSummary();
}

function changeMudaSize(cartKey, newSizeKey) {
  const idx = cart.findIndex((i) => i.cartKey === cartKey || i.id === cartKey);
  if (idx === -1) return;
  const item = cart[idx];
  if (item.type !== "muda") return;

  const resolvedSize = getMudaSizeOption(newSizeKey).key;
  const nextKey = makeCartKey(item.id, item.type, resolvedSize);
  if (nextKey === item.cartKey) return;

  const existingSame = cart.find((c, cIdx) => cIdx !== idx && c.cartKey === nextKey);
  if (existingSame) {
    existingSame.qty += item.qty;
    cart.splice(idx, 1);
  } else {
    item.sizeKey = resolvedSize;
    item.cartKey = nextKey;
  }

  saveStoredCart(cart);
  updateBadges();
  renderDrawer();
  if (typeof renderOrderSummary === "function") renderOrderSummary();
}

function removeFromCart(cartKey) {
  cart = cart.filter((i) => i.cartKey !== cartKey && i.id !== cartKey);
  saveStoredCart(cart);
  updateBadges();
  renderDrawer();
  if (typeof renderOrderSummary === "function") renderOrderSummary();
}

function updateBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;
  wishlistCount.textContent = wishlist.length;
  cartTotalQtyEl.textContent = `${totalQty} ${totalQty === 1 ? "item" : "itens"}`;
}

function openDrawer(mode) {
  drawerMode = mode;
  renderDrawer();
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerOverlay.hidden = false;
}

function closeDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerOverlay.hidden = true;
}

function renderDrawer() {
  if (drawerMode === "wishlist") {
    drawerTitle.textContent = "Seus favoritos";
    drawerFooter.hidden = true;

    const favItems = allItems.filter((p) => wishlist.includes(p.id));
    if (favItems.length === 0) {
      drawerBody.innerHTML = `<p class="drawer-empty">Você ainda não favoritou nenhuma espécie.<br />Clique no coração nas mudas ou sementes que gostar.</p>`;
      return;
    }

    drawerBody.innerHTML = favItems
      .map(
        (item) => `
        <div class="drawer-item">
          <div class="drawer-thumb">${item.image ? `<img src="${item.image}" alt="${item.name}" />` : item.type === "muda" ? "🌱" : "🌾"}</div>
          <div class="drawer-item-info">
            <h4>${item.name} (${item.typeLabel})</h4>
            <small>${item.scientific}</small>
            <div class="drawer-qty">
              <button class="plnts-add-pill" onclick="addToCartById('${item.id}')">+ Adicionar</button>
              <button class="remove-link" onclick="toggleWishlist('${item.id}')">Remover</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
    return;
  }

  drawerTitle.textContent = "Sua lista de orçamento";
  drawerFooter.hidden = false;
  updateBadges();

  if (cart.length === 0) {
    drawerBody.innerHTML = `<p class="drawer-empty">Sua lista de orçamento está vazia.<br />Escolha mudas ou sementes do Cerrado no catálogo!</p>`;
    return;
  }

  drawerBody.innerHTML = cart
    .map((item) => {
      const unitPrice = getCartItemUnitPrice(item);
      const sizeSelectHtml =
        item.type === "muda"
          ? `<select class="drawer-size-select" aria-label="Tamanho da muda de ${item.name}" onchange="changeMudaSize('${item.cartKey}', this.value)">
              ${MUDA_SIZES.map(
                (sz) =>
                  `<option value="${sz.key}" ${item.sizeKey === sz.key ? "selected" : ""}>${sz.label} — ${formatBRL(sz.price)}</option>`
              ).join("")}
            </select>`
          : "";

      const priceLabel =
        unitPrice !== null
          ? `${formatBRL(unitPrice)}/un • Total: ${formatBRL(unitPrice * item.qty)}`
          : "Valor unitário sob consulta";

      return `
      <div class="drawer-item">
        <div class="drawer-thumb">${item.image ? `<img src="${item.image}" alt="${item.name}" />` : item.type === "muda" ? "🌱" : "🌾"}</div>
        <div class="drawer-item-info">
          <h4>${item.name} (${item.typeLabel})</h4>
          <small>${item.scientific}</small>
          ${sizeSelectHtml}
          <span class="drawer-item-price">${priceLabel}</span>
          <div class="drawer-qty">
            <button class="qty-btn" onclick="changeQty('${item.cartKey}', -1)" aria-label="Diminuir">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.cartKey}', 1)" aria-label="Aumentar">+</button>
            <button class="remove-link" onclick="removeFromCart('${item.cartKey}')">Remover</button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

function requestService(serviceName) {
  const msg = `Olá! Vim pelo site *Planta que Cresce* e gostaria de solicitar uma proposta para o serviço:\n\n• *${serviceName}*`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

function openDirectWhatsapp(customText) {
  const msg = customText || "Olá! Vim pelo site *Planta que Cresce* e gostaria de falar sobre mudas, sementes ou serviços ambientais.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

// Eventos
carouselPrevBtn.addEventListener("click", () => stepCarousel(-1));
carouselNextBtn.addEventListener("click", () => stepCarousel(1));

catalogCarouselPanel.addEventListener("mouseenter", () => {
  carouselPaused = true;
  stopCarouselAutoplay();
});
catalogCarouselPanel.addEventListener("mouseleave", () => {
  carouselPaused = false;
  startCarouselAutoplay();
});

filterPills.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterPills.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.filter;
    showAllCatalog = false;
    updateSearchClearVisibility();
    renderProducts();
    if (typeof updateActiveNav === "function") updateActiveNav();
  });
});

// ==================== SISTEMA DE BUSCA INTELIGENTE (ESTILO RENNER) ====================
const POPULAR_SEARCH_KEYS = ["ipe-amarelo", "pequi", "cagaita", "baru", "araticum"];
let activeSuggestionIdx = -1;
let currentSuggestionActions = [];

const LOUPE_SVG = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7.5"></circle>
    <line x1="20" y1="20" x2="16.3" y2="16.3"></line>
  </svg>
`;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightMatchHtml(originalText, cleanNorm) {
  if (!cleanNorm) return escapeHtml(originalText);
  const normText = normalizeSearchText(originalText);
  const start = normText.indexOf(cleanNorm);
  if (start === -1) return escapeHtml(originalText);
  const end = start + cleanNorm.length;
  return (
    escapeHtml(originalText.slice(0, start)) +
    `<span class="suggestion-match">${escapeHtml(originalText.slice(start, end))}</span>` +
    escapeHtml(originalText.slice(end))
  );
}

function scoreSpeciesEntry(entry, cleanNorm, intentTab) {
  if (intentTab === "mudas" && !entry.mudaItem) return 0;
  if (intentTab === "sementes" && !entry.sementeItem) return 0;

  let base = 0;
  if (entry.nameNorm === cleanNorm) {
    base = 130;
  } else if (entry.nameNorm.startsWith(cleanNorm)) {
    base = 105;
  } else if (entry.tokens.some((t) => t.startsWith(cleanNorm))) {
    base = 86;
  } else if (entry.sciNorm.startsWith(cleanNorm) || entry.sciTokens.some((t) => t.startsWith(cleanNorm))) {
    base = 74;
  } else if (entry.nameNorm.includes(cleanNorm)) {
    base = 58;
  } else if (entry.sciNorm.includes(cleanNorm)) {
    base = 46;
  } else if (
    cleanNorm.length >= 4 &&
    entry.tokens.some((t) => editDistanceLeq1(cleanNorm, t.slice(0, Math.min(t.length, cleanNorm.length + 1))))
  ) {
    base = 34;
  }

  if (base === 0) return 0;

  // Prioriza espécies disponíveis tanto em Mudas quanto em Sementes (ex.: Caroba, Cagaita, Carobinha)
  if (entry.mudaItem && entry.sementeItem) base += 6;
  else if (activeTab === "mudas" && entry.mudaItem) base += 3;
  else if (activeTab === "sementes" && entry.sementeItem) base += 3;

  return base;
}

function getRankedSpeciesForSearch(rawQuery) {
  const { intentTab, cleanNorm } = parseSearchIntent(rawQuery);

  if (!cleanNorm) {
    let baseList = POPULAR_SEARCH_KEYS.map((k) => speciesDirectory.find((s) => s.key === k)).filter(Boolean);
    if (intentTab === "mudas") {
      baseList = speciesDirectory.filter((s) => Boolean(s.mudaItem)).slice(0, 6);
    } else if (intentTab === "sementes") {
      baseList = speciesDirectory.filter((s) => Boolean(s.sementeItem)).slice(0, 6);
    }
    return { matches: baseList, intentTab, cleanNorm, isDefaultPopular: true };
  }

  const scored = [];
  for (const entry of speciesDirectory) {
    const score = scoreSpeciesEntry(entry, cleanNorm, intentTab);
    if (score > 0) scored.push({ entry, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.entry.name.localeCompare(b.entry.name, "pt-BR");
  });

  return {
    matches: scored.map((s) => s.entry),
    intentTab,
    cleanNorm,
    isDefaultPopular: false
  };
}

function buildSuggestedCardsList(matches, intentTab) {
  const cards = [];
  const preferMuda = intentTab === "mudas" || (!intentTab && activeTab === "mudas");

  // Se houver apenas 1 ou 2 espécies encontradas, mostra as variações Muda + Semente lado a lado
  if (matches.length > 0 && matches.length <= 2 && !intentTab) {
    for (const sp of matches) {
      if (sp.mudaItem) cards.push(sp.mudaItem);
      if (sp.sementeItem) cards.push(sp.sementeItem);
    }
    return cards.slice(0, 5);
  }

  for (const sp of matches) {
    if (cards.length >= 5) break;
    let chosen = null;
    if (intentTab === "mudas") chosen = sp.mudaItem;
    else if (intentTab === "sementes") chosen = sp.sementeItem;
    else if (preferMuda) chosen = sp.mudaItem || sp.sementeItem;
    else chosen = sp.sementeItem || sp.mudaItem;

    if (chosen) cards.push(chosen);
  }

  return cards;
}

function getAvailabilityLabel(sp) {
  if (sp.mudaItem && sp.sementeItem) return "Muda e Semente";
  if (sp.mudaItem) return "Muda";
  return "Semente";
}

function openSmartSearchDropdown() {
  renderSmartSearchDropdown();
  smartSearchDropdown.hidden = false;
  headerSearchInput.setAttribute("aria-expanded", "true");
}

function closeSmartSearchDropdown() {
  smartSearchDropdown.hidden = true;
  headerSearchInput.setAttribute("aria-expanded", "false");
  activeSuggestionIdx = -1;
}

function updateSearchClearVisibility() {
  headerSearchClearBtn.hidden = headerSearchInput.value.length === 0;
}

function selectSpeciesFromSearch(speciesKey, preferredType = null) {
  const sp = speciesDirectory.find((s) => s.key === speciesKey);
  if (!sp) return;

  let targetTab = activeTab;
  if (preferredType === "muda" && sp.mudaItem) targetTab = "mudas";
  else if (preferredType === "semente" && sp.sementeItem) targetTab = "sementes";
  else if (activeTab === "mudas" && !sp.mudaItem && sp.sementeItem) targetTab = "sementes";
  else if (activeTab === "sementes" && !sp.sementeItem && sp.mudaItem) targetTab = "mudas";

  activeTab = targetTab;
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === activeTab));

  headerSearchInput.value = sp.name;
  searchQuery = sp.name;
  updateSearchClearVisibility();
  renderProducts({ resetCarousel: true });
  closeSmartSearchDropdown();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
}

function selectProductItemFromSearch(itemId) {
  const item = allItems.find((p) => p.id === itemId);
  if (!item) return;

  activeTab = item.type === "muda" ? "mudas" : "sementes";
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === activeTab));

  headerSearchInput.value = item.name;
  searchQuery = item.name;
  updateSearchClearVisibility();
  renderProducts({ resetCarousel: true });
  closeSmartSearchDropdown();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
}

function applyRawQueryToCatalog(queryText) {
  headerSearchInput.value = queryText;
  searchQuery = queryText;
  updateSearchClearVisibility();
  renderProducts({ resetCarousel: true });
  closeSmartSearchDropdown();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
}

function clearCatalogSearch(keepDropdownOpen = false) {
  headerSearchInput.value = "";
  searchQuery = "";
  showAllCatalog = false;
  updateSearchClearVisibility();
  renderProducts({ resetCarousel: true });
  if (keepDropdownOpen) {
    headerSearchInput.focus();
    openSmartSearchDropdown();
  } else {
    closeSmartSearchDropdown();
  }
}

function renderSmartSearchDropdown() {
  const raw = headerSearchInput.value;
  const { matches, intentTab, cleanNorm, isDefaultPopular } = getRankedSpeciesForSearch(raw);
  currentSuggestionActions = [];
  activeSuggestionIdx = -1;

  if (matches.length === 0) {
    smartSearchDropdown.innerHTML = `
      <div class="search-empty-box">
        Nenhuma muda ou semente encontrada para <strong>"${escapeHtml(raw.trim())}"</strong>.<br />
        Tente buscar por nomes como <em>Cagaita</em>, <em>Ipê</em>, <em>Pequi</em>, <em>Baru</em> ou <em>Caroba</em>.
      </div>
    `;
    return;
  }

  const topSuggestions = matches.slice(0, 5);
  const suggestionRowsHtml = topSuggestions
    .map((sp, idx) => {
      currentSuggestionActions.push(() => selectSpeciesFromSearch(sp.key, intentTab === "mudas" ? "muda" : intentTab === "sementes" ? "semente" : null));
      return `
        <li>
          <button type="button" class="search-suggestion-btn" data-suggestion-idx="${idx}">
            <span class="suggestion-loupe">${LOUPE_SVG}</span>
            <span class="suggestion-text">
              ${highlightMatchHtml(sp.name, cleanNorm)}
              <span class="suggestion-sci-inline">${highlightMatchHtml(sp.scientific, cleanNorm)}</span>
            </span>
            <span class="suggestion-badge">${getAvailabilityLabel(sp)}</span>
          </button>
        </li>
      `;
    })
    .join("");

  let viewAllRowHtml = "";
  if (!isDefaultPopular && matches.length > 1) {
    const viewIdx = currentSuggestionActions.length;
    const trimmed = raw.trim();
    currentSuggestionActions.push(() => applyRawQueryToCatalog(trimmed));
    viewAllRowHtml = `
      <li>
        <button type="button" class="search-suggestion-btn" data-suggestion-idx="${viewIdx}">
          <span class="suggestion-loupe">${LOUPE_SVG}</span>
          <span class="suggestion-text">
            Ver todas com "<span class="suggestion-match">${escapeHtml(trimmed)}</span>" (${matches.length} espécies)
          </span>
        </button>
      </li>
    `;
  }

  const suggestedCards = buildSuggestedCardsList(matches, intentTab);
  const cardsHtml = suggestedCards
    .map(
      (item) => `
        <button type="button" class="search-product-card" data-product-id="${item.id}">
          <div class="search-product-thumb">
            <img src="${item.image}" alt="${escapeHtml(item.typeLabel)} de ${escapeHtml(item.name)}" loading="lazy" />
            <span class="search-product-tag">${item.typeLabel}</span>
          </div>
          <span class="search-product-name">${escapeHtml(item.name)}</span>
          <span class="search-product-sci">${escapeHtml(item.scientific)}</span>
        </button>
      `
    )
    .join("");

  const topSectionHeader = isDefaultPopular
    ? `<div class="search-suggestions-header"><span class="search-section-label">Buscas mais procuradas</span></div>`
    : "";

  const bottomTitle = isDefaultPopular ? "ESPÉCIES EM DESTAQUE" : "ESPÉCIES SUGERIDAS";
  const viewAllActionHtml = !isDefaultPopular
    ? `<button type="button" class="search-view-all-btn" id="dropdownViewAllBtn">Ver resultados (${matches.length}) →</button>`
    : "";

  smartSearchDropdown.innerHTML = `
    ${topSectionHeader}
    <ul class="search-suggestions-list" role="listbox">
      ${suggestionRowsHtml}
      ${viewAllRowHtml}
    </ul>

    <div class="search-dropdown-divider"></div>

    <div class="search-products-section">
      <div class="search-products-header">
        <span class="search-section-label">${bottomTitle}</span>
        ${viewAllActionHtml}
      </div>
      <div class="search-products-grid">
        ${cardsHtml}
      </div>
    </div>
  `;

  smartSearchDropdown.querySelectorAll(".search-suggestion-btn[data-suggestion-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.suggestionIdx);
      if (currentSuggestionActions[idx]) currentSuggestionActions[idx]();
    });
  });

  smartSearchDropdown.querySelectorAll(".search-product-card[data-product-id]").forEach((card) => {
    card.addEventListener("click", () => {
      selectProductItemFromSearch(card.dataset.productId);
    });
  });

  const dropdownViewAllBtn = document.getElementById("dropdownViewAllBtn");
  if (dropdownViewAllBtn) {
    dropdownViewAllBtn.addEventListener("click", () => applyRawQueryToCatalog(raw.trim()));
  }
}

function updateActiveSuggestionHighlight() {
  const buttons = smartSearchDropdown.querySelectorAll(".search-suggestion-btn[data-suggestion-idx]");
  buttons.forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === activeSuggestionIdx);
  });
}

function handleHeaderSearch() {
  searchQuery = headerSearchInput.value;
  updateSearchClearVisibility();
  renderProducts();
  openSmartSearchDropdown();
}

headerSearchInput.addEventListener("focus", () => {
  openSmartSearchDropdown();
});

headerSearchInput.addEventListener("input", handleHeaderSearch);

headerSearchClearBtn.addEventListener("click", () => {
  clearCatalogSearch(true);
});

if (catalogClearSearchChip) {
  catalogClearSearchChip.addEventListener("click", () => {
    clearCatalogSearch(false);
  });
}

headerSearchBtn.addEventListener("click", () => {
  searchQuery = headerSearchInput.value;
  renderProducts();
  closeSmartSearchDropdown();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
});

headerSearchInput.addEventListener("keydown", (e) => {
  if (!smartSearchDropdown.hidden && currentSuggestionActions.length > 0) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeSuggestionIdx = (activeSuggestionIdx + 1) % currentSuggestionActions.length;
      updateActiveSuggestionHighlight();
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      activeSuggestionIdx =
        (activeSuggestionIdx - 1 + currentSuggestionActions.length) % currentSuggestionActions.length;
      updateActiveSuggestionHighlight();
      return;
    }
    if (e.key === "Tab" && headerSearchInput.value.trim().length > 0) {
      const { matches } = getRankedSpeciesForSearch(headerSearchInput.value);
      const pickIdx = activeSuggestionIdx >= 0 && activeSuggestionIdx < matches.length ? activeSuggestionIdx : 0;
      if (matches[pickIdx] && normalizeSearchText(matches[pickIdx].name) !== normalizeSearchText(headerSearchInput.value)) {
        e.preventDefault();
        headerSearchInput.value = matches[pickIdx].name;
        handleHeaderSearch();
        return;
      }
    }
  }

  if (e.key === "Escape") {
    closeSmartSearchDropdown();
    headerSearchInput.blur();
    return;
  }

  if (e.key === "Enter") {
    e.preventDefault();
    if (!smartSearchDropdown.hidden && activeSuggestionIdx >= 0 && currentSuggestionActions[activeSuggestionIdx]) {
      currentSuggestionActions[activeSuggestionIdx]();
      return;
    }
    searchQuery = headerSearchInput.value;
    renderProducts();
    closeSmartSearchDropdown();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  }
});

document.addEventListener("click", (e) => {
  if (!smartSearchDropdown.hidden && headerSearchContainer && !headerSearchContainer.contains(e.target)) {
    closeSmartSearchDropdown();
  }
});

document.getElementById("openCartBtn").addEventListener("click", () => openDrawer("cart"));
document.getElementById("openWishlistBtn").addEventListener("click", () => openDrawer("wishlist"));
document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

const drawerReviewOrderBtn = document.getElementById("drawerReviewOrderBtn");
if (drawerReviewOrderBtn) {
  drawerReviewOrderBtn.addEventListener("click", () => {
    closeDrawer();
  });
}

document.getElementById("checkoutWhatsappBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Adicione pelo menos um item à sua lista antes de enviar o orçamento.");
    return;
  }
  const lines = cart.map((item) => {
    if (item.type === "muda") {
      const sz = getMudaSizeOption(item.sizeKey);
      return `• ${item.qty}x Muda de ${item.name} (${sz.label}) — ${formatBRL(sz.price)}/un = ${formatBRL(sz.price * item.qty)}`;
    }
    return `• ${item.qty}x Semente de ${item.name} (${item.scientific}) — sob consulta`;
  });
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const msg = `Olá! Gostaria de solicitar um orçamento no site *Planta que Cresce*:\n\n${lines.join("\n")}\n\n*Total de itens:* ${totalQty}`;
  openDirectWhatsapp(msg);
});

// ==================== PEDIDO AUTOMÁTICO, FRETE POR CEP E CONFIRMAÇÃO ====================
const orderSeedsTbody = document.getElementById("orderSeedsTbody");
const orderMudasTbody = document.getElementById("orderMudasTbody");
const summaryMudasSubtotal = document.getElementById("summaryMudasSubtotal");
const summarySeedsSubtotal = document.getElementById("summarySeedsSubtotal");
const summaryShippingValue = document.getElementById("summaryShippingValue");
const summaryShippingNote = document.getElementById("summaryShippingNote");
const summaryShippingDetail = document.getElementById("summaryShippingDetail");
const summaryGrandTotal = document.getElementById("summaryGrandTotal");
const summaryTotalFootnote = document.getElementById("summaryTotalFootnote");

const orderCepInput = document.getElementById("orderCepInput");
const calcShippingBtn = document.getElementById("calcShippingBtn");
const cepStatusMsg = document.getElementById("cepStatusMsg");
const contactAddressInput = document.getElementById("contactAddress");
const mudaDeliveryRadios = document.querySelectorAll('input[name="mudaDeliveryMode"]');

const paymentReceiptInput = document.getElementById("paymentReceiptInput");
const receiptFileLabel = document.getElementById("receiptFileLabel");
const receiptAttachedRow = document.getElementById("receiptAttachedRow");
const receiptAttachedName = document.getElementById("receiptAttachedName");
const removeReceiptBtn = document.getElementById("removeReceiptBtn");

const confirmOrderYesBtn = document.getElementById("confirmOrderYesBtn");
const confirmOrderNoBtn = document.getElementById("confirmOrderNoBtn");
const orderConfirmNotice = document.getElementById("orderConfirmNotice");

let lastCepInfo = null;
let lastShippingResult = null;
let orderConfirmationState = null; // "sim" | "nao" | null
let attachedReceiptFile = null;

function getSelectedMudaDeliveryMode() {
  const checked = document.querySelector('input[name="mudaDeliveryMode"]:checked');
  return checked ? checked.value : "entrega";
}

function recomputeShippingFromCachedCep() {
  const mudasInCart = cart.filter((i) => i.type === "muda");
  const seedsInCart = cart.filter((i) => i.type === "semente");
  if (!lastCepInfo) {
    lastShippingResult = null;
    return;
  }
  lastShippingResult = calculateSimulatedShipping(lastCepInfo, {
    hasMudas: mudasInCart.length > 0,
    hasSementes: seedsInCart.length > 0,
    mudaDeliveryMode: getSelectedMudaDeliveryMode()
  });
}

function renderOrderSummary() {
  if (!orderSeedsTbody || !orderMudasTbody) return;

  const seedsInCart = cart.filter((i) => i.type === "semente");
  const mudasInCart = cart.filter((i) => i.type === "muda");

  // Tabela SEMENTES
  if (seedsInCart.length === 0) {
    orderSeedsTbody.innerHTML = `
      <tr>
        <td colspan="4" class="order-table-empty">
          Nenhuma semente selecionada ainda. Selecione no catálogo para preencher automaticamente.
        </td>
      </tr>
    `;
  } else {
    orderSeedsTbody.innerHTML = seedsInCart
      .map((item) => {
        const unit = getCartItemUnitPrice(item);
        const rowTotal = unit !== null ? formatBRL(unit * item.qty) : "Sob consulta";
        return `
          <tr>
            <td class="order-species-cell" data-label="Espécie">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.scientific)}</small>
            </td>
            <td class="col-center" data-label="Quantidade">
              <div class="order-qty-control">
                <button type="button" class="qty-btn" onclick="changeQty('${item.cartKey}', -1)" aria-label="Diminuir quantidade">-</button>
                <span class="order-qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" onclick="changeQty('${item.cartKey}', 1)" aria-label="Aumentar quantidade">+</button>
                <button type="button" class="order-row-remove" onclick="removeFromCart('${item.cartKey}')" aria-label="Remover ${escapeHtml(item.name)}" title="Remover">✕</button>
              </div>
            </td>
            <td class="col-right" data-label="Valor Unitário">${formatBRL(unit)}</td>
            <td class="col-right" data-label="Valor Total"><strong>${rowTotal}</strong></td>
          </tr>
        `;
      })
      .join("");
  }

  // Tabela MUDAS (com tamanho e preços R$ 8 / R$ 12 / R$ 15)
  if (mudasInCart.length === 0) {
    orderMudasTbody.innerHTML = `
      <tr>
        <td colspan="5" class="order-table-empty">
          Nenhuma muda selecionada ainda. Selecione no catálogo para preencher automaticamente.
        </td>
      </tr>
    `;
  } else {
    orderMudasTbody.innerHTML = mudasInCart
      .map((item) => {
        const sizeOpt = getMudaSizeOption(item.sizeKey);
        const unitPrice = sizeOpt.price;
        const rowTotal = unitPrice * item.qty;
        return `
          <tr>
            <td class="order-species-cell" data-label="Espécie">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.scientific)}</small>
            </td>
            <td data-label="Tamanho">
              <select class="order-size-select" aria-label="Tamanho da muda de ${escapeHtml(item.name)}" onchange="changeMudaSize('${item.cartKey}', this.value)">
                ${MUDA_SIZES.map(
                  (sz) =>
                    `<option value="${sz.key}" ${item.sizeKey === sz.key ? "selected" : ""}>${sz.label} (${formatBRL(sz.price)})</option>`
                ).join("")}
              </select>
            </td>
            <td class="col-center" data-label="Quantidade">
              <div class="order-qty-control">
                <button type="button" class="qty-btn" onclick="changeQty('${item.cartKey}', -1)" aria-label="Diminuir quantidade">-</button>
                <span class="order-qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" onclick="changeQty('${item.cartKey}', 1)" aria-label="Aumentar quantidade">+</button>
                <button type="button" class="order-row-remove" onclick="removeFromCart('${item.cartKey}')" aria-label="Remover ${escapeHtml(item.name)}" title="Remover">✕</button>
              </div>
            </td>
            <td class="col-right" data-label="Valor Unitário">${formatBRL(unitPrice)}</td>
            <td class="col-right" data-label="Valor Total"><strong>${formatBRL(rowTotal)}</strong></td>
          </tr>
        `;
      })
      .join("");
  }

  // Subtotais e Frete
  const mudasSubtotalVal = mudasInCart.reduce(
    (sum, item) => sum + getMudaSizeOption(item.sizeKey).price * item.qty,
    0
  );
  const seedsSubtotalVal =
    typeof SEED_UNIT_PRICE === "number"
      ? seedsInCart.reduce((sum, item) => sum + SEED_UNIT_PRICE * item.qty, 0)
      : null;

  summaryMudasSubtotal.textContent = mudasInCart.length > 0 ? formatBRL(mudasSubtotalVal) : "R$ 0,00";
  if (seedsInCart.length === 0) {
    summarySeedsSubtotal.textContent = "Nenhum item";
  } else if (seedsSubtotalVal !== null) {
    summarySeedsSubtotal.textContent = formatBRL(seedsSubtotalVal);
  } else {
    const totalSeedsQty = seedsInCart.reduce((s, i) => s + i.qty, 0);
    summarySeedsSubtotal.textContent = `Sob consulta (${totalSeedsQty} ${totalSeedsQty === 1 ? "item" : "itens"})`;
  }

  recomputeShippingFromCachedCep();

  let shippingNumeric = 0;
  if (mudasInCart.length === 0 && seedsInCart.length === 0) {
    summaryShippingValue.textContent = "A calcular";
    summaryShippingNote.textContent = "(adicione itens e informe o CEP)";
    summaryShippingDetail.hidden = true;
  } else if (mudasInCart.length > 0 && seedsInCart.length === 0 && getSelectedMudaDeliveryMode() === "retirada") {
    summaryShippingValue.textContent = "Grátis";
    summaryShippingNote.textContent = "(Retirada no local — DF)";
    summaryShippingDetail.hidden = false;
    summaryShippingDetail.className = "order-shipping-feedback";
    summaryShippingDetail.textContent = "Retirada no local selecionada para suas mudas: frete R$ 0,00.";
  } else if (lastShippingResult) {
    shippingNumeric = lastShippingResult.totalShipping;
    const details = [];
    if (lastShippingResult.seedsLabel) details.push(lastShippingResult.seedsLabel);
    if (lastShippingResult.mudasLabel) details.push(lastShippingResult.mudasLabel);

    summaryShippingNote.textContent = `(CEP ${lastShippingResult.cepInfo.cep} — ${lastShippingResult.cepInfo.localidade}/${lastShippingResult.cepInfo.uf})`;
    if (lastShippingResult.mudasBlocked) {
      summaryShippingValue.textContent = lastShippingResult.seedsCost > 0 ? formatBRL(lastShippingResult.seedsCost) : "Restrito ao DF";
      summaryShippingDetail.hidden = false;
      summaryShippingDetail.className = "order-shipping-feedback is-warning";
      summaryShippingDetail.innerHTML = `${details.join("<br />")}<br /><strong>Ação sugerida:</strong> para comprar mudas fora do DF/Entorno, selecione <em>Retirada no local</em> ou remova as mudas do pedido.`;
    } else {
      summaryShippingValue.textContent = shippingNumeric > 0 ? formatBRL(shippingNumeric) : "Grátis";
      summaryShippingDetail.hidden = false;
      summaryShippingDetail.className = "order-shipping-feedback";
      summaryShippingDetail.innerHTML = `${details.join("<br />")}<br /><small>* Simulação estimada; o valor exato do frete é confirmado no WhatsApp.</small>`;
    }
  } else {
    summaryShippingValue.textContent = "A calcular";
    summaryShippingNote.textContent = "(simule pelo CEP ao lado)";
    summaryShippingDetail.hidden = true;
  }

  const knownGrandTotal = mudasSubtotalVal + (seedsSubtotalVal || 0) + shippingNumeric;
  summaryGrandTotal.textContent = formatBRL(knownGrandTotal);

  if (seedsInCart.length > 0 && seedsSubtotalVal === null) {
    summaryTotalFootnote.hidden = false;
    summaryTotalFootnote.textContent = "+ valor das sementes selecionado sob consulta (confirmado no WhatsApp).";
  } else {
    summaryTotalFootnote.hidden = true;
  }
}

async function runCepSimulation() {
  const raw = orderCepInput.value;
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 8) {
    cepStatusMsg.className = "cep-status-msg is-error";
    cepStatusMsg.textContent = "Digite um CEP completo com 8 números (ex.: 70040-010).";
    return;
  }

  calcShippingBtn.disabled = true;
  calcShippingBtn.textContent = "Calculando...";
  cepStatusMsg.className = "cep-status-msg";
  cepStatusMsg.textContent = "Consultando CEP e simulando frete...";

  try {
    const info = await lookupCepInfo(digits);
    lastCepInfo = info;
    orderCepInput.value = info.cep;

    const autoAddrParts = [info.logradouro, info.bairro, info.localidade && info.uf ? `${info.localidade} - ${info.uf}` : info.localidade || info.uf].filter(Boolean);
    if (autoAddrParts.length > 0) {
      const currentVal = contactAddressInput.value.trim();
      const cityTag = `${info.localidade} - ${info.uf}`;
      if (!currentVal || !currentVal.includes(cityTag)) {
        contactAddressInput.value = `${autoAddrParts.join(", ")} (CEP ${info.cep}) — Nº: `;
      }
    }

    renderOrderSummary();

    if (info.isDfOrEntorno) {
      cepStatusMsg.className = "cep-status-msg is-success";
      cepStatusMsg.textContent = `CEP ${info.cep} (${info.localidade}/${info.uf}) — elegível para entrega de mudas (DF/Entorno) e envio de sementes.`;
    } else {
      cepStatusMsg.className = "cep-status-msg";
      cepStatusMsg.textContent = `CEP ${info.cep} (${info.localidade}/${info.uf}) — envio pelos Correios disponível para sementes. Para mudas, somente entrega no DF/Entorno ou retirada no local.`;
    }
  } catch (err) {
    lastCepInfo = null;
    lastShippingResult = null;
    cepStatusMsg.className = "cep-status-msg is-error";
    cepStatusMsg.textContent = err.message || "Não foi possível consultar este CEP.";
    renderOrderSummary();
  } finally {
    calcShippingBtn.disabled = false;
    calcShippingBtn.textContent = "Calcular frete";
  }
}

if (orderCepInput) {
  orderCepInput.addEventListener("input", () => {
    const digits = orderCepInput.value.replace(/\D/g, "").slice(0, 8);
    orderCepInput.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
    if (digits.length === 8) {
      runCepSimulation();
    }
  });
}

if (calcShippingBtn) {
  calcShippingBtn.addEventListener("click", runCepSimulation);
}

mudaDeliveryRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    renderOrderSummary();
  });
});

if (paymentReceiptInput) {
  paymentReceiptInput.addEventListener("change", () => {
    const file = paymentReceiptInput.files && paymentReceiptInput.files[0];
    if (file) {
      attachedReceiptFile = file;
      const kb = Math.max(1, Math.round(file.size / 1024));
      receiptAttachedName.textContent = `📎 ${file.name} (${kb} KB)`;
      receiptAttachedRow.hidden = false;
      receiptFileLabel.textContent = "Trocar arquivo do comprovante";
    }
  });
}

if (removeReceiptBtn) {
  removeReceiptBtn.addEventListener("click", () => {
    attachedReceiptFile = null;
    paymentReceiptInput.value = "";
    receiptAttachedRow.hidden = true;
    receiptFileLabel.textContent = "Clique para selecionar imagem ou PDF do comprovante";
  });
}

function setOrderConfirmation(choice) {
  orderConfirmationState = choice;
  const isYes = choice === "sim";
  const isNo = choice === "nao";

  confirmOrderYesBtn.classList.toggle("is-selected-yes", isYes);
  confirmOrderYesBtn.setAttribute("aria-pressed", String(isYes));
  confirmOrderNoBtn.classList.toggle("is-selected-no", isNo);
  confirmOrderNoBtn.setAttribute("aria-pressed", String(isNo));

  orderConfirmNotice.hidden = false;
  if (isYes) {
    orderConfirmNotice.className = "confirm-feedback-msg is-ok";
    orderConfirmNotice.textContent = "Pedido confirmado! Clique abaixo para enviar no WhatsApp.";
  } else {
    orderConfirmNotice.className = "confirm-feedback-msg is-warn";
    orderConfirmNotice.textContent = "Sem problemas! Ajuste as quantidades, tamanhos ou espécies na tabela ao lado e clique em \"Sim\" quando estiver tudo certo.";
  }
}

if (confirmOrderYesBtn && confirmOrderNoBtn) {
  confirmOrderYesBtn.addEventListener("click", () => setOrderConfirmation("sim"));
  confirmOrderNoBtn.addEventListener("click", () => setOrderConfirmation("nao"));
}

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const whatsapp = document.getElementById("contactWhatsapp").value.trim();
  const cep = orderCepInput.value.trim();
  const address = contactAddressInput.value.trim();

  const mudasInCart = cart.filter((i) => i.type === "muda");
  const seedsInCart = cart.filter((i) => i.type === "semente");

  if (cart.length === 0) {
    alert("Selecione pelo menos uma muda ou semente no catálogo antes de enviar seu pedido.");
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (mudasInCart.length > 0 && lastShippingResult && lastShippingResult.mudasBlocked) {
    alert("Mudas não são enviadas pelos Correios (apenas entrega no DF e Entorno ou retirada no local). Selecione 'Retirada no local' ou ajuste os itens do pedido.");
    return;
  }

  if (orderConfirmationState !== "sim") {
    orderConfirmNotice.hidden = false;
    orderConfirmNotice.className = "confirm-feedback-msg is-warn";
    orderConfirmNotice.textContent = "Por favor, confirme que seu pedido está correto clicando em \"Sim, está correto\" antes de enviar.";
    document.getElementById("orderConfirmBox").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const sections = [];
  sections.push(`Olá! Novo pedido pelo site *Planta que Cresce*:`);
  sections.push(
    `*DADOS DO CLIENTE*\n• Nome: ${name}\n• E-mail: ${email}\n• WhatsApp: ${whatsapp}\n• CEP: ${cep}\n• Endereço: ${address}`
  );

  if (seedsInCart.length > 0) {
    const seedLines = seedsInCart.map(
      (i) => `• ${i.name} (${i.scientific}) — Qtd: ${i.qty} | Unit.: ${formatBRL(getCartItemUnitPrice(i))}`
    );
    sections.push(`*SEMENTES*\n${seedLines.join("\n")}`);
  }

  if (mudasInCart.length > 0) {
    const mudaLines = mudasInCart.map((i) => {
      const sz = getMudaSizeOption(i.sizeKey);
      return `• ${i.name} — Tamanho: ${sz.label} | Qtd: ${i.qty} | Unit.: ${formatBRL(sz.price)} | Total: ${formatBRL(sz.price * i.qty)}`;
    });
    const modeLabel =
      getSelectedMudaDeliveryMode() === "retirada"
        ? "Retirada no local (Grátis)"
        : "Entrega regional (DF e Entorno)";
    sections.push(`*MUDAS* (${modeLabel})\n${mudaLines.join("\n")}`);
  }

  const mudasSubtotal = mudasInCart.reduce(
    (s, i) => s + getMudaSizeOption(i.sizeKey).price * i.qty,
    0
  );
  const shippingCost = lastShippingResult ? lastShippingResult.totalShipping : 0;
  const totalEstimado = mudasSubtotal + shippingCost;

  const shippingSummary =
    mudasInCart.length > 0 && seedsInCart.length === 0 && getSelectedMudaDeliveryMode() === "retirada"
      ? "Grátis (Retirada no local — DF)"
      : lastShippingResult
        ? `${formatBRL(shippingCost)} (${lastShippingResult.cepInfo.localidade}/${lastShippingResult.cepInfo.uf} — simulado)`
        : "A confirmar pelo CEP";

  const receiptLine = attachedReceiptFile
    ? `• Comprovante anexado pelo cliente: ${attachedReceiptFile.name} (enviando arquivo nesta conversa)`
    : "• Comprovante de pagamento: não anexado";

  sections.push(
    `*RESUMO*\n• Subtotal Mudas: ${formatBRL(mudasSubtotal)}\n• Frete estimado: ${shippingSummary}\n• Total estimado: ${formatBRL(totalEstimado)}${seedsInCart.length > 0 ? " (+ sementes sob consulta)" : ""}\n• Pedido conferido e confirmado: Sim\n${receiptLine}`
  );

  openDirectWhatsapp(sections.join("\n\n"));
});

document.getElementById("seoToggle").addEventListener("click", () => {
  const content = document.getElementById("seoContent");
  const toggle = document.getElementById("seoToggle");
  const isHidden = content.hidden;
  content.hidden = !isHidden;
  toggle.setAttribute("aria-expanded", String(isHidden));
});

document.getElementById("footerQuickSendBtn").addEventListener("click", () => {
  const input = document.getElementById("footerQuickMsg");
  const text = input.value.trim();
  if (text) {
    openDirectWhatsapp(`Olá! Vim pelo site *Planta que Cresce*: ${text}`);
  } else {
    openDirectWhatsapp();
  }
});

document.getElementById("menuToggle").addEventListener("click", () => {
  const navBar = document.querySelector(".header-nav-bar");
  const isOpen = navBar.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

// Destaque dinâmico no menu conforme a seção visível
const navTargetLinks = document.querySelectorAll(".nav-primary a[data-nav-target]");
const trackedSections = [
  { id: "inicio", el: document.getElementById("inicio") },
  { id: "servicos", el: document.getElementById("servicos") },
  { id: "catalogo", el: document.getElementById("catalogo") },
  { id: "contato", el: document.getElementById("contato") }
].filter((s) => Boolean(s.el));

function updateActiveNav() {
  const headerEl = document.querySelector(".site-header");
  const offset = (headerEl ? headerEl.offsetHeight : 120) + 60;
  const scrollPos = window.scrollY + offset;

  let currentSection = "inicio";
  for (const sec of trackedSections) {
    const top = sec.el.offsetTop;
    const bottom = top + sec.el.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      currentSection = sec.id;
      break;
    }
  }

  let activeTarget = "inicio";
  if (currentSection === "servicos") activeTarget = "servicos";
  else if (currentSection === "contato") activeTarget = "contato";
  else if (currentSection === "catalogo") activeTarget = activeTab === "sementes" ? "sementes" : "mudas";

  navTargetLinks.forEach((link) => {
    link.classList.toggle("nav-active", link.dataset.navTarget === activeTarget);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("resize", updateActiveNav, { passive: true });

// Inicialização
renderProducts();
renderServices();
updateBadges();
renderOrderSummary();
updateActiveNav();
