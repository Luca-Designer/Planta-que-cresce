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
    updateSearchClearVisibility();
    renderProducts();
  });
});

viewAllMudasBtn.addEventListener("click", () => handleViewAllClick("mudas"));
viewAllSementesBtn.addEventListener("click", () => handleViewAllClick("sementes"));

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
