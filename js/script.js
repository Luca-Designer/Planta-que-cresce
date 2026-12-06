// Substitua pelo número real do seu WhatsApp com DDD (ex.: 5562999999999)
const WHATSAPP_NUMBER = "5500000000000";

// Lista de Sementes (38 espécies — fotos reais de frutos/sementes)
const seedsList = [
  { name: "Angico", scientific: "Anadenanthera colubrina", image: "img/especies/angico-semente.jpg" },
  { name: "Angelim-bravo", scientific: "Andira vermifuga", image: "img/especies/angelim-bravo-semente.jpg" },
  { name: "Angelim-da-mata", scientific: "Andira fraxinifolia", image: "img/especies/angelim-da-mata-semente.jpg" },
  { name: "Angelim-do-cerrado", scientific: "Vatairea macrocarpa", image: "img/especies/angelim-do-cerrado-semente.jpg" },
  { name: "Araticum", scientific: "Annona crassiflora", image: "img/especies/araticum-semente.jpg" },
  { name: "Aroeira", scientific: "Myracrodruon urundeuva", image: "img/especies/aroeira-semente.jpg" },
  { name: "Assa-peixe", scientific: "Vernonanthura polyanthes", image: "img/especies/assa-peixe-semente.jpg" },
  { name: "Bacupari", scientific: "Salacia elliptica", image: "img/especies/bacupari-semente.jpg" },
  { name: "Baru", scientific: "Dipteryx alata", image: "img/especies/baru-semente.jpg" },
  { name: "Cagaita", scientific: "Eugenia dysenterica", image: "img/especies/cagaita-semente.jpg" },
  { name: "Cajuzinho-do-cerrado", scientific: "Anacardium humile", image: "img/especies/cajuzinho-do-cerrado-semente.jpg" },
  { name: "Cajueiro", scientific: "Anacardium occidentale", image: "img/especies/cajueiro-semente.jpg" },
  { name: "Capitão-da-mata", scientific: "Terminalia argentea", image: "img/especies/capitao-da-mata-semente.jpg" },
  { name: "Capitão-do-cerrado", scientific: "Terminalia fagifolia", image: "img/especies/capitao-do-cerrado-semente.jpg" },
  { name: "Carobinha", scientific: "Jacaranda ulei", image: "img/especies/carobinha-semente.jpg" },
  { name: "Caroba", scientific: "Jacaranda brasiliana", image: "img/especies/caroba-semente.jpg" },
  { name: "Carvoeiro", scientific: "Tachigali vulgaris", image: "img/especies/carvoeiro-semente.jpg" },
  { name: "Chichá", scientific: "Sterculia striata", image: "img/especies/chicha-semente.jpg" },
  { name: "Copaíba", scientific: "Copaifera langsdorffii", image: "img/especies/copaiba-semente.jpg" },
  { name: "Faveira", scientific: "Dimorphandra mollis", image: "img/especies/faveira-semente.jpg" },
  { name: "Fedegosão", scientific: "Senna alata", image: "img/especies/fedegosao-semente.jpg" },
  { name: "Farinha-seca", scientific: "Albizia niopoides", image: "img/especies/farinha-seca-semente.jpg" },
  { name: "Gonçalo-alves", scientific: "Astronium fraxinifolium", image: "img/especies/goncalo-alves-semente.jpg" },
  { name: "Ipê-amarelo", scientific: "Handroanthus ochraceus", image: "img/especies/ipe-amarelo-semente.jpg" },
  { name: "Ipê-caraíba", scientific: "Tabebuia aurea", image: "img/especies/ipe-caraiba-semente.jpg" },
  { name: "Ipê-roxo", scientific: "Handroanthus impetiginosus", image: "img/especies/ipe-roxo-semente.jpg" },
  { name: "Jatobá-da-mata", scientific: "Hymenaea courbaril", image: "img/especies/jatoba-da-mata-semente.jpg" },
  { name: "Jenipapo", scientific: "Genipa americana", image: "img/especies/jenipapo-semente.jpg" },
  { name: "Lobeira", scientific: "Solanum lycocarpum", image: "img/especies/lobeira-semente.jpg" },
  { name: "Macaúba", scientific: "Acrocomia aculeata", image: "img/especies/macauba-semente.jpg" },
  { name: "Mirindiba", scientific: "Buchenavia tomentosa", image: "img/especies/mirindiba-semente.jpg" },
  { name: "Mutamba", scientific: "Guazuma ulmifolia", image: "img/especies/mutamba-semente.jpg" },
  { name: "Pacari", scientific: "Lafoensia pacari", image: "img/especies/pacari-semente.jpg" },
  { name: "Pau-de-leite", scientific: "Himatanthus obovatus", image: "img/especies/pau-de-leite-semente.jpg" },
  { name: "Pau-santo", scientific: "Kielmeyera coriacea", image: "img/especies/pau-santo-semente.jpg" },
  { name: "Pau-terra", scientific: "Qualea grandiflora", image: "img/especies/pau-terra-semente.jpg" },
  { name: "Pequi", scientific: "Caryocar brasiliense", image: "img/especies/pequi-semente.jpg" },
  { name: "Tamboril-da-mata", scientific: "Enterolobium contortisiliquum", image: "img/especies/tamboril-da-mata-semente.jpg" }
].map((item, idx) => ({ ...item, id: `semente-${idx + 1}`, type: "semente", typeLabel: "Semente" }));

// Lista de Mudas (19 espécies — fotos reais de plantas/espécies do Cerrado)
const seedlingsList = [
  { name: "Angico", scientific: "Anadenanthera colubrina", featured: false, image: "img/especies/angico.jpg" },
  { name: "Aroeira", scientific: "Myracrodruon urundeuva", featured: false, image: "img/especies/aroeira.jpg" },
  { name: "Baru", scientific: "Dipteryx alata", featured: true, image: "img/especies/baru.jpg" },
  { name: "Cagaita", scientific: "Eugenia dysenterica", featured: true, image: "img/especies/cagaita.jpg" },
  { name: "Carobinha", scientific: "Jacaranda ulei", featured: false, image: "img/especies/carobinha.jpg" },
  { name: "Caroba", scientific: "Jacaranda brasiliana", featured: false, image: "img/especies/caroba.jpg" },
  { name: "Chichá", scientific: "Sterculia striata", featured: false, image: "img/especies/chicha.jpg" },
  { name: "Copaíba", scientific: "Copaifera langsdorffii", featured: false, image: "img/especies/copaiba.jpg" },
  { name: "Gonçalo-alves", scientific: "Astronium fraxinifolium", featured: false, image: "img/especies/goncalo-alves.jpg" },
  { name: "Ipê-amarelo", scientific: "Handroanthus ochraceus", featured: true, image: "img/especies/ipe-amarelo.jpg" },
  { name: "Ipê-caraíba", scientific: "Tabebuia aurea", featured: false, image: "img/especies/ipe-caraiba.jpg" },
  { name: "Ipê-roxo", scientific: "Handroanthus impetiginosus", featured: false, image: "img/especies/ipe-roxo.jpg" },
  { name: "Ipê-branco", scientific: "Tabebuia roseo-alba", featured: false, image: "img/especies/ipe-branco.jpg" },
  { name: "Jenipapo", scientific: "Genipa americana", featured: false, image: "img/especies/jenipapo.jpg" },
  { name: "Mirindiba", scientific: "Buchenavia tomentosa", featured: false, image: "img/especies/mirindiba.jpg" },
  { name: "Mutamba", scientific: "Guazuma ulmifolia", featured: false, image: "img/especies/mutamba.jpg" },
  { name: "Pacari", scientific: "Lafoensia pacari", featured: false, image: "img/especies/pacari.jpg" },
  { name: "Pequi", scientific: "Caryocar brasiliense", featured: true, image: "img/especies/pequi.jpg" },
  { name: "Tamboril-da-mata", scientific: "Enterolobium contortisiliquum", featured: false, image: "img/especies/tamboril-da-mata.jpg" }
].map((item, idx) => ({ ...item, id: `muda-${idx + 1}`, type: "muda", typeLabel: "Muda" }));

const allItems = [...seedlingsList, ...seedsList];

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
let cart = [];
let wishlist = [];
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
const headerSearchInput = document.getElementById("headerSearchInput");
const headerSearchBtn = document.getElementById("headerSearchBtn");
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

function renderProducts(options = {}) {
  const { resetCarousel = true } = options;
  const source = activeTab === "mudas" ? seedlingsList : seedsList;
  const query = searchQuery.toLowerCase().trim();

  const filtered = source.filter((item) => {
    const text = `${item.name} ${item.scientific}`.toLowerCase();
    return text.includes(query);
  });

  // Exibe primeiro as espécies com foto para compor a vitrine ao lado do carrossel
  const ordered = [
    ...filtered.filter((item) => Boolean(item.image)),
    ...filtered.filter((item) => !item.image)
  ];

  const isExpanded = showAllCatalog || query.length > 0;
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
  catalogMoreActions.hidden = query.length > 0;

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
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === tab));
  renderProducts();
  document.querySelector(".header-nav-bar").classList.remove("open");
}

function handleViewAllClick(targetTab) {
  searchQuery = "";
  headerSearchInput.value = "";
  const tabChanged = activeTab !== targetTab;
  if (!tabChanged && showAllCatalog) {
    showAllCatalog = false;
  } else {
    activeTab = targetTab;
    showAllCatalog = true;
  }
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === activeTab));
  renderProducts({ resetCarousel: tabChanged });
}

function toggleWishlist(itemId) {
  if (wishlist.includes(itemId)) {
    wishlist = wishlist.filter((id) => id !== itemId);
  } else {
    wishlist.push(itemId);
  }
  wishlistCount.textContent = wishlist.length;
  renderProducts({ resetCarousel: false });
  if (cartDrawer.classList.contains("open") && drawerMode === "wishlist") {
    renderDrawer();
  }
}

function addToCartById(itemId) {
  const item = allItems.find((p) => p.id === itemId);
  if (!item) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });

  updateBadges();
  openDrawer("cart");
}

function addToCart(type, name) {
  const item = allItems.find((p) => p.type === type && p.name === name);
  if (item) addToCartById(item.id);
}

function changeQty(itemId, delta) {
  const item = cart.find((i) => i.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== itemId);
  updateBadges();
  renderDrawer();
}

function removeFromCart(itemId) {
  cart = cart.filter((i) => i.id !== itemId);
  updateBadges();
  renderDrawer();
}

function updateBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;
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
    .map(
      (item) => `
      <div class="drawer-item">
        <div class="drawer-thumb">${item.image ? `<img src="${item.image}" alt="${item.name}" />` : item.type === "muda" ? "🌱" : "🌾"}</div>
        <div class="drawer-item-info">
          <h4>${item.name} (${item.typeLabel})</h4>
          <small>${item.scientific}</small>
          <div class="drawer-qty">
            <button class="qty-btn" onclick="changeQty('${item.id}', -1)" aria-label="Diminuir">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}', 1)" aria-label="Aumentar">+</button>
            <button class="remove-link" onclick="removeFromCart('${item.id}')">Remover</button>
          </div>
        </div>
      </div>
    `
    )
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
    renderProducts();
  });
});

viewAllMudasBtn.addEventListener("click", () => handleViewAllClick("mudas"));
viewAllSementesBtn.addEventListener("click", () => handleViewAllClick("sementes"));

function handleHeaderSearch() {
  searchQuery = headerSearchInput.value;
  renderProducts();
}

headerSearchInput.addEventListener("input", handleHeaderSearch);
headerSearchBtn.addEventListener("click", () => {
  handleHeaderSearch();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
});
headerSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleHeaderSearch();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  }
});

document.getElementById("openCartBtn").addEventListener("click", () => openDrawer("cart"));
document.getElementById("openWishlistBtn").addEventListener("click", () => openDrawer("wishlist"));
document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

document.getElementById("checkoutWhatsappBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Adicione pelo menos um item à sua lista antes de enviar o orçamento.");
    return;
  }
  const lines = cart.map(
    (item) => `• ${item.qty}x ${item.typeLabel} de ${item.name} (${item.scientific})`
  );
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const msg = `Olá! Gostaria de solicitar um orçamento no site *Planta que Cresce*:\n\n${lines.join("\n")}\n\n*Total:* ${total} ${total === 1 ? "item" : "itens"}`;
  openDirectWhatsapp(msg);
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const topic = document.getElementById("contactTopic").value;
  const message = document.getElementById("contactMessage").value.trim();
  const fullMsg = `Olá! Meu nome é *${name}* e vim pelo site *Planta que Cresce*.\n\n*Assunto:* ${topic}\n*Mensagem:* ${message}`;
  openDirectWhatsapp(fullMsg);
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

// Inicialização
renderProducts();
renderServices();
updateBadges();
