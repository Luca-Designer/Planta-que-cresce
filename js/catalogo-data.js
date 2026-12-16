// Substitua pelo número real do seu WhatsApp com DDD (ex.: 5562999999999)
const WHATSAPP_NUMBER = "5500000000000";

// Metadados botânicos por espécie para filtros de Utilização, Classificação e Porte
const SPECIES_TRAITS = {
  "Angico": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Potencial Madeireiro", "Medicinal"], porte: "Grande" },
  "Angelim-bravo": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Médio" },
  "Angelim-da-mata": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Potencial Madeireiro"], porte: "Médio" },
  "Angelim-do-cerrado": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Ornamental", "Potencial Madeireiro", "Medicinal"], porte: "Médio" },
  "Araticum": { utilizacao: ["Reflorestamento"], classificacao: ["Frutífera", "Medicinal"], porte: "Médio" },
  "Aroeira": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Potencial Madeireiro", "Medicinal"], porte: "Grande" },
  "Assa-peixe": { utilizacao: ["Reflorestamento"], classificacao: ["Medicinal"], porte: "Pequeno" },
  "Bacupari": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Ornamental"], porte: "Pequeno" },
  "Baru": { utilizacao: ["Reflorestamento", "Arborização Urbana", "Madeireiro / Energético"], classificacao: ["Frutífera", "Ornamental", "Potencial Madeireiro"], porte: "Grande" },
  "Cagaita": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Ornamental", "Medicinal"], porte: "Médio" },
  "Cajuzinho-do-cerrado": { utilizacao: ["Reflorestamento"], classificacao: ["Frutífera", "Medicinal"], porte: "Pequeno" },
  "Cajueiro": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Medicinal"], porte: "Médio" },
  "Capitão-da-mata": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Potencial Madeireiro", "Ornamental"], porte: "Grande" },
  "Capitão-do-cerrado": { utilizacao: ["Reflorestamento"], classificacao: ["Ornamental", "Medicinal"], porte: "Médio" },
  "Carobinha": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Pequeno" },
  "Caroba": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Médio" },
  "Carvoeiro": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Potencial Madeireiro"], porte: "Grande" },
  "Chichá": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Ornamental"], porte: "Grande" },
  "Copaíba": { utilizacao: ["Reflorestamento", "Arborização Urbana", "Madeireiro / Energético"], classificacao: ["Medicinal", "Potencial Madeireiro", "Ornamental"], porte: "Grande" },
  "Faveira": { utilizacao: ["Reflorestamento"], classificacao: ["Medicinal", "Ornamental"], porte: "Médio" },
  "Fedegosão": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Pequeno" },
  "Farinha-seca": { utilizacao: ["Reflorestamento", "Arborização Urbana", "Madeireiro / Energético"], classificacao: ["Ornamental", "Potencial Madeireiro"], porte: "Grande" },
  "Gonçalo-alves": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Potencial Madeireiro", "Ornamental"], porte: "Grande" },
  "Ipê-amarelo": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Potencial Madeireiro"], porte: "Médio" },
  "Ipê-caraíba": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Médio" },
  "Ipê-roxo": { utilizacao: ["Reflorestamento", "Arborização Urbana", "Madeireiro / Energético"], classificacao: ["Ornamental", "Potencial Madeireiro", "Medicinal"], porte: "Grande" },
  "Ipê-branco": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental"], porte: "Médio" },
  "Jatobá-da-mata": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Frutífera", "Potencial Madeireiro", "Medicinal"], porte: "Grande" },
  "Jenipapo": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Medicinal"], porte: "Grande" },
  "Lobeira": { utilizacao: ["Reflorestamento"], classificacao: ["Frutífera", "Medicinal"], porte: "Pequeno" },
  "Macaúba": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Ornamental"], porte: "Grande" },
  "Mirindiba": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Frutífera", "Ornamental"], porte: "Médio" },
  "Mutamba": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Frutífera", "Medicinal"], porte: "Médio" },
  "Pacari": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Médio" },
  "Pau-de-leite": { utilizacao: ["Reflorestamento"], classificacao: ["Ornamental", "Medicinal"], porte: "Pequeno" },
  "Pau-santo": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Medicinal"], porte: "Pequeno" },
  "Pau-terra": { utilizacao: ["Reflorestamento", "Arborização Urbana"], classificacao: ["Ornamental", "Potencial Madeireiro"], porte: "Médio" },
  "Pequi": { utilizacao: ["Reflorestamento"], classificacao: ["Frutífera", "Ornamental", "Medicinal"], porte: "Médio" },
  "Tamboril-da-mata": { utilizacao: ["Reflorestamento", "Madeireiro / Energético"], classificacao: ["Ornamental", "Potencial Madeireiro"], porte: "Grande" }
};

function enrichSpecies(item, idx, type, typeLabel) {
  const traits = SPECIES_TRAITS[item.name] || {
    utilizacao: ["Reflorestamento"],
    classificacao: ["Ornamental"],
    porte: "Médio"
  };
  return {
    ...item,
    ...traits,
    id: `${type}-${idx + 1}`,
    type,
    typeLabel
  };
}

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
].map((item, idx) => enrichSpecies(item, idx, "semente", "Semente"));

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
].map((item, idx) => enrichSpecies(item, idx, "muda", "Muda"));

const allItems = [...seedlingsList, ...seedsList];

// Tabela de preços de mudas por tamanho (conforme tabela oficial)
const MUDA_SIZES = [
  { key: "ate50", label: "Até 50 cm", price: 8 },
  { key: "50a100", label: "50 a 100 cm", price: 12 },
  { key: "acima100", label: "Acima de 100 cm", price: 15 }
];

const DEFAULT_MUDA_SIZE_KEY = "ate50";
// Caso queira definir um preço unitário fixo para sementes no futuro, substitua null pelo valor numérico
const SEED_UNIT_PRICE = null;

function formatBRL(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "Sob consulta";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getMudaSizeOption(sizeKey) {
  return MUDA_SIZES.find((s) => s.key === sizeKey) || MUDA_SIZES[0];
}

function getCartItemUnitPrice(cartItem) {
  if (cartItem.type === "muda") {
    return getMudaSizeOption(cartItem.sizeKey).price;
  }
  return typeof SEED_UNIT_PRICE === "number" ? SEED_UNIT_PRICE : null;
}

function makeCartKey(itemId, type, sizeKey) {
  return type === "muda" ? `${itemId}::${sizeKey || DEFAULT_MUDA_SIZE_KEY}` : itemId;
}

// Persistência compartilhada entre index.html e catalogo.html
const STORAGE_CART_KEY = "pqc_cart_v2";
const STORAGE_WISHLIST_KEY = "pqc_wishlist_v1";

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY) || localStorage.getItem("pqc_cart_v1");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const found = allItems.find((i) => i.id === entry.id);
        if (!found || !(entry.qty > 0)) return null;
        const sizeKey = found.type === "muda" ? getMudaSizeOption(entry.sizeKey).key : null;
        return {
          ...found,
          sizeKey,
          cartKey: makeCartKey(found.id, found.type, sizeKey),
          qty: Number(entry.qty)
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function saveStoredCart(cartList) {
  try {
    const compact = cartList.map((i) => ({
      id: i.id,
      sizeKey: i.sizeKey || null,
      qty: i.qty
    }));
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(compact));
  } catch {}
}

function loadStoredWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => allItems.some((i) => i.id === id)) : [];
  } catch {
    return [];
  }
}

function saveStoredWishlist(list) {
  try {
    localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(list));
  } catch {}
}

// Municípios do Entorno do DF (RIDE-DF) para validação de entrega de mudas
const DF_ENTORNO_CITIES = new Set([
  "aguas lindas de goias",
  "valparaiso de goias",
  "novo gama",
  "cidade ocidental",
  "luziania",
  "santo antonio do descoberto",
  "planaltina",
  "formosa",
  "cristalina",
  "padre bernardo",
  "alexania",
  "abadiania",
  "cocalzinho de goias",
  "corumba de goias",
  "mimoso de goias",
  "cabeceiras",
  "vila boa",
  "agua fria de goias",
  "pirenopolis",
  "unai",
  "cabeceira grande",
  "buritis"
]);

function normalizeCityName(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function classifyRegionByUf(uf) {
  const u = String(uf || "").toUpperCase();
  if (u === "DF") return "DF";
  if (["GO", "MT", "MS"].includes(u)) return "CO";
  if (["SP", "RJ", "MG", "ES"].includes(u)) return "SE";
  if (["PR", "SC", "RS"].includes(u)) return "SUL";
  if (["BA", "PE", "CE", "RN", "PB", "AL", "SE", "PI", "MA"].includes(u)) return "NE";
  return "NO";
}

function inferUfFromCepPrefix(digits) {
  const n = parseInt(digits.slice(0, 2), 10);
  if (digits.startsWith("70") || digits.startsWith("71") || digits.startsWith("72") || digits.startsWith("73")) {
    const p3 = parseInt(digits.slice(0, 3), 10);
    if (p3 >= 700 && p3 <= 727) return { uf: "DF", localidade: "Brasília", isEntorno: false };
    if (p3 >= 728 && p3 <= 729) return { uf: "GO", localidade: "Entorno do DF", isEntorno: true };
    if (p3 >= 730 && p3 <= 736) return { uf: "DF", localidade: "Distrito Federal", isEntorno: false };
    return { uf: "GO", localidade: "Entorno do DF", isEntorno: true };
  }
  if (n >= 74 && n <= 76) return { uf: "GO", localidade: "Goiás", isEntorno: false };
  if (n >= 78 && n <= 79) return { uf: "MT", localidade: "Centro-Oeste", isEntorno: false };
  if (n >= 1 && n <= 39) return { uf: "SP", localidade: "Sudeste", isEntorno: false };
  if (n >= 40 && n <= 65) return { uf: "BA", localidade: "Nordeste", isEntorno: false };
  if (n >= 80 && n <= 99) return { uf: "PR", localidade: "Sul", isEntorno: false };
  return { uf: "PA", localidade: "Norte", isEntorno: false };
}

async function lookupCepInfo(cepRaw) {
  const digits = String(cepRaw || "").replace(/\D/g, "");
  if (digits.length !== 8) {
    throw new Error("Informe um CEP válido com 8 dígitos.");
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data.erro) {
        throw new Error("CEP não encontrado. Verifique os números digitados.");
      }
      const isDF = data.uf === "DF";
      const isEntorno = !isDF && DF_ENTORNO_CITIES.has(normalizeCityName(data.localidade));
      return {
        cep: `${digits.slice(0, 5)}-${digits.slice(5)}`,
        logradouro: data.logradouro || "",
        bairro: data.bairro || "",
        localidade: data.localidade || "",
        uf: data.uf || "",
        isDF,
        isEntorno,
        isDfOrEntorno: isDF || isEntorno,
        source: "viacep"
      };
    }
  } catch (err) {
    if (err && err.message && err.message.includes("CEP não encontrado")) {
      throw err;
    }
  }

  // Fallback offline por faixa de CEP dos Correios
  const inferred = inferUfFromCepPrefix(digits);
  const isDF = inferred.uf === "DF";
  return {
    cep: `${digits.slice(0, 5)}-${digits.slice(5)}`,
    logradouro: "",
    bairro: "",
    localidade: inferred.localidade,
    uf: inferred.uf,
    isDF,
    isEntorno: inferred.isEntorno,
    isDfOrEntorno: isDF || inferred.isEntorno,
    source: "prefix"
  };
}

function calculateSimulatedShipping(cepInfo, { hasMudas, hasSementes, mudaDeliveryMode }) {
  const region = classifyRegionByUf(cepInfo.uf);
  const seedsShippingTable = {
    DF: { cost: 16.9, eta: "1 a 2 dias úteis (DF)" },
    CO: { cost: 22.9, eta: "3 a 5 dias úteis (Correios PAC)" },
    SE: { cost: 28.9, eta: "4 a 7 dias úteis (Correios PAC)" },
    NE: { cost: 34.9, eta: "6 a 9 dias úteis (Correios PAC)" },
    SUL: { cost: 32.9, eta: "5 a 8 dias úteis (Correios PAC)" },
    NO: { cost: 39.9, eta: "7 a 12 dias úteis (Correios PAC)" }
  };

  let seedsCost = 0;
  let seedsLabel = "";
  if (hasSementes) {
    const entry = seedsShippingTable[region] || seedsShippingTable.SE;
    seedsCost = entry.cost;
    seedsLabel = `Sementes via Correios (${entry.eta}): ${formatBRL(seedsCost)}`;
  }

  let mudasCost = 0;
  let mudasLabel = "";
  let mudasBlocked = false;

  if (hasMudas) {
    if (mudaDeliveryMode === "retirada") {
      mudasCost = 0;
      mudasLabel = "Mudas — Retirada no local (DF): Grátis";
    } else if (cepInfo.isDF) {
      mudasCost = 25;
      mudasLabel = "Mudas — Entrega regional no DF: R$ 25,00 (estimado)";
    } else if (cepInfo.isEntorno) {
      mudasCost = 40;
      mudasLabel = "Mudas — Entrega regional no Entorno do DF: R$ 40,00 (estimado)";
    } else {
      mudasBlocked = true;
      mudasCost = 0;
      mudasLabel = "Mudas não são enviadas pelos Correios (apenas entrega no DF/Entorno ou retirada no local).";
    }
  }

  return {
    cepInfo,
    seedsCost,
    seedsLabel,
    mudasCost,
    mudasLabel,
    mudasBlocked,
    totalShipping: seedsCost + mudasCost
  };
}
