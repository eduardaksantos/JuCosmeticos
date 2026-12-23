const WHATSAPP_NUMBER = "5511987743421";
const PIX_KEY = "11987743421";
const COOKIE_STORAGE_KEY = "ju_cosmeticos_cookies_aceitos";

const products = [
  // Base
  { id: 1, name: "Ricca Cleansing Balm (Demaquilante 30g)", category: "Skincare", price: 39.99, images: ["img/riccabalm.png", "img/riccacreme2.png"], badge: "2 FOTOS" },
  { id: 2, name: "BM'Care Creme de Pentear Cachos Têm Poder 240ml", category: "Cabelos", price: 34.90, images: ["img/cremecachos.png"] },
  { id: 3, name: "Dove Beauty Scrub Kit Esfoliante Corporal (3 un.)", category: "Corpo & Banho", price: 39.90, images: ["img/cremedove.png"] },
  { id: 4, name: "Needs Kit Controle de Oleosidade (Rotina Facial)", category: "Skincare", price: 39.99, images: ["img/cremeneeds.png"] },
  { id: 5, name: "L'Oréal Elseve Óleo Extraordinário Kit", category: "Cabelos", price: 49.90, images: ["img/kitlorealamarelo.png"], badge: "KIT" },
  { id: 6, name: "L'Oréal Elseve Liso dos Sonhos Kit", category: "Cabelos", price: 59.90, images: ["img/kitlorealrosa.png"], badge: "KIT" },
  { id: 7, name: "Sabrina Sato Lip Oil Vitamina E Blueberry 4,5g", category: "Lábios", price: 29.90, images: ["img/lipoilsabrinasato.webp"], keepBg: true },
  { id: 8, name: "L'Oréal Elseve Liso dos Sonhos Sérum Leave-In 100ml", category: "Cabelos", price: 24.90, images: ["img/oleoloreallisorosa.png"] },
  { id: 9, name: "L'Oréal Elseve Óleo Extraordinário Shampoo + Cond.", category: "Cabelos", price: 29.90, images: ["img/shampoocondicionadorlorealamarelo.png"] },
  { id: 10, name: "L'Oréal Elseve Liso dos Sonhos Shampoo + Cond.", category: "Cabelos", price: 29.90, images: ["img/shampoocondicionadorlorealrosa.png"] },
  { id: 11, name: "Vult Facial Hidratante Creme Nutritivo 7 em 1 100g", category: "Skincare", price: 29.90, images: ["img/vultcreme.png"] },

  // Catálogo img2 + novos arquivos .jpg
  { id: 1001, code: "#1001", name: "Antitranspirante Várias Cores", category: "Corpo & Banho", price: 19.90, images: ["img2/antitranspirantevariascores.webp"] },
  { id: 1002, code: "#1002", name: "Batom Chocolate Vult + Batom Chocolate Vult 2", category: "Lábios", price: 39.99, images: ["img2/batomchocolatevult.webp", "img2/batomchocolatevult2.webp"], badge: "2 FOTOS" },
  { id: 1004, code: "#1004", name: "Batom 2 em 1 (Opções: Rosa e Vermelho)", category: "Lábios", price: 39.99, images: ["img2/batomvermelho2em1.webp"] },
  { id: 1005, code: "#1005", name: "Batom da Vovó", category: "Lábios", price: 12.00, images: ["img2/batomvovo.webp"] },
  { id: 1006, code: "#1006", name: "BB L'Oréal", category: "Skincare", price: 39.99, images: ["img2/BBloreal.webp"] },
  { id: 1007, code: "#1007", name: "BB Vult FPS 60", category: "Skincare", price: 12.00, images: ["img2/BBvult.jpg"] },
  { id: 1008, code: "#1008", name: "Bioré UV", category: "Skincare", price: null, images: ["img2/bioréUV.webp"] },
  { id: 1009, code: "#1009", name: "Carmed Coca-Cola + Carmed Sprite", category: "Lábios", price: 14.90, images: ["img2/carmedcocacola.jpeg", "img2/carmedsprite.jpeg"], badge: "2 FOTOS" },
  { id: 1010, code: "#1010", name: "Carmed Sorvete", category: "Lábios", price: 19.90, images: ["img2/carmedsorvete.webp"] },
  { id: 1011, code: "#1011", name: "Chic Hidratante", category: "Corpo & Banho", price: 24.99, images: ["img2/chichidratante.webp"] },
  { id: 1012, code: "#1012", name: "Coca-Cola Urso Polar", category: "Corpo & Banho", price: 39.90, images: ["img2/cocacolaursopolar.webp"] },
  { id: 1013, code: "#1013", name: "Creamy Azul", category: "Skincare", price: 59.99, images: ["img2/creamyazul.webp"] },
  { id: 1014, code: "#1014", name: "Creamy Laranja", category: "Skincare", price: 59.99, images: ["img2/creamylaranja.webp"] },
  { id: 1015, code: "#1015", name: "Creme de Cachos", category: "Cabelos", price: 14.99, images: ["img2/cremecachos.jpg"] },
  { id: 1016, code: "#1016", name: "Creme Cachos Bebê Natureza", category: "Cabelos", price: 19.90, images: ["img2/cremecachosbebenatureza.png"] },
  { id: 1017, code: "#1017", name: "Creme Cachos Elseve", category: "Cabelos", price: 25.99, images: ["img2/cremecachoselseve.webp"] },
  { id: 1018, code: "#1018", name: "Creme Hello Kitty", category: "Corpo & Banho", price: 17.99, images: ["img2/cremehellokitty.webp"] },
  { id: 1019, code: "#1019", name: "Elseve Bond Repair", category: "Cabelos", price: 39.99, images: ["img2/elseve.webp"] },
  { id: 1020, code: "#1020", name: "Elseve Rosa", category: "Cabelos", price: 29.99, images: ["img2/elseverosa.webp"] },
  { id: 1021, code: "#1021", name: "Escova de Cabelo Coca-Cola 1", category: "Cabelos", price: 18.00, images: ["img2/escovacabelococacola1.webp"] },
  { id: 1022, code: "#1022", name: "Escova de Cabelo Coca-Cola 2", category: "Cabelos", price: 18.00, images: ["img2/escovacabelococacola2.webp"] },
  { id: 1023, code: "#1023", name: "Estojinho Turma Hello Kitty", category: "Corpo & Banho", price: 10.00, images: ["img2/estojinhoturmahellokitty.jpg"] },
  { id: 1024, code: "#1024", name: "Eucerin", category: "Skincare", price: 49.90, images: ["img2/eucerin.webp"] },
  { id: 1025, code: "#1025", name: "Garrafa 1L Verde", category: "Corpo & Banho", price: 17.99, images: ["img2/garrafa1Lverde.jpg"] },
  { id: 1026, code: "#1026", name: "Garrafa 1L Laranja", category: "Corpo & Banho", price: 17.99, images: ["img2/garrfa1Llaranja.png"] },
  { id: 1027, code: "#1027", name: "Gloss Coca-Cola", category: "Lábios", price: 19.90, images: ["img2/glosscocacola.webp"] },
  { id: 1028, code: "#1028", name: "Hello Kitty Gloss", category: "Lábios", price: 19.90, images: ["img2/hellokittygloss.webp"] },
  { id: 1029, code: "#1029", name: "Hidratante", category: "Corpo & Banho", price: null, images: ["img2/hidratante.webp"] },
  { id: 1030, code: "#1030", name: "Inoar", category: "Cabelos", price: null, images: ["img2/inoar.webp"] },
  { id: 1031, code: "#1031", name: "Kit Carmed", category: "Lábios", price: 19.90, images: ["img2/kitcarmed.webp"] },
  { id: 1032, code: "#1032", name: "Kit Eudora", category: "Corpo & Banho", price: 39.99, images: ["img2/kiteudora.jpg"] },
  { id: 1033, code: "#1033", name: "L'Oréal Elseve", category: "Cabelos", price: 29.99, images: ["img2/lorealelseve.webp"] },
  { id: 1034, code: "#1034", name: "L'Oréal Solar", category: "Skincare", price: 49.90, images: ["img2/lorealsolar.webp"] },
  { id: 1035, code: "#1035", name: "L'Oréal Solar FPS 70", category: "Skincare", price: 39.99, images: ["img2/loralsolar70.jpg"] },
  { id: 1036, code: "#1036", name: "Luna Hidratante", category: "Corpo & Banho", price: 19.99, images: ["img2/lunahidratante.webp"] },
  { id: 1037, code: "#1037", name: "Needs 3 em 1", category: "Lábios", price: 19.99, images: ["img2/needs3em1.webp"] },
  { id: 1038, code: "#1038", name: "Neutrogena", category: "Skincare", price: null, images: ["img2/neutrogena.webp"] },
  { id: 1039, code: "#1039", name: "Óleo Bob Esponja", category: "Cabelos", price: 15.00, images: ["img2/oleobobesponja.webp"] },
  { id: 1040, code: "#1040", name: "OX Nutre", category: "Cabelos", price: 19.90, images: ["img2/OXnutre.webp"] },
  { id: 1041, code: "#1041", name: "Protetor Australian Gold 70 FPS", category: "Skincare", price: 44.99, images: ["img2/protetoraustraliangold.webp"] },
  { id: 1042, code: "#1042", name: "Protetor Needs Kids", category: "Skincare", price: 39.99, images: ["img2/protetorneedskids.webp"] },
  { id: 1043, code: "#1043", name: "Protetor Solar 60 FPS", category: "Skincare", price: 39.99, images: ["img2/protetorsolar60fps.webp"] },
  { id: 1044, code: "#1044", name: "Protetor Solar Eucerin", category: "Skincare", price: 49.90, images: ["img2/protetorsolareucerin.webp"] },
  { id: 1045, code: "#1045", name: "Protetor Triolaby", category: "Cabelos", price: 19.99, images: ["img2/protetortriolaby.webp"] },
  { id: 1046, code: "#1046", name: "Protetor Solar Needs", category: "Skincare", price: 29.90, images: ["img2/protetosolarneeds.webp"] },
  { id: 1047, code: "#1047", name: "Ricca Magic Stick", category: "Skincare", price: 29.90, images: ["img2/ricca.webp"] },
  { id: 1048, code: "#1048", name: "Snoopy Casinha Balm", category: "Lábios", price: 24.90, images: ["img2/snoopycasinhabalm.webp"] },
  { id: 1049, code: "#1049", name: "Tônico Liso", category: "Cabelos", price: 18.00, images: ["img2/tonicoliso.webp"] },
  { id: 1050, code: "#1050", name: "Tônico Can Up Amarelo", category: "Skincare", price: 15.00, images: ["img2/tonicocleanupamarelo.jpg"] },
  { id: 1051, code: "#1051", name: "Tônico O Diabo Veste Prada", category: "Cabelos", price: 24.99, images: ["img2/tonicodiabovesteprada.jpg"] },
  { id: 1052, code: "#1052", name: "Vult Hidra Lips (Macadâmia)", category: "Lábios", price: 17.90, images: ["img2/vulthidralips.webp"] },
  { id: 1053, code: "#1053", name: "Vult Óleos Poderosos Nutrição", category: "Cabelos", price: 29.90, images: ["img2/vult.webp", "img2/vulttonico.webp"], badge: "2 FOTOS" },
  { id: 1054, code: "#1054", name: "Vult Facial Laranja", category: "Skincare", price: 29.99, images: ["img2/vultfaciallaranja.jpeg"] },
  { id: 1055, code: "#1055", name: "Fio Dental Hello Kitty", category: "Corpo & Banho", price: 15.00, images: ["img2/fiodentalhellokitty.jpeg"] },
  { id: 1056, code: "#1056", name: "Creme Overnight", category: "Skincare", price: 49.90, images: ["img2/cremeovernight.jpeg"] },
  { id: 1057, code: "#1057", name: "Creme Facial Amarelo", category: "Skincare", price: 29.90, images: ["img2/cremefacialamarelo.jpeg"] },
  { id: 1058, code: "#1058", name: "Needs Creme Facial", category: "Skincare", price: 24.90, images: ["img2/needscremefacial.jpeg"] },
  { id: 1059, code: "#1059", name: "Óleo de Cabelo L'Oréal", category: "Cabelos", price: 24.90, images: ["img2/oleodecabeloloreal.jpeg"] }
];

const slideIndexes = {};
let selectedCategory = "Todos";
let searchTerm = "";
let cart = [];
let toastTimer = null;

const formatBRL = (value) =>
  Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function showToast(text) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function initPixDisplay() {
  const display = document.getElementById("pixDisplay");
  const modalNote = document.getElementById("modalPixNote");
  if (display) display.innerHTML = `Chave PIX da Juliana (Celular): <strong>${PIX_KEY}</strong>`;
  if (modalNote) modalNote.textContent = `PIX da Juliana: ${PIX_KEY}`;
}

function copyPix() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(PIX_KEY).catch(() => {});
  }
  showToast(`PIX copiado: ${PIX_KEY}`);
}

function initCookies() {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;
  try {
    if (localStorage.getItem(COOKIE_STORAGE_KEY) === "true") banner.classList.add("hidden");
  } catch (_) {}
}

function acceptCookies() {
  const banner = document.getElementById("cookieBanner");
  try { localStorage.setItem(COOKIE_STORAGE_KEY, "true"); } catch (_) {}
  if (banner) banner.classList.add("hidden");
}

function changeSlide(productId, delta, event) {
  if (event) event.stopPropagation();
  const p = products.find((item) => item.id === productId);
  if (!p || p.images.length <= 1) return;
  const current = slideIndexes[productId] || 0;
  slideIndexes[productId] = (current + delta + p.images.length) % p.images.length;
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const countEl = document.getElementById("productCount");
  if (!grid) return;

  const term = searchTerm.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === "Todos" || p.category === selectedCategory;
    const matchSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      (p.code && p.code.toLowerCase().includes(term));
    return matchCat && matchSearch;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; color:#6B7280; padding:16px 0;">Nenhum produto encontrado nessa categoria/busca.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const idx = slideIndexes[p.id] || 0;
      const imgSrc = p.images[idx] || p.images[0];
      const hasCarousel = p.images.length > 1;
      const badgeLabel = p.badge && p.code ? `${p.badge} • ${p.code}` : (p.badge || p.code || "");
      const priceText = typeof p.price === "number" ? formatBRL(p.price) : "R$ A definir";
      const btnLabel = typeof p.price === "number" ? "+ Adicionar" : "Consultar no WhatsApp";

      return `
        <article class="product-card">
          <div class="product-image ${p.keepBg ? "keep-bg" : ""}">
            ${badgeLabel ? `<span class="badge-top">${badgeLabel}</span>` : ""}
            ${hasCarousel ? `<button type="button" class="carousel-arrow prev" aria-label="Imagem anterior" onclick="changeSlide(${p.id}, -1, event)">‹</button>` : ""}
            <img src="${imgSrc}" alt="${p.name}" loading="lazy">
            ${hasCarousel ? `<button type="button" class="carousel-arrow next" aria-label="Próxima imagem" onclick="changeSlide(${p.id}, 1, event)">›</button>` : ""}
          </div>
          <div class="product-info">
            <span class="category-tag">${p.category}</span>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">${priceText}</div>
            <button type="button" class="add-btn" onclick="addToCart(${p.id})">${btnLabel}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function getDiscount(subtotal) {
  if (subtotal > 100) return 10;
  if (subtotal > 70) return 8;
  if (subtotal > 50) return 6;
  if (subtotal > 30) return 4;
  return 0;
}

function getPromoMessage(subtotal) {
  if (subtotal <= 30) return { text: `Faltam ${formatBRL(30.01 - subtotal)} para ganhar R$ 4,00 de desconto!`, pct: (subtotal / 30) * 100 };
  if (subtotal <= 50) return { text: `Desconto de R$ 4 ativo! Faltam ${formatBRL(50.01 - subtotal)} para -R$ 6,00.`, pct: (subtotal / 50) * 100 };
  if (subtotal <= 70) return { text: `Desconto de R$ 6 ativo! Faltam ${formatBRL(70.01 - subtotal)} para -R$ 8,00.`, pct: (subtotal / 70) * 100 };
  if (subtotal <= 100) return { text: `Desconto de R$ 8 ativo! Faltam ${formatBRL(100.01 - subtotal)} para -R$ 10,00.`, pct: (subtotal / 100) * 100 };
  return { text: "Parabéns! Você atingiu o desconto máximo de R$ 10,00!", pct: 100 };
}

function buildWhatsAppUrl(message) {
  const cleanPhone = String(WHATSAPP_NUMBER).replace(/\D/g, "");
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
}

function openWhatsAppUrl(url) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = url;
    return;
  }
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) window.location.href = url;
}

function addToCart(id) {
  const p = products.find((item) => item.id === id);
  if (!p) return;

  if (typeof p.price !== "number") {
    const msg = `Olá, Juliana! Você tem o produto *${p.name}* disponível? Gostaria de adquiri-lo!`;
    openWhatsAppUrl(buildWhatsAppUrl(msg));
    return;
  }

  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });

  updateCartUI();
  showToast(`Adicionado: ${p.name}`);
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  updateCartUI();
  renderModalItems();
}

function clearCart() {
  cart = [];
  updateCartUI();
  renderModalItems();
}

function updateCartUI() {
  const cartBar = document.getElementById("cartBar");
  const summaryCount = document.getElementById("summaryCount");
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (summaryCount) summaryCount.textContent = String(totalItems);

  if (!cartBar) return;
  if (cart.length === 0) {
    cartBar.classList.remove("visible");
    return;
  }

  cartBar.classList.add("visible");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = getDiscount(subtotal);
  const finalTotal = Math.max(0, subtotal - discount);
  const promo = getPromoMessage(subtotal);

  document.getElementById("cartItemCount").textContent = `${totalItems} ${totalItems === 1 ? "item" : "itens"}`;
  document.getElementById("cartFinalTotal").textContent = formatBRL(finalTotal);
  document.getElementById("promoProgressText").textContent = promo.text;
  document.getElementById("progressFill").style.width = `${Math.min(100, promo.pct)}%`;

  const badge = document.getElementById("discountBadge");
  if (discount > 0) {
    badge.style.display = "inline-block";
    badge.textContent = `-${formatBRL(discount)}`;
  } else {
    badge.style.display = "none";
  }
}

function renderModalItems() {
  const itemsEl = document.getElementById("modalItems");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = getDiscount(subtotal);
  const finalTotal = Math.max(0, subtotal - discount);

  if (itemsEl) {
    itemsEl.innerHTML =
      cart.length === 0
        ? `<p style="color:#6B7280;">O carrinho ainda está vazio. Adicione produtos para montar a encomenda.</p>`
        : cart
            .map(
              (item) => `
              <div class="order-item-row">
                <div>
                  <div><strong>${item.name}</strong></div>
                  <small style="color:#6B7280;">${formatBRL(item.price * item.qty)}</small>
                </div>
                <div class="qty-controls">
                  <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                  <span>${item.qty}</span>
                  <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
              </div>
            `
            )
            .join("");
  }

  document.getElementById("modalSubtotal").textContent = formatBRL(subtotal);
  document.getElementById("modalDiscount").textContent = `-${formatBRL(discount)}`;
  document.getElementById("modalTotal").textContent = formatBRL(finalTotal);
}

function openOrderModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;
  renderModalItems();
  modal.classList.add("open");
  modal.style.display = "flex";
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.style.display = "none";
}

function backdropClose(event, modalId) {
  if (event.target && event.target.id === modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("open");
      modal.style.display = "none";
    }
  }
}

function sendWhatsApp() {
  let msg = "";
  if (cart.length === 0) {
    msg = "Olá, Juliana! Vocês têm produtos disponíveis na *Ju Cosméticos*? Gostaria de adquirir alguns itens!";
  } else {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = getDiscount(subtotal);
    const finalTotal = Math.max(0, subtotal - discount);
    const itensTexto = cart.map((i) => `• ${i.qty}x ${i.name} (${formatBRL(i.price * i.qty)})`).join("\n");
    const resumo = [
      `Subtotal: ${formatBRL(subtotal)}`,
      discount > 0 ? `Desconto progressivo: -${formatBRL(discount)}` : null,
      `*Total estimado: ${formatBRL(finalTotal)}*`,
      `PIX da Juliana: ${PIX_KEY}`
    ].filter(Boolean).join("\n");

    msg = [
      "Olá, Juliana! Tudo bem?",
      "Você tem os produtos abaixo disponíveis na *Ju Cosméticos*? Gostaria de adquiri-los:",
      "",
      itensTexto,
      "",
      resumo
    ].join("\n");
  }
  openWhatsAppUrl(buildWhatsAppUrl(msg));
}

const legalDocs = {
  cookies: {
    title: "Política de Cookies",
    body: `<p>Este catálogo utiliza apenas armazenamento local essencial no navegador para lembrar a sua preferência de cookies.</p>`
  },
  privacidade: {
    title: "Política de Privacidade (LGPD)",
    body: `<p>A Ju Cosméticos respeita a LGPD (Lei nº 13.709/2018). Os itens escolhidos são usados apenas para montar a mensagem no WhatsApp.</p>`
  },
  termos: {
    title: "Termos de Uso",
    body: `<p>Preços, kits e descontos progressivos são informativos e sujeitos à disponibilidade de estoque no WhatsApp.</p>`
  }
};

function openLegalModal(type) {
  const doc = legalDocs[type];
  const modal = document.getElementById("legalModal");
  if (!doc || !modal) return;
  document.getElementById("legalTitle").textContent = doc.title;
  document.getElementById("legalContent").innerHTML = doc.body;
  modal.classList.add("open");
  modal.style.display = "flex";
}

function closeLegalModal() {
  const modal = document.getElementById("legalModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.category;
      renderProducts();
    });
  });

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderProducts();
    });
  }

  initPixDisplay();
  initCookies();
  renderProducts();
  updateCartUI();
});