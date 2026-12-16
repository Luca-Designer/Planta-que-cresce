// Página dedicada de Conferência de Pedido, Frete por CEP e Envio (pedido.html)
let cart = loadStoredCart();
let wishlist = loadStoredWishlist();
let drawerMode = "cart";
let lastCepInfo = null;
let lastShippingResult = null;
let orderConfirmationState = null; // "sim" | "nao" | null
let attachedReceiptFile = null;

// Elementos do resumo e formulário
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
const orderAddressInput = document.getElementById("orderAddress");
const mudaDeliveryRadios = document.querySelectorAll('input[name="mudaDeliveryMode"]');

const paymentReceiptInput = document.getElementById("paymentReceiptInput");
const receiptFileLabel = document.getElementById("receiptFileLabel");
const receiptAttachedRow = document.getElementById("receiptAttachedRow");
const receiptAttachedName = document.getElementById("receiptAttachedName");
const removeReceiptBtn = document.getElementById("removeReceiptBtn");

const confirmOrderYesBtn = document.getElementById("confirmOrderYesBtn");
const confirmOrderNoBtn = document.getElementById("confirmOrderNoBtn");
const orderConfirmNotice = document.getElementById("orderConfirmNotice");

// Drawer compartilhado
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerTitle = document.getElementById("drawerTitle");
const drawerBody = document.getElementById("drawerBody");
const drawerFooter = document.getElementById("drawerFooter");
const cartTotalQtyEl = document.getElementById("cartTotalQty");

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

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
  renderOrderSummary();
  renderDrawer();
}

function changeQty(cartKey, delta) {
  const item = cart.find((i) => i.cartKey === cartKey || i.id === cartKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.cartKey !== item.cartKey);
  saveStoredCart(cart);
  updateBadges();
  renderOrderSummary();
  if (cartDrawer.classList.contains("open")) renderDrawer();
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
  renderOrderSummary();
  if (cartDrawer.classList.contains("open")) renderDrawer();
}

function removeFromCart(cartKey) {
  cart = cart.filter((i) => i.cartKey !== cartKey && i.id !== cartKey);
  saveStoredCart(cart);
  updateBadges();
  renderOrderSummary();
  if (cartDrawer.classList.contains("open")) renderDrawer();
}

function toggleWishlist(itemId) {
  if (wishlist.includes(itemId)) {
    wishlist = wishlist.filter((id) => id !== itemId);
  } else {
    wishlist.push(itemId);
  }
  saveStoredWishlist(wishlist);
  updateBadges();
  if (cartDrawer.classList.contains("open") && drawerMode === "wishlist") {
    renderDrawer();
  }
}

function updateBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;
  wishlistCount.textContent = wishlist.length;
  cartTotalQtyEl.textContent = `${totalQty} ${totalQty === 1 ? "item" : "itens"}`;
}

function renderOrderSummary() {
  const seedsInCart = cart.filter((i) => i.type === "semente");
  const mudasInCart = cart.filter((i) => i.type === "muda");

  // Tabela SEMENTES
  if (seedsInCart.length === 0) {
    orderSeedsTbody.innerHTML = `
      <tr>
        <td colspan="4" class="order-table-empty">
          Nenhuma semente selecionada ainda. <a href="catalogo.html?tipo=sementes" class="order-add-more-link">Selecionar sementes</a>.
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

  // Tabela MUDAS
  if (mudasInCart.length === 0) {
    orderMudasTbody.innerHTML = `
      <tr>
        <td colspan="5" class="order-table-empty">
          Nenhuma muda selecionada ainda. <a href="catalogo.html?tipo=mudas" class="order-add-more-link">Selecionar mudas</a>.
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
  const digits = orderCepInput.value.replace(/\D/g, "");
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

    const autoAddrParts = [
      info.logradouro,
      info.bairro,
      info.localidade && info.uf ? `${info.localidade} - ${info.uf}` : info.localidade || info.uf
    ].filter(Boolean);
    if (autoAddrParts.length > 0) {
      const currentVal = orderAddressInput.value.trim();
      const cityTag = `${info.localidade} - ${info.uf}`;
      if (!currentVal || !currentVal.includes(cityTag)) {
        orderAddressInput.value = `${autoAddrParts.join(", ")} (CEP ${info.cep}) — Nº: `;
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
  const msg = customText || "Olá! Vim pela página de pedido da *Planta que Cresce* e gostaria de falar sobre mudas ou sementes.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

// Eventos
orderCepInput.addEventListener("input", () => {
  const digits = orderCepInput.value.replace(/\D/g, "").slice(0, 8);
  orderCepInput.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  if (digits.length === 8) runCepSimulation();
});

calcShippingBtn.addEventListener("click", runCepSimulation);

mudaDeliveryRadios.forEach((radio) => {
  radio.addEventListener("change", renderOrderSummary);
});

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

removeReceiptBtn.addEventListener("click", () => {
  attachedReceiptFile = null;
  paymentReceiptInput.value = "";
  receiptAttachedRow.hidden = true;
  receiptFileLabel.textContent = "Clique para selecionar imagem ou PDF do comprovante";
});

confirmOrderYesBtn.addEventListener("click", () => setOrderConfirmation("sim"));
confirmOrderNoBtn.addEventListener("click", () => setOrderConfirmation("nao"));

document.getElementById("orderCheckoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("orderName").value.trim();
  const email = document.getElementById("orderEmail").value.trim();
  const whatsapp = document.getElementById("orderWhatsapp").value.trim();
  const cep = orderCepInput.value.trim();
  const address = orderAddressInput.value.trim();

  const mudasInCart = cart.filter((i) => i.type === "muda");
  const seedsInCart = cart.filter((i) => i.type === "semente");

  if (cart.length === 0) {
    alert("Selecione pelo menos uma muda ou semente no catálogo antes de enviar seu pedido.");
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

document.getElementById("openCartBtn").addEventListener("click", () => openDrawer("cart"));
document.getElementById("openWishlistBtn").addEventListener("click", () => openDrawer("wishlist"));
document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
document.getElementById("drawerCloseToReviewBtn").addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

document.getElementById("footerQuickSendBtn").addEventListener("click", () => {
  const input = document.getElementById("footerQuickMsg");
  const text = input.value.trim();
  if (text) openDirectWhatsapp(`Olá! Vim pelo site *Planta que Cresce*: ${text}`);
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
renderOrderSummary();
