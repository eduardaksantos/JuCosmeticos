const WHATSAPP_NUMBER = "5511987743421";
const PIX_KEY = "11987743421";
const COOKIE_STORAGE_KEY = "ju_cosmeticos_cookies_aceitos";

const baseProducts = [
  {
    id: 1,
    name: "Ricca Cleansing Balm (Demaquilante 30g)",
    category: "Skincare",
    price: 39.99,
    images: ["img/riccabalm.png", "img/riccacreme2.png"],
    keepBg: false,
    badge: "2 FOTOS"
  },
  {
    id: 2,
    name: "BM'Care Creme de Pentear Cachos Têm Poder 240ml",
    category: "Cabelos",
    price: 34.90,
    images: ["img/cremecachos.png"],
    keepBg: false
  },
  {
    id: 3,
    name: "Dove Beauty Scrub Kit Esfoliante Corporal (3 un.)",
    category: "Corpo & Banho",
    price: 39.90,
    images: ["img/cremedove.png"],
    keepBg: false
  },
  {
    id: 4,
    name: "Needs Kit Controle de Oleosidade (Rotina Facial)",
    category: "Skincare",
    price: 39.99,
    images: ["img/cremeneeds.png"],
    keepBg: false
  },
  {
    id: 5,
    name: "L'Oréal Elseve Óleo Extraordinário Kit (Shampoo + Cond. + Óleo)",
    category: "Cabelos",
    price: 49.90,
    images: ["img/kitlorealamarelo.png"],
    keepBg: false,
    badge: "KIT"
  },
  {
    id: 6,
    name: "L'Oréal Elseve Liso dos Sonhos Kit (Shampoo + Cond. + Sérum)",
    category: "Cabelos",
    price: 59.90,
    images: ["img/kitlorealrosa.png"],
    keepBg: false,
    badge: "KIT"
  },
  {
    id: 7,
    name: "Sabrina Sato Lip Oil Vitamina E Blueberry 4,5g",
    category: "Lábios",
    price: 29.90,
    images: ["img/lipoilsabrinasato.webp"],
    keepBg: true
  },
  {
    id: 8,
    name: "L'Oréal Elseve Liso dos Sonhos Sérum Leave-In 100ml",
    category: "Cabelos",
    price: 24.90,
    images: ["img/oleoloreallisorosa.png"],
    keepBg: false
  },
  {
    id: 9,
    name: "L'Oréal Elseve Óleo Extraordinário Shampoo + Condicionador",
    category: "Cabelos",
    price: 29.90,
    images: ["img/shampoocondicionadorlorealamarelo.png"],
    keepBg: false
  },
  {
    id: 10,
    name: "L'Oréal Elseve Liso dos Sonhos Shampoo + Condicionador",
    category: "Cabelos",
    price: 29.90,
    images: ["img/shampoocondicionadorlorealrosa.png"],
    keepBg: false
  },
  {
    id: 11,
    name: "Vult Facial Hidratante Creme Nutritivo 7 em 1 100g",
    category: "Skincare",
    price: 29.90,
    images: ["img/vultcreme.png"],
    keepBg: false
  }
];

const slideIndexes = {};
let selectedCategory = "Todos";
let searchTerm = "";
let cart = [];

const formatBRL = (value) =>
  Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function initPixDisplay() {
  const display = document.getElementById("pixDisplay");
  const modalNote = document.getElementById("modalPixNote");
  if (display) {
    display.innerHTML = `Chave PIX da Juliana (Celular): <strong>${PIX_KEY}</strong>`;
  }
  if (modalNote) {
    modalNote.textContent = `PIX da Juliana: ${PIX_KEY}`;
  }
}

function copyPix() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(PIX_KEY).catch(() => {});
  }
  alert(`Chave PIX copiada: ${PIX_KEY}`);
}

function initCookies() {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;
  try {
    if (localStorage.getItem(COOKIE_STORAGE_KEY) === "true") {
      banner.classList.add("hidden");
    }
  } catch (_) {}
}

function acceptCookies() {
  const banner = document.getElementById("cookieBanner");
  try {
    localStorage.setItem(COOKIE_STORAGE_KEY, "true");
  } catch (_) {}
  if (banner) banner.classList.add("hidden");
}

function changeSlide(productId, delta, event) {
  if (event) event.stopPropagation();
  const product = baseProducts.find((p) => p.id === productId);
  if (!product || product.images.length <= 1) return;

  const current = slideIndexes[productId] || 0;
  const total = product.images.length;
  slideIndexes[productId] = (current + delta + total) % total;
  renderProducts();
}

function changeHtmlSlide(btn, delta) {
  const container = btn.closest(".product-image");
  const img = container ? container.querySelector("img") : null;
  if (!img || !img.dataset.images) return;

  const images = img.dataset.images.split(",");
  const current = Number(img.dataset.index || 0);
  const next = (current + delta + images.length) % images.length;

  img.dataset.index = String(next);
  img.src = images[next].trim();
}

function filterHtmlProducts() {
  const extraGrid = document.getElementById("extraProductsGrid");
  if (!extraGrid) return 0;

  const cards = extraGrid.querySelectorAll(".product-card");
  const term = searchTerm.toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const cat = card.dataset.category || "";
    const nameEl = card.querySelector(".product-name");
    const name = nameEl ? nameEl.textContent.toLowerCase() : "";
    const matchCat = selectedCategory === "Todos" || cat === selectedCategory;
    const matchSearch = name.includes(term) || cat.toLowerCase().includes(term);

    if (matchCat && matchSearch) {
      card.style.display = "flex";
      visibleCount += 1;
    } else {
      card.style.display = "none";
    }
  });

  return visibleCount;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const countEl = document.getElementById("productCount");
  if (!grid) return;

  const term = searchTerm.toLowerCase();
  const filtered = baseProducts.filter((p) => {
    const matchCat = selectedCategory === "Todos" || p.category === selectedCategory;
    const matchSearch =
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);
    return matchCat && matchSearch;
  });

  const extraVisible = filterHtmlProducts();
  const totalVisible = filtered.length + extraVisible;

  if (countEl) {
    countEl.textContent = `${totalVisible} ${
      totalVisible === 1 ? "produto encontrado" : "produtos encontrados"
    }`;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const idx = slideIndexes[p.id] || 0;
      const imgSrc = p.images[idx] || p.images[0];
      const hasCarousel = p.images.length > 1;

      return `
        <article class="product-card">
          <div class="product-image ${p.keepBg ? "keep-bg" : ""}">
            ${p.badge ? `<span class="badge-top">${p.badge}</span>` : ""}
            ${
              hasCarousel
                ? `<button type="button" class="carousel-arrow prev" aria-label="Imagem anterior" onclick="changeSlide(${p.id}, -1, event)">‹</button>`
                : ""
            }
            <img src="${imgSrc}" alt="${p.name}">
            ${
              hasCarousel
                ? `<button type="button" class="carousel-arrow next" aria-label="Próxima imagem" onclick="changeSlide(${p.id}, 1, event)">›</button>`
                : ""
            }
          </div>
          <div class="product-info">
            <span class="category-tag">${p.category}</span>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">${formatBRL(p.price)}</div>
            <button type="button" class="add-btn" onclick="addToCart(${p.id})">+ Adicionar</button>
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
  if (subtotal <= 30) {
    return {
      text: `Faltam ${formatBRL(30.01 - subtotal)} para ganhar R$ 4,00 de desconto!`,
      pct: (subtotal / 30) * 100
    };
  }
  if (subtotal <= 50) {
    return {
      text: `Desconto de R$ 4 ativo! Faltam ${formatBRL(50.01 - subtotal)} para -R$ 6,00.`,
      pct: (subtotal / 50) * 100
    };
  }
  if (subtotal <= 70) {
    return {
      text: `Desconto de R$ 6 ativo! Faltam ${formatBRL(70.01 - subtotal)} para -R$ 8,00.`,
      pct: (subtotal / 70) * 100
    };
  }
  if (subtotal <= 100) {
    return {
      text: `Desconto de R$ 8 ativo! Faltam ${formatBRL(100.01 - subtotal)} para -R$ 10,00.`,
      pct: (subtotal / 100) * 100
    };
  }
  return {
    text: "Parabéns! Você atingiu o desconto máximo de R$ 10,00!",
    pct: 100
  };
}

function buildWhatsAppUrl(message) {
  const cleanPhone = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
}

function openWhatsAppUrl(url) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = url;
    return;
  }

  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = url;
  }
}

function addToCart(id) {
  const product = baseProducts.find((p) => p.id === id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  updateCartUI();
}

function addHtmlProductToCart(btn) {
  const id = Number(btn.dataset.id);
  const name = btn.dataset.name || "Produto";
  const price = parseFloat(btn.dataset.price);

  if (Number.isNaN(price)) {
    const msg = `Olá, Juliana! Você tem o produto *${name}* disponível? Gostaria de adquiri-lo!`;
    openWhatsAppUrl(buildWhatsAppUrl(msg));
    return;
  }

  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price, qty: 1 });
  updateCartUI();
}

function clearCart() {
  cart = [];
  updateCartUI();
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
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1), 0);
  const discount = getDiscount(subtotal);
  const finalTotal = Math.max(0, subtotal - discount);
  const promo = getPromoMessage(subtotal);

  const countEl = document.getElementById("cartItemCount");
  const totalEl = document.getElementById("cartFinalTotal");
  const promoEl = document.getElementById("promoProgressText");
  const fillEl = document.getElementById("progressFill");
  const badgeEl = document.getElementById("discountBadge");

  if (countEl) countEl.textContent = `${totalItems} ${totalItems === 1 ? "item" : "itens"}`;
  if (totalEl) totalEl.textContent = formatBRL(finalTotal);
  if (promoEl) promoEl.textContent = promo.text;
  if (fillEl) fillEl.style.width = `${Math.min(100, promo.pct)}%`;

  if (badgeEl) {
    if (discount > 0) {
      badgeEl.style.display = "inline-block";
      badgeEl.textContent = `-${formatBRL(discount)}`;
    } else {
      badgeEl.style.display = "none";
    }
  }
}

function openOrderModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1), 0);
  const discount = getDiscount(subtotal);
  const finalTotal = Math.max(0, subtotal - discount);

  const itemsEl = document.getElementById("modalItems");
  const subtotalEl = document.getElementById("modalSubtotal");
  const discountEl = document.getElementById("modalDiscount");
  const totalEl = document.getElementById("modalTotal");

  if (itemsEl) {
    itemsEl.innerHTML =
      cart.length === 0
        ? `<p style="color:#6B7280;">O carrinho ainda está vazio. Adicione produtos para montar a encomenda.</p>`
        : cart
            .map(
              (item) => `
            <div class="order-row">
              <span>${item.qty}x ${item.name}</span>
              <strong>${formatBRL(Number(item.price || 0) * Number(item.qty || 1))}</strong>
            </div>
          `
            )
            .join("");
  }

  if (subtotalEl) subtotalEl.textContent = formatBRL(subtotal);
  if (discountEl) discountEl.textContent = `-${formatBRL(discount)}`;
  if (totalEl) totalEl.textContent = formatBRL(finalTotal);
  modal.classList.add("open");
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (modal) modal.classList.remove("open");
}

function sendWhatsApp() {
  let msg = "";

  if (!Array.isArray(cart) || cart.length === 0) {
    msg =
      "Olá, Juliana! Vocês têm produtos disponíveis na *Ju Cosméticos*? Gostaria de adquirir alguns itens!";
  } else {
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1), 0);
    const discount = getDiscount(subtotal);
    const finalTotal = Math.max(0, subtotal - discount);

    const itensTexto = cart
      .map(
        (item) =>
          `• ${item.qty}x ${item.name} (${formatBRL(Number(item.price || 0) * Number(item.qty || 1))})`
      )
      .join("\n");

    const resumoValores = [
      `Subtotal: ${formatBRL(subtotal)}`,
      discount > 0 ? `Desconto progressivo: -${formatBRL(discount)}` : null,
      `*Total estimado: ${formatBRL(finalTotal)}*`,
      `PIX da Juliana: ${PIX_KEY}`
    ]
      .filter(Boolean)
      .join("\n");

    msg = [
      "Olá, Juliana! Tudo bem?",
      "Você tem os produtos abaixo disponíveis na *Ju Cosméticos*? Gostaria de adquiri-los:",
      "",
      itensTexto,
      "",
      resumoValores
    ].join("\n");
  }

  openWhatsAppUrl(buildWhatsAppUrl(msg));
}

const legalDocs = {
  cookies: {
    title: "Política de Cookies",
    body: `
      <p>Este catálogo utiliza apenas armazenamento local essencial no navegador para lembrar a sua preferência de cookies e manter a navegação fluida.</p>
      <p>Não são utilizados cookies de rastreamento publicitário invasivo sem o seu consentimento.</p>
    `
  },
  privacidade: {
    title: "Política de Privacidade (LGPD)",
    body: `
      <p>A Ju Cosméticos respeita a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Os itens escolhidos no carrinho são usados apenas para montar a mensagem de encomenda no WhatsApp.</p>
      <p>Para dúvidas ou solicitações de atendimento, fale diretamente com Juliana Polidoro pelo WhatsApp (11) 98774-3421.</p>
    `
  },
  termos: {
    title: "Termos de Uso",
    body: `
      <p>Os preços, kits e descontos progressivos exibidos são informativos e sujeitos à disponibilidade de estoque no momento da confirmação do pedido via WhatsApp.</p>
      <p>As marcas citadas pertencem aos seus respectivos fabricantes e são exibidas para identificação dos produtos revendidos.</p>
    `
  }
};

function openLegalModal(type) {
  const doc = legalDocs[type];
  const modal = document.getElementById("legalModal");
  if (!doc || !modal) return;

  const titleEl = document.getElementById("legalTitle");
  const contentEl = document.getElementById("legalContent");
  if (titleEl) titleEl.textContent = doc.title;
  if (contentEl) contentEl.innerHTML = doc.body;
  modal.classList.add("open");
}

function closeLegalModal() {
  const modal = document.getElementById("legalModal");
  if (modal) modal.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".cat-btn")
        .forEach((b) => b.classList.remove("active"));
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