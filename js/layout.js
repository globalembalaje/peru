/* ==========================================================================
   GLOBAL — Shell Compartido Multi-Página (Rediseño Editorial, Tipografía Grande)
   WhatsApp: 926 292 514 · Slogan: "Protegemos lo que más te importa."
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.GLOBAL_DATA;
  const QUOTE_KEY = "global-web-html-quote-v2";

  const state = {
    quote: loadQuote(),
    customerName: "",
    customerRuc: "",
    includeIgv: false,
    toastTimer: null,
  };

  function getProductById(id) {
    return DATA.products.find((p) => p.id === id || p.sku === id);
  }

  function loadQuote() {
    try {
      const raw = localStorage.getItem(QUOTE_KEY);
      if (!raw) return [];
      return JSON.parse(raw).filter((i) => getProductById(i.productId) && i.quantity > 0);
    } catch (e) {
      return [];
    }
  }

  function saveQuote() {
    try {
      localStorage.setItem(QUOTE_KEY, JSON.stringify(state.quote));
    } catch (e) {
      // Ignorar si storage no está disponible
    }
  }

  function formatCurrency(amount) {
    return (
      DATA.brand.currency +
      " " +
      Number(amount).toLocaleString("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getWhatsAppIconSvg(size) {
    const s = size || 22;
    return `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.002 3.2C8.944 3.2 3.2 8.942 3.2 16c0 2.256.59 4.46 1.71 6.4L3.1 28.9l6.678-1.752A12.74 12.74 0 0 0 16.002 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8Zm0 23.434c-2.066 0-4.084-.554-5.84-1.6l-.418-.248-3.962 1.04 1.058-3.862-.272-.432a10.576 10.576 0 0 1-1.622-5.632c0-5.852 4.762-10.614 10.618-10.614 2.836 0 5.502 1.106 7.506 3.112a10.548 10.548 0 0 1 3.11 7.504c0 5.854-4.762 10.616-10.616 10.616Zm5.822-7.954c-.32-.16-1.888-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.214.32-.826 1.038-1.012 1.252-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.478-.56.16-.186.214-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.718-1.732-.984-2.372-.26-.624-.524-.54-.718-.55l-.612-.01c-.214 0-.56.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.214 2.252 3.438 5.456 4.82.762.33 1.358.526 1.822.674.766.244 1.462.21 2.014.128.614-.092 1.888-.772 2.154-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.612-.372Z"/></svg>`;
  }

  function getFacebookIconSvg(size) {
    const s = size || 20;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.5-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z"/></svg>`;
  }

  function getTikTokIconSvg(size) {
    const s = size || 20;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.048.87.14V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3.13 15.68 6.34 6.34 0 0 0 15.81 15.68V8.73a8.16 8.16 0 0 0 4.77 1.52V6.81a4.85 4.85 0 0 1-.99-.12Z"/></svg>`;
  }

  function showToast(message) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = "✓ " + message;
    el.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function renderProductCardHtml(p) {
    const badgeHtml = p.badge ? `<span class="promo-tag">${escapeHtml(p.badge)}</span>` : "";
    const detailHref = `producto.html?id=${encodeURIComponent(p.id)}`;

    return `
      <article class="product-card">
        <a href="${detailHref}" class="product-card__media" aria-label="Ver ${escapeHtml(p.name)}">
          <div class="product-tags">
            <span class="sku-tag">${escapeHtml(p.sku)}</span>
            ${badgeHtml}
          </div>
          <img src="${p.imageUrl}" alt="${escapeHtml(p.name)}" loading="lazy" />
        </a>

        <div class="product-card__body">
          <div>
            <div class="product-cat">${escapeHtml(p.category)}</div>
            <h3 class="product-title"><a href="${detailHref}">${escapeHtml(p.name)}</a></h3>
            <p class="product-specs">${escapeHtml(p.specs)}</p>
            <div class="stock-line">
              <span class="stock-dot"></span>
              Disponible en Trujillo
            </div>
          </div>

          <div class="product-card__footer">
            <div class="price-row">
              <span class="price-main">${formatCurrency(p.price)}</span>
              <span class="price-unit">/ ${escapeHtml(p.unit)}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn--primary btn--sm btn--flex" data-quick-add="${p.id}">
                + Cotizar
              </button>
              <a href="${detailHref}" class="btn btn--soft btn--sm">
                Ver detalle
              </a>
            </div>
          </div>
        </div>
      </article>`;
  }

  // ================= HEADER DE UNA SOLA FRANJA LIMPIA =================
  function renderSharedHeader() {
    const mount = document.getElementById("siteHeader");
    if (!mount) return;
    const currentPage = document.body.dataset.page || "home";

    const links = [
      { id: "home", href: "index.html", label: "Inicio" },
      { id: "catalogo", href: "catalogo.html", label: "Catálogo" },
      { id: "nosotros", href: "nosotros.html", label: "Nosotros" },
      { id: "contacto", href: "contacto.html", label: "Contacto" },
    ];

    const navHtml = links
      .map(
        (l) =>
          `<a href="${l.href}" class="${currentPage === l.id || (currentPage === "producto" && l.id === "catalogo") ? "is-current" : ""}">${l.label}</a>`
      )
      .join("");

    const waDirect = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(
      `Hola ${DATA.brand.name} (Trujillo), quisiera consultar por sus productos.`
    )}`;

    mount.className = "site-header";
    mount.innerHTML = `
      <div class="container navbar__inner">
        <a href="index.html" class="brand" aria-label="Inicio GLOBAL">
          <span class="brand__icon">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
              <path d="M16 4.5L26 10.2V21.8L16 27.5L6 21.8V10.2L16 4.5Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M6.4 10.5L16 16L25.6 10.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16 16V27.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="brand__text">
            <strong class="brand__name">${DATA.brand.name}</strong>
            <small class="brand__sub">${DATA.brand.slogan}</small>
          </span>
        </a>

        <nav class="nav-links" aria-label="Navegación principal">${navHtml}</nav>

        <div class="nav-actions">
          <a href="${waDirect}" target="_blank" rel="noopener noreferrer" class="nav-wa-pill">
            <span style="color:#16a34a;display:inline-flex;">${getWhatsAppIconSvg(20)}</span>
            ${DATA.brand.phoneDisplay}
          </a>

          <button type="button" id="openCartBtn" class="btn-cart" aria-label="Abrir mi cotización">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="btn-cart__label">Cotizador</span>
            <span id="navCartCount" class="cart-badge is-empty">0</span>
            <span id="navCartTotal" class="cart-total-inline" hidden></span>
          </button>

          <button type="button" id="mobileMenuBtn" class="btn-menu-mobile" aria-label="Abrir menú" aria-expanded="false">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>

      <div id="mobileMenu" class="mobile-menu" hidden>
        ${navHtml}
        <a href="${waDirect}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--full">
          ${getWhatsAppIconSvg(20)}
          WhatsApp: ${DATA.brand.phoneDisplay}
        </a>
      </div>`;
  }

  // ================= FOOTER LIMPIO (SIN CORREO INSTITUCIONAL) =================
  function renderSharedFooter() {
    const mount = document.getElementById("siteFooter");
    if (!mount) return;

    const waHref = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(
      `Hola ${DATA.brand.name} (Trujillo), quisiera solicitar información.`
    )}`;

    mount.className = "site-footer";
    mount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand brand--light">
              <span class="brand__icon brand__icon--light">
                <svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
                  <path d="M16 4.5L26 10.2V21.8L16 27.5L6 21.8V10.2L16 4.5Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
                  <path d="M6.4 10.5L16 16L25.6 10.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M16 16V27.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="brand__text">
                <strong class="brand__name">${DATA.brand.name}</strong>
              </span>
            </a>

            <div class="footer-slogan">
              <span class="slogan-script">
                ${escapeHtml(DATA.brand.slogan)}
                <svg class="slogan-underline" viewBox="0 0 120 12" fill="none" aria-hidden="true">
                  <path d="M4 9C34 3 84 2 116 7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                </svg>
              </span>
            </div>

            <p class="footer-desc">
              Stretch Film transparente y negro, cintas de embalaje, papel bond ATLAS y MILENIUM y
              plumones indelebles desde Trujillo para todo el Perú.
            </p>
          </div>

          <div class="footer-col">
            <h4>Categorías</h4>
            <ul>
              ${DATA.categories
                .map(
                  (c) =>
                    `<li><a href="catalogo.html?categoria=${encodeURIComponent(c.id)}">${escapeHtml(c.title)}</a></li>`
                )
                .join("")}
            </ul>
          </div>

          <div class="footer-col">
            <h4>Navegación</h4>
            <ul>
              <li><a href="index.html">Inicio</a></li>
              <li><a href="catalogo.html">Catálogo</a></li>
              <li><a href="nosotros.html">Nosotros</a></li>
              <li><a href="contacto.html">Contacto</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Atención y Redes</h4>
            <ul>
              <li><strong>Ubicación:</strong> ${DATA.brand.region}</li>
              <li><strong>Entregas:</strong> Trujillo y envíos a todo el Perú</li>
            </ul>
            <div class="footer-socials" aria-label="Redes sociales de GLOBAL">
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="social-pill social-pill--wa" aria-label="WhatsApp GLOBAL">
                ${getWhatsAppIconSvg(19)}
                <span>${DATA.brand.phoneDisplay}</span>
              </a>
              <a href="${DATA.brand.facebookUrl}" target="_blank" rel="noopener noreferrer" class="social-pill social-pill--fb" aria-label="Facebook GLOBAL">
                ${getFacebookIconSvg(18)}
                <span>Facebook</span>
              </a>
              <a href="${DATA.brand.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="social-pill social-pill--tt" aria-label="TikTok GLOBAL">
                ${getTikTokIconSvg(18)}
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 ${DATA.brand.name}. Todos los derechos reservados.</span>
          <span>${DATA.brand.slogan} · ${DATA.brand.city}</span>
        </div>
      </div>`;
  }

  function injectSharedOverlays() {
    if (document.getElementById("quoteDrawerBackdrop")) return;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div id="quoteDrawerBackdrop" class="drawer-backdrop" hidden role="dialog" aria-modal="true" aria-label="Mi cotización GLOBAL">
        <aside class="drawer-panel">
          <div class="drawer-head">
            <div>
              <h2>Mi Cotización</h2>
              <p id="drawerSubCount">0 productos · 0 u.</p>
            </div>
            <button type="button" id="closeDrawerBtn" class="icon-close" aria-label="Cerrar cotizador">✕</button>
          </div>
          <div id="drawerBody" class="drawer-body"></div>
          <div id="drawerFooter" class="drawer-footer" hidden></div>
        </aside>
      </div>

      <a
        href="https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(`Hola ${DATA.brand.name}, vengo de su sitio web y quiero solicitar una cotización.`)}"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-fab"
        aria-label="Escribir a GLOBAL por WhatsApp al ${DATA.brand.phoneDisplay}"
        title="WhatsApp ${DATA.brand.phoneDisplay}"
      >
        ${getWhatsAppIconSvg(34)}
      </a>

      <div id="toastBanner" class="toast" hidden role="status" aria-live="polite"></div>`;

    document.body.appendChild(wrapper);
  }

  // ================= COTIZADOR COMPARTIDO =================
  function computeQuoteTotals() {
    let totalUnits = 0;
    let subtotal = 0;
    state.quote.forEach((entry) => {
      const p = getProductById(entry.productId);
      if (!p) return;
      totalUnits += entry.quantity;
      subtotal += p.price * entry.quantity;
    });
    const igvAmount = state.includeIgv ? subtotal * 0.18 : 0;
    const grandTotal = subtotal + igvAmount;
    return { totalUnits, subtotal, igvAmount, grandTotal };
  }

  function buildQuoteSummaryText() {
    const t = computeQuoteTotals();
    const lines = [
      `COTIZACIÓN — ${DATA.brand.name} (${DATA.brand.city})`,
      state.customerName ? `Cliente: ${state.customerName}` : null,
      state.customerRuc ? `Empresa / RUC: ${state.customerRuc}` : null,
      "--------------------------------",
      ...state.quote.map((entry) => {
        const p = getProductById(entry.productId);
        return `• [${p.sku}] ${p.name} x ${entry.quantity} ${p.unit} (${formatCurrency(p.price)} c/u) = ${formatCurrency(p.price * entry.quantity)}`;
      }),
      "--------------------------------",
      `Artículos totales: ${t.totalUnits}`,
      state.includeIgv ? `Subtotal: ${formatCurrency(t.subtotal)}` : null,
      state.includeIgv ? `IGV (18%): ${formatCurrency(t.igvAmount)}` : null,
      `TOTAL: ${formatCurrency(t.grandTotal)}`,
    ];
    return lines.filter(Boolean).join("\n");
  }

  function printProforma() {
    const t = computeQuoteTotals();
    const win = window.open("", "_blank", "width=760,height=840");
    if (!win) return;
    const rows = state.quote
      .map((entry) => {
        const p = getProductById(entry.productId);
        return `
          <tr>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;font-family:monospace;">${escapeHtml(p.sku)}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;"><strong>${escapeHtml(p.name)}</strong><br><small style="color:#64748b;">${escapeHtml(p.specs)}</small></td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">${entry.quantity} ${escapeHtml(p.unit)}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatCurrency(p.price)}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;">${formatCurrency(p.price * entry.quantity)}</td>
          </tr>`;
      })
      .join("");

    win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Proforma — ${DATA.brand.name}</title>
      <style>body{font-family:Inter,Arial,sans-serif;color:#0f172a;padding:32px;font-size:15px}.h{display:flex;justify-content:space-between;border-bottom:3px solid #004C97;padding-bottom:14px;margin-bottom:20px}table{width:100%;border-collapse:collapse;font-size:14px}th{background:#EEF5FC;color:#003570;text-align:left;padding:10px}</style>
      </head><body>
      <div class="h"><div><div style="font-size:30px;font-weight:900;color:#004C97">${DATA.brand.name}</div><div style="font-size:14px;color:#475569">${DATA.brand.slogan} · ${DATA.brand.city}</div></div>
      <div style="text-align:right;font-size:13px;color:#475569"><strong>PROFORMA</strong><br>Fecha: ${new Date().toLocaleDateString("es-PE")}<br>WhatsApp: ${DATA.brand.phoneDisplay}</div></div>
      ${state.customerName || state.customerRuc ? `<p><strong>Cliente:</strong> ${escapeHtml(state.customerName || "-")} &nbsp;|&nbsp; <strong>Empresa/RUC:</strong> ${escapeHtml(state.customerRuc || "-")}</p>` : ""}
      <table><thead><tr><th>SKU</th><th>Producto</th><th style="text-align:center">Cant.</th><th style="text-align:right">P. Unit.</th><th style="text-align:right">Importe</th></tr></thead><tbody>${rows}</tbody></table>
      <div style="margin-top:22px;margin-left:auto;max-width:300px;line-height:1.9">
        ${state.includeIgv ? `<div style="display:flex;justify-content:space-between"><span>Subtotal:</span><strong>${formatCurrency(t.subtotal)}</strong></div><div style="display:flex;justify-content:space-between"><span>IGV (18%):</span><strong>${formatCurrency(t.igvAmount)}</strong></div>` : ""}
        <div style="display:flex;justify-content:space-between;font-size:19px;border-top:2px solid #004C97;padding-top:8px;margin-top:8px;color:#003570"><span>TOTAL:</span><strong>${formatCurrency(t.grandTotal)}</strong></div>
      </div><script>window.print();</script></body></html>`);
    win.document.close();
  }

  function renderCartSummary() {
    const t = computeQuoteTotals();
    const countEl = document.getElementById("navCartCount");
    const totalEl = document.getElementById("navCartTotal");
    if (!countEl || !totalEl) return;
    countEl.textContent = String(t.totalUnits);
    countEl.classList.toggle("is-empty", t.totalUnits === 0);
    if (t.totalUnits > 0) {
      totalEl.textContent = formatCurrency(t.grandTotal);
      totalEl.hidden = false;
    } else {
      totalEl.hidden = true;
    }
  }

  function renderDrawer() {
    const t = computeQuoteTotals();
    const subEl = document.getElementById("drawerSubCount");
    const bodyEl = document.getElementById("drawerBody");
    const footEl = document.getElementById("drawerFooter");
    if (!subEl) return;

    subEl.textContent = `${state.quote.length} ${state.quote.length === 1 ? "producto" : "productos"} · ${t.totalUnits} u.`;

    if (state.quote.length === 0) {
      footEl.hidden = true;
      bodyEl.innerHTML = `
        <div style="text-align:center;padding:56px 16px;">
          <h3 style="font-size:21px;color:#0f172a;">Tu cotizador está vacío</h3>
          <p style="font-size:16px;color:#64748b;margin:10px 0 24px;">
            Agrega productos desde el catálogo y envía tu pedido directo a nuestro WhatsApp ${DATA.brand.phoneDisplay}.
          </p>
          <a href="catalogo.html" class="btn btn--primary">Ir al catálogo</a>
        </div>`;
      return;
    }

    const itemsHtml = state.quote
      .map((entry) => {
        const p = getProductById(entry.productId);
        return `
          <div class="drawer-item">
            <a href="producto.html?id=${encodeURIComponent(p.id)}" class="drawer-item__img">
              <img src="${p.imageUrl}" alt="${escapeHtml(p.name)}" />
            </a>
            <div class="drawer-item__info">
              <div class="drawer-item__top">
                <div>
                  <div style="font-size:12px;font-weight:700;color:#64748b;">${escapeHtml(p.sku)}</div>
                  <a href="producto.html?id=${encodeURIComponent(p.id)}" class="drawer-item__name">${escapeHtml(p.name)}</a>
                </div>
                <button type="button" class="btn-remove" data-remove-item="${p.id}" aria-label="Quitar">✕</button>
              </div>
              <div class="drawer-item__bottom">
                <div class="stepper">
                  <button type="button" data-dec-item="${p.id}">−</button>
                  <span style="min-width:34px;text-align:center;font-size:15px;font-weight:800;">${entry.quantity}</span>
                  <button type="button" data-inc-item="${p.id}">+</button>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:17px;font-weight:800;color:#00234a;">${formatCurrency(p.price * entry.quantity)}</div>
                  <div style="font-size:12.5px;color:#64748b;">${formatCurrency(p.price)} c/u</div>
                </div>
              </div>
            </div>
          </div>`;
      })
      .join("");

    bodyEl.innerHTML = `
      ${itemsHtml}
      <div class="drawer-customer">
        <small>Datos para tu proforma (opcional)</small>
        <div class="drawer-customer__inputs">
          <input type="text" id="drawerNameInput" placeholder="Tu nombre" value="${escapeHtml(state.customerName)}" />
          <input type="text" id="drawerRucInput" placeholder="Empresa o RUC" value="${escapeHtml(state.customerRuc)}" />
        </div>
        <label class="igv-check">
          <input type="checkbox" id="drawerIgvCheck" ${state.includeIgv ? "checked" : ""} />
          Agregar cálculo de IGV (+18%)
        </label>
      </div>`;

    const waHref = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(buildQuoteSummaryText())}`;
    footEl.hidden = false;
    footEl.innerHTML = `
      <div class="totals-list">
        ${state.includeIgv ? `<div class="totals-row"><span>Subtotal (${t.totalUnits} u.)</span><strong>${formatCurrency(t.subtotal)}</strong></div><div class="totals-row"><span>IGV (18%)</span><span>${formatCurrency(t.igvAmount)}</span></div>` : ""}
        <div class="totals-row totals-row--grand"><span>Total (${t.totalUnits} u.)</span><strong>${formatCurrency(t.grandTotal)}</strong></div>
      </div>
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--full">
        ${getWhatsAppIconSvg(22)}
        Enviar al WhatsApp ${DATA.brand.phoneDisplay}
      </a>
      <div class="drawer-secondary-actions">
        <button type="button" id="copyQuoteBtn" class="btn btn--soft btn--sm">Copiar texto</button>
        <button type="button" id="printQuoteBtn" class="btn btn--soft btn--sm">Imprimir proforma</button>
      </div>
      <button type="button" id="clearQuoteBtn" class="btn-link-clear">Vaciar cotización</button>`;
  }

  function addToQuote(productId, quantity) {
    const prod = getProductById(productId);
    if (!prod) return;
    const existing = state.quote.find((i) => i.productId === prod.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      state.quote.push({ productId: prod.id, quantity });
    }
    saveQuote();
    renderCartSummary();
    renderDrawer();
    showToast(`Agregado: ${prod.name} (x${quantity})`);
  }

  function updateQuoteQuantity(productId, newQty) {
    if (newQty <= 0) {
      state.quote = state.quote.filter((i) => i.productId !== productId);
    } else {
      const item = state.quote.find((i) => i.productId === productId);
      if (item) item.quantity = newQty;
    }
    saveQuote();
    renderCartSummary();
    renderDrawer();
  }

  function openDrawer() {
    renderDrawer();
    const el = document.getElementById("quoteDrawerBackdrop");
    if (el) el.hidden = false;
  }

  function closeDrawer() {
    const el = document.getElementById("quoteDrawerBackdrop");
    if (el) el.hidden = true;
  }

  function bindGlobalEvents() {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener("click", () => {
        const open = !mobileMenu.hidden;
        mobileMenu.hidden = open;
        mobileBtn.setAttribute("aria-expanded", String(!open));
      });
    }

    const openCartBtn = document.getElementById("openCartBtn");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    if (openCartBtn) openCartBtn.addEventListener("click", openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);

    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-quick-add]");
      if (addBtn) {
        addToQuote(addBtn.dataset.quickAdd, 1);
        const orig = addBtn.textContent;
        addBtn.textContent = "✓ Agregado";
        setTimeout(() => {
          addBtn.textContent = orig;
        }, 900);
      }
    });

    const drawerBackdrop = document.getElementById("quoteDrawerBackdrop");
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", (e) => {
        if (e.target === drawerBackdrop) {
          closeDrawer();
          return;
        }
        const rem = e.target.closest("[data-remove-item]");
        if (rem) {
          updateQuoteQuantity(rem.dataset.removeItem, 0);
          return;
        }
        const dec = e.target.closest("[data-dec-item]");
        if (dec) {
          const cur = state.quote.find((i) => i.productId === dec.dataset.decItem);
          if (cur) updateQuoteQuantity(cur.productId, cur.quantity - 1);
          return;
        }
        const inc = e.target.closest("[data-inc-item]");
        if (inc) {
          const cur = state.quote.find((i) => i.productId === inc.dataset.incItem);
          if (cur) updateQuoteQuantity(cur.productId, cur.quantity + 1);
          return;
        }
        if (e.target.id === "copyQuoteBtn") {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(buildQuoteSummaryText()).then(() => {
              showToast("Resumen de cotización copiado");
            });
          }
          return;
        }
        if (e.target.id === "printQuoteBtn") {
          printProforma();
          return;
        }
        if (e.target.id === "clearQuoteBtn") {
          state.quote = [];
          saveQuote();
          renderCartSummary();
          renderDrawer();
          showToast("Cotización vaciada");
        }
      });

      drawerBackdrop.addEventListener("input", (e) => {
        if (e.target.id === "drawerNameInput") state.customerName = e.target.value;
        if (e.target.id === "drawerRucInput") state.customerRuc = e.target.value;
      });

      drawerBackdrop.addEventListener("change", (e) => {
        if (e.target.id === "drawerIgvCheck") {
          state.includeIgv = e.target.checked;
          renderCartSummary();
          renderDrawer();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  renderSharedHeader();
  renderSharedFooter();
  injectSharedOverlays();
  renderCartSummary();
  bindGlobalEvents();

  window.GlobalApp = {
    DATA,
    formatCurrency,
    getProductById,
    escapeHtml,
    getWhatsAppIconSvg,
    renderProductCardHtml,
    addToQuote,
    openDrawer,
    showToast,
  };
})();
