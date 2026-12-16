// Página dedicada de Catálogo Completo (Mudas e Sementes)
const urlParams = new URLSearchParams(window.location.search);
let activeType = urlParams.get("tipo") === "sementes" ? "sementes" : "mudas";
let dirSearchQuery = urlParams.get("busca") || "";
let activeLetter = "ALL";
let cart = loadStoredCart();
let wishlist = loadStoredWishlist();
let drawerMode = "cart";

// Elementos
const dirPageHeading = document.getElementById("dirPageHeading");
const dirPageSubtitle = document.getElementById("dirPageSubtitle");
const dirBreadcrumbLabel = document.getElementById("dirBreadcrumbLabel");
const directoryCountLabel = document.getElementById("directoryCountLabel");
const directoryGrid = document.getElementById("directoryGrid");
const directoryEmptyState = document.getElementById("directoryEmptyState");
const directoryAlphaBar = document.getElementById("directoryAlphaBar");
const directorySearchInput = document.getElementById("directorySearchInput");
const directorySearchClearBtn = document.getElementById("directorySearchClearBtn");
const directorySearchBtn = document.getElementById("directorySearchBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const emptyResetFiltersBtn = document.getElementById("emptyResetFiltersBtn");
const switchButtons = document.querySelectorAll(".dir-switch-btn");
const navDirLinks = document.querySelectorAll("[data-dir-nav]");

// Modal
const speciesModalOverlay = document.getElementById("speciesModalOverlay");
const speciesModalBody = document.getElementById("speciesModalBody");
const speciesModalClose = document.getElementById("speciesModalClose");

// Drawer compartilhado
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerTitle = document.getElementById("drawerTitle");
const drawerBody = document.getElementById("drawerBody");
const drawerFooter = document.getElementById("drawerFooter");
const cartTotalQtyEl = document.getElementById("cartTotalQty");

function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getInitialLetter(name) {
  const norm = normalizeText(name);
  return norm ? norm[0].toUpperCase() : "";
}

function getActiveSource() {
  return activeType === "sementes" ? seedsList : seedlingsList;
}

function hasAnyFilterActive() {
  return dirSearchQuery.trim().length > 0 || activeLetter !== "ALL";
}

function updateHeaderAndUrl() {
  const isSeeds = activeType === "sementes";
  document.title = isSeeds
    ? "Catálogo de Sementes — Planta que Cresce"
    : "Catálogo de Mudas — Planta que Cresce";

  dirBreadcrumbLabel.textContent = isSeeds ? "Catálogo de Sementes" : "Catálogo de Mudas";
  dirPageHeading.innerHTML = isSeeds
    ? "Catálogo completo de <em>sementes</em>"
    : "Catálogo completo de <em>mudas</em>";
  dirPageSubtitle.textContent = isSeeds
    ? "Explore todas as 38 espécies em sementes nativas do Cerrado com fotos reais, ficha técnica e adição direta ao orçamento."
    : "Explore todas as 19 espécies em mudas nativas do Cerrado com fotos reais, ficha técnica e adição direta ao orçamento.";

  switchButtons.forEach((btn) => {
    const isActive = btn.dataset.type === activeType;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  navDirLinks.forEach((link) => {
    link.classList.toggle("nav-active", link.dataset.dirNav === activeType);
  });

  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.set("tipo", activeType);
  if (dirSearchQuery.trim()) nextUrl.searchParams.set("busca", dirSearchQuery.trim());
  else nextUrl.searchParams.delete("busca");
  window.history.replaceState({}, "", nextUrl.toString());
}

function renderAlphaBar() {
  const source = getActiveSource();
  const letters = Array.from(new Set(source.map((item) => getInitialLetter(item.name)))).sort((a, b) =>
    a.localeCompare(b, "pt-BR")
  );

  if (activeLetter !== "ALL" && !letters.includes(activeLetter)) {
    activeLetter = "ALL";
  }

  directoryAlphaBar.innerHTML = [
    `<button type="button" class="alpha-pill ${activeLetter === "ALL" ? "active" : ""}" data-letter="ALL">Todas</button>`,
    ...letters.map(
      (letter) =>
        `<button type="button" class="alpha-pill ${activeLetter === letter ? "active" : ""}" data-letter="${letter}">${letter}</button>`
    )
  ].join("");

  directoryAlphaBar.querySelectorAll(".alpha-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLetter = btn.dataset.letter;
      renderDirectory();
    });
  });
}

function getFilteredSpecies() {
  const source = getActiveSource();
  const qNorm = normalizeText(dirSearchQuery);

  return source
    .filter((item) => {
      if (qNorm) {
        const hay = normalizeText(`${item.name} ${item.scientific}`);
        if (!hay.includes(qNorm)) return false;
      }

      if (activeLetter !== "ALL" && getInitialLetter(item.name) !== activeLetter) {
        return false;
      }

      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

function buildDirectoryCard(item) {
  const isFav = wishlist.includes(item.id);
  return `
    <article class="directory-item-card" data-item-id="${item.id}">
      <div class="directory-item-photo" onclick="openSpeciesModal('${item.id}')">
        <img src="${item.image}" alt="${item.typeLabel} de ${item.name}" loading="lazy" />
        <button
          type="button"
          class="directory-fav-btn ${isFav ? "active" : ""}"
          onclick="event.stopPropagation(); toggleWishlist('${item.id}')"
          aria-label="Favoritar ${item.name}"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="directory-item-info">
        <h3 class="directory-item-name" onclick="openSpeciesModal('${item.id}')">${item.name}</h3>
        <div class="directory-item-sci">${item.scientific}</div>

        <div class="directory-item-specs">
          <span><strong>Utilização:</strong> ${item.utilizacao.join(", ")}</span>
          <span><strong>Classificação:</strong> ${item.classificacao.join(", ")}</span>
          <span><strong>Porte:</strong> ${item.porte}</span>
        </div>

        <div class="directory-item-footer">
          <span class="directory-type-tag ${item.type === "semente" ? "seed" : ""}">${item.typeLabel}</span>
          <button
            type="button"
            class="directory-add-btn"
            onclick="addToCartById('${item.id}')"
            aria-label="Adicionar ${item.typeLabel} de ${item.name} ao orçamento"
          >
            + Orçar
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderDirectory() {
  updateHeaderAndUrl();
  renderAlphaBar();

  const source = getActiveSource();
  const filtered = getFilteredSpecies();
  const unitLabel = activeType === "sementes" ? "sementes" : "mudas";

  directoryCountLabel.textContent = `Exibindo ${filtered.length} de ${source.length} ${unitLabel}`;
  resetFiltersBtn.hidden = !hasAnyFilterActive();
  directorySearchClearBtn.hidden = dirSearchQuery.length === 0;

  if (filtered.length === 0) {
    directoryGrid.innerHTML = "";
    directoryEmptyState.hidden = false;
    return;
  }

  directoryEmptyState.hidden = true;
  directoryGrid.innerHTML = filtered.map(buildDirectoryCard).join("");
}

function resetAllFilters() {
  dirSearchQuery = "";
  directorySearchInput.value = "";
  activeLetter = "ALL";
  renderDirectory();
}

// Modal de detalhes da espécie
function openSpeciesModal(itemId) {
  const item = allItems.find((p) => p.id === itemId);
  if (!item) return;

  const sameMuda = seedlingsList.find((p) => p.name === item.name);
  const sameSemente = seedsList.find((p) => p.name === item.name);

  const actionBtns = [];
  if (sameMuda) {
    actionBtns.push(
      `<button type="button" class="pill-btn ${item.type === "muda" ? "pill-dark-solid" : "pill-dark-outline"}" onclick="addToCartById('${sameMuda.id}'); closeSpeciesModal();">Orçar muda</button>`
    );
  }
  if (sameSemente) {
    actionBtns.push(
      `<button type="button" class="pill-btn ${item.type === "semente" ? "pill-dark-solid" : "pill-terracotta-outline"}" onclick="addToCartById('${sameSemente.id}'); closeSpeciesModal();">Orçar semente</button>`
    );
  }

  speciesModalBody.innerHTML = `
    <div class="species-modal-grid">
      <div class="species-modal-media">
        <img src="${item.image}" alt="${item.typeLabel} de ${item.name}" />
      </div>
      <div class="species-modal-content">
        <span class="directory-type-tag ${item.type === "semente" ? "seed" : ""}" style="align-self:flex-start;">
          ${item.typeLabel} nativa do Cerrado
        </span>
        <h2 id="speciesModalTitle">${item.name}</h2>
        <div class="species-modal-sci">${item.scientific}</div>
        <div class="species-modal-specs">
          <div><strong>Utilização:</strong> ${item.utilizacao.join(", ")}</div>
          <div><strong>Classificação:</strong> ${item.classificacao.join(", ")}</div>
          <div><strong>Porte:</strong> ${item.porte}</div>
        </div>
        <div class="species-modal-actions">
          ${actionBtns.join("")}
        </div>
      </div>
    </div>
  `;

  speciesModalOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSpeciesModal() {
  speciesModalOverlay.hidden = true;
  document.body.style.overflow = "";
}

// Favoritos e Lista de Orçamento (sincronizados com index.html)
function toggleWishlist(itemId) {
  if (wishlist.includes(itemId)) {
    wishlist = wishlist.filter((id) => id !== itemId);
  } else {
    wishlist.push(itemId);
  }
  saveStoredWishlist(wishlist);
  updateBadges();
  renderDirectory();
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
  openDrawer("cart");
}

function changeQty(cartKey, delta) {
  const item = cart.find((i) => i.cartKey === cartKey || i.id === cartKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.cartKey !== item.cartKey);
  saveStoredCart(cart);
  updateBadges();
  renderDrawer();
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
}

function removeFromCart(cartKey) {
  cart = cart.filter((i) => i.cartKey !== cartKey && i.id !== cartKey);
  saveStoredCart(cart);
  updateBadges();
  renderDrawer();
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
          <div class="drawer-thumb"><img src="${item.image}" alt="${item.name}" /></div>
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
        <div class="drawer-thumb"><img src="${item.image}" alt="${item.name}" /></div>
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

function openDirectWhatsapp(customText) {
  const msg = customText || "Olá! Vim pelo catálogo da *Planta que Cresce* e gostaria de falar sobre mudas ou sementes.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

// Eventos
switchButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.type === activeType) return;
    activeType = btn.dataset.type;
    activeLetter = "ALL";
    renderDirectory();
  });
});

navDirLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    activeType = link.dataset.dirNav;
    activeLetter = "ALL";
    renderDirectory();
    document.querySelector(".header-nav-bar").classList.remove("open");
  });
});

directorySearchInput.value = dirSearchQuery;
directorySearchInput.addEventListener("input", () => {
  dirSearchQuery = directorySearchInput.value;
  renderDirectory();
});

directorySearchClearBtn.addEventListener("click", () => {
  dirSearchQuery = "";
  directorySearchInput.value = "";
  directorySearchInput.focus();
  renderDirectory();
});

directorySearchBtn.addEventListener("click", () => {
  dirSearchQuery = directorySearchInput.value;
  renderDirectory();
});

resetFiltersBtn.addEventListener("click", resetAllFilters);
emptyResetFiltersBtn.addEventListener("click", resetAllFilters);

speciesModalClose.addEventListener("click", closeSpeciesModal);
speciesModalOverlay.addEventListener("click", (e) => {
  if (e.target === speciesModalOverlay) closeSpeciesModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !speciesModalOverlay.hidden) closeSpeciesModal();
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
  const lines = cart.map((item) => {
    if (item.type === "muda") {
      const sz = getMudaSizeOption(item.sizeKey);
      return `• ${item.qty}x Muda de ${item.name} (${sz.label}) — ${formatBRL(sz.price)}/un = ${formatBRL(sz.price * item.qty)}`;
    }
    return `• ${item.qty}x Semente de ${item.name} (${item.scientific}) — sob consulta`;
  });
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const msg = `Olá! Gostaria de solicitar um orçamento no site *Planta que Cresce*:\n\n${lines.join("\n")}\n\n*Total de itens:* ${total}`;
  openDirectWhatsapp(msg);
});

document.getElementById("footerQuickSendBtn").addEventListener("click", () => {
  const input = document.getElementById("footerQuickMsg");
  const text = input.value.trim();
  if (text) openDirectWhatsapp(`Olá! Vim pelo catálogo *Planta que Cresce*: ${text}`);
  else openDirectWhatsapp();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  const navBar = document.querySelector(".header-nav-bar");
  const isOpen = navBar.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

// Inicialização
updateBadges();
renderDirectory();
