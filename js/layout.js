/* ==========================================================================
   GLOBAL — Shell Compartido Multi-Página
   Slogan: "Protegemos lo que más te importa." · Trujillo, Perú
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.GLOBAL_DATA;
  const QUOTE_KEY = "global-web-html-quote-v2";
  const CUSTOMER_KEY = "global-web-html-customer-v1";

  const savedCustomer = loadCustomer();
  const state = {
    quote: loadQuote(),
    customerName: savedCustomer.name,
    customerRuc: savedCustomer.ruc,
    lastCompletedOrder: null,
    quickViewProductId: null,
    quickViewQty: 1,
    toastTimer: null,
  };

  function loadCustomer() {
    try {
      const raw = localStorage.getItem(CUSTOMER_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return { name: p.name || "", ruc: p.ruc || "" };
      }
    } catch (e) {}
    return { name: "", ruc: "" };
  }

  function saveCustomer() {
    try {
      localStorage.setItem(
        CUSTOMER_KEY,
        JSON.stringify({ name: state.customerName, ruc: state.customerRuc })
      );
    } catch (e) {}
  }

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
    const badgeHtml = p.badge
      ? `<div class="product-tags"><span class="promo-tag">${escapeHtml(p.badge)}</span></div>`
      : "";
    const detailHref = `producto.html?id=${encodeURIComponent(p.id)}`;

    return `
      <article class="product-card">
        <div class="product-card__media">
          <button type="button" class="product-quick-btn" data-quick-view="${p.id}" aria-label="Vista rápida de ${escapeHtml(p.name)}" title="Vista rápida">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          ${badgeHtml}
          <a href="${detailHref}" class="product-card__media-link" aria-label="Ver ${escapeHtml(p.name)}">
            <img src="${p.imageUrl}" alt="${escapeHtml(p.name)}" loading="lazy" />
          </a>
        </div>

        <div class="product-card__body">
          <div>
            <div class="product-cat">${escapeHtml(p.category)}</div>
            <h3 class="product-title"><a href="${detailHref}">${escapeHtml(p.name)}</a></h3>
            <p class="product-specs">${escapeHtml(p.specs)}</p>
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
              <a href="${detailHref}" class="btn btn--soft btn--sm card-action-detail">
                Ver detalle
              </a>
            </div>
          </div>
        </div>
      </article>`;
  }

  // ================= HEADER =================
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
          <a href="${waDirect}" target="_blank" rel="noopener noreferrer" class="nav-wa-pill" aria-label="Escribir por WhatsApp">
            <span style="color:#16a34a;display:inline-flex;">${getWhatsAppIconSvg(20)}</span>
            WhatsApp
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
          Escribir por WhatsApp
        </a>
      </div>`;
  }

  // ================= FOOTER =================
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
                <span>WhatsApp</span>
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

      <div id="quickViewBackdrop" class="app-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="Vista rápida de producto">
        <div class="app-modal-sheet" id="quickViewSheet">
          <div class="app-modal-handle" aria-hidden="true"></div>
          <div id="quickViewContent"></div>
        </div>
      </div>

      <a
        href="https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(`Hola ${DATA.brand.name}, vengo de su sitio web y quiero solicitar una cotización.`)}"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-fab"
        aria-label="Escribir a GLOBAL por WhatsApp"
        title="Escribir por WhatsApp"
      >
        ${getWhatsAppIconSvg(34)}
      </a>

      <div id="toastBanner" class="toast" hidden role="status" aria-live="polite"></div>`;

    document.body.appendChild(wrapper);
  }

  // ================= COTIZADOR (TOTAL DIRECTO, SIN IGV APARTE NI CÓDIGOS) =================
  function computeQuoteTotals() {
    let totalUnits = 0;
    let grandTotal = 0;
    state.quote.forEach((entry) => {
      const p = getProductById(entry.productId);
      if (!p) return;
      totalUnits += entry.quantity;
      grandTotal += p.price * entry.quantity;
    });
    return { totalUnits, grandTotal };
  }

  function buildQuoteSummaryText() {
    const t = computeQuoteTotals();
    const lines = [
      `*COTIZACIÓN — ${DATA.brand.name}*`,
      `RUC: ${DATA.brand.ruc}`,
      `${DATA.brand.subtitle} · ${DATA.brand.city}`,
      state.customerName ? `Cliente: ${state.customerName}` : null,
      state.customerRuc ? `Empresa / RUC: ${state.customerRuc}` : null,
      "--------------------------------",
      ...state.quote.map((entry, idx) => {
        const p = getProductById(entry.productId);
        return `${idx + 1}. ${p.name} x ${entry.quantity} ${p.unit} (${formatCurrency(p.price)} c/u) = ${formatCurrency(p.price * entry.quantity)}`;
      }),
      "--------------------------------",
      `Artículos totales: ${t.totalUnits}`,
      `*TOTAL: ${formatCurrency(t.grandTotal)}*`,
      "",
      `_${DATA.brand.slogan}_`,
    ];
    return lines.filter((l) => l !== null).join("\n");
  }

  function buildProformaDocumentHtml() {
    const t = computeQuoteTotals();
    const today = new Date().toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const rows = state.quote
      .map((entry, idx) => {
        const p = getProductById(entry.productId);
        return `
          <tr>
            <td style="text-align:center;color:#64748b;font-weight:700;">${idx + 1}</td>
            <td>
              <strong style="color:#0f172a;font-size:14px;">${escapeHtml(p.name)}</strong>
              <div style="color:#64748b;font-size:12px;margin-top:2px;">${escapeHtml(p.specs)}</div>
            </td>
            <td style="text-align:center;">${escapeHtml(p.unit)}</td>
            <td style="text-align:center;font-weight:700;">${entry.quantity}</td>
            <td style="text-align:right;">${formatCurrency(p.price)}</td>
            <td style="text-align:right;font-weight:800;color:#00234a;">${formatCurrency(p.price * entry.quantity)}</td>
          </tr>`;
      })
      .join("");

    return `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>&nbsp;</title>
    <style>
      @page {
        size: A4 portrait;
        margin: 0;
      }
      * {
        box-sizing: border-box;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      body {
        margin: 0;
        font-family: "Inter", "Segoe UI", Arial, sans-serif;
        background: #ffffff;
        color: #0f172a;
        padding: 14mm 14mm;
      }
      .sheet {
        width: 100%;
        max-width: 100%;
        margin: 0 auto;
        background: #ffffff;
        border: 1.5px solid #d8e4f2;
        border-radius: 14px;
        padding: 24px 26px;
      }
      .sheet-head {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: start;
        gap: 16px;
        padding-bottom: 18px;
        border-bottom: 3px solid #004c97;
      }
      .brand-block {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;
      }
      .brand-logo {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        background: linear-gradient(135deg, #00234a, #0a66c2);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .brand-name { font-size: 25px; font-weight: 900; color: #00234a; line-height: 1; letter-spacing: -0.02em; }
      .brand-slogan { font-size: 13px; font-weight: 700; color: #004c97; margin-top: 3px; }
      .brand-meta { font-size: 11.5px; color: #475569; margin-top: 5px; line-height: 1.45; }
      .brand-socials {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 7px;
      }
      .bsocial {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 11.5px;
        font-weight: 700;
        color: #1e293b;
        white-space: nowrap;
      }
      .bsocial--wa svg { color: #25d366; }
      .bsocial--fb svg { color: #1877f2; }
      .bsocial--tt svg { color: #0f172a; }
      .ruc-box {
        border: 2px solid #004c97;
        border-radius: 12px;
        padding: 12px 16px;
        text-align: center;
        min-width: 195px;
        flex-shrink: 0;
        background: #f6faff;
      }
      .ruc-box__ruc { font-size: 13.5px; font-weight: 800; color: #00234a; white-space: nowrap; }
      .ruc-box__title {
        background: #004c97;
        color: #fff;
        font-size: 12.5px;
        font-weight: 800;
        letter-spacing: 0.08em;
        padding: 5px 10px;
        border-radius: 7px;
        margin-top: 7px;
      }
      .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin: 18px 0;
        background: #f8fbff;
        border: 1px solid #d8e4f2;
        border-radius: 12px;
        padding: 13px 16px;
        font-size: 12.5px;
      }
      .info-grid div { line-height: 1.6; }
      .info-grid strong { color: #00234a; }
      table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
      thead th {
        background: #003570;
        color: #fff;
        padding: 10px 9px;
        text-align: left;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      tbody tr:nth-child(even) { background: #f8fbff; }
      tbody td { padding: 10px 9px; border-bottom: 1px solid #e2e8f0; vertical-align: middle; }
      .summary-wrap {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 18px;
        margin-top: 20px;
      }
      .notes-box {
        font-size: 12px;
        color: #475569;
        line-height: 1.55;
        background: #f8fbff;
        border-left: 4px solid #004c97;
        padding: 10px 13px;
        border-radius: 0 10px 10px 0;
      }
      .total-card {
        min-width: 235px;
        background: #eef5fc;
        border: 2px solid #004c97;
        color: #000000;
        border-radius: 12px;
        padding: 14px 18px;
      }
      .total-card__row {
        display: flex;
        justify-content: space-between;
        font-size: 12.5px;
        color: #334155;
        margin-bottom: 7px;
      }
      .total-card__grand {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        font-size: 15px;
        font-weight: 900;
        color: #000000;
        border-top: 2px solid #cbd5e1;
        padding-top: 8px;
      }
      .total-card__grand strong {
        font-size: 24px;
        font-weight: 900;
        color: #000000;
      }
    </style>
  </head>
  <body>
    <div class="sheet">
      <div class="sheet-head">
        <div class="brand-block">
          <div class="brand-logo">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <path d="M16 4.5L26 10.2V21.8L16 27.5L6 21.8V10.2L16 4.5Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M6.4 10.5L16 16L25.6 10.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16 16V27.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <div class="brand-name">${escapeHtml(DATA.brand.name)}</div>
            <div class="brand-slogan">${escapeHtml(DATA.brand.slogan)}</div>
            <div class="brand-meta">
              ${escapeHtml(DATA.brand.subtitle)} · ${escapeHtml(DATA.brand.region)}
            </div>
            <div class="brand-socials">
              <span class="bsocial bsocial--wa">${getWhatsAppIconSvg(15)} ${escapeHtml(DATA.brand.phoneDisplay)}</span>
              <span class="bsocial bsocial--fb">${getFacebookIconSvg(14)} @global.per</span>
              <span class="bsocial bsocial--tt">${getTikTokIconSvg(14)} @global.peru7</span>
            </div>
          </div>
        </div>

        <div class="ruc-box">
          <div class="ruc-box__ruc">R.U.C. ${escapeHtml(DATA.brand.ruc)}</div>
          <div class="ruc-box__title">COTIZACIÓN</div>
        </div>
      </div>

      <div class="info-grid">
        <div>
          <strong>Cliente:</strong> ${escapeHtml(state.customerName || "Cliente General")}<br/>
          <strong>Empresa / RUC:</strong> ${escapeHtml(state.customerRuc || "—")}
        </div>
        <div>
          <strong>Fecha de emisión:</strong> ${escapeHtml(today)}<br/>
          <strong>Validez:</strong> 7 días · <strong>Moneda:</strong> Soles (S/)
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="text-align:center;width:40px;">#</th>
            <th>Producto / Presentación</th>
            <th style="text-align:center;width:76px;">Unidad</th>
            <th style="text-align:center;width:62px;">Cant.</th>
            <th style="text-align:right;width:96px;">P. Unit.</th>
            <th style="text-align:right;width:104px;">Importe</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>

      <div class="summary-wrap">
        <div class="notes-box">
          <strong>Condiciones comerciales:</strong><br/>
          • Precios expresados en Soles (S/).<br/>
          • Entregas coordinadas en Trujillo y envíos a todo el Perú por agencia.<br/>
          • Confirmación de pedido y stock por WhatsApp.
        </div>

        <div class="total-card">
          <div class="total-card__row">
            <span>Total de artículos:</span>
            <strong>${t.totalUnits}</strong>
          </div>
          <div class="total-card__grand">
            <span>TOTAL:</span>
            <strong>${formatCurrency(t.grandTotal)}</strong>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`;
  }

  function printProforma() {
    saveCustomer();
    const existingFrame = document.getElementById("globalPrintFrame");
    if (existingFrame) existingFrame.remove();

    const iframe = document.createElement("iframe");
    iframe.id = "globalPrintFrame";
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.style.visibility = "hidden";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(buildProformaDocumentHtml());
    doc.close();

    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }, 150);
  }

  function downloadProformaDoc() {
    const html = buildProformaDocumentHtml();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const fileName = "Cotizacion-GLOBAL.html";

    if (navigator.canShare && typeof File !== "undefined") {
      try {
        const file = new File([blob], fileName, { type: "text/html" });
        if (navigator.canShare({ files: [file] })) {
          navigator
            .share({
              title: "Cotización — GLOBAL",
              text: buildQuoteSummaryText(),
              files: [file],
            })
            .catch(() => {});
          return;
        }
      } catch (e) {
        // Continúa con descarga directa
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Documento descargado listo para adjuntar en WhatsApp");
  }

  function syncMobileNav() {
    if (window.GlobalMobileNav && typeof window.GlobalMobileNav.updateBadge === "function") {
      const t = computeQuoteTotals();
      window.GlobalMobileNav.updateBadge(t.totalUnits);
    }
  }

  function bounceCartButton() {
    const isMobile = window.innerWidth <= 768;
    if (isMobile && window.GlobalMobileNav && typeof window.GlobalMobileNav.bounce === "function") {
      window.GlobalMobileNav.bounce();
    }

    const desktopCartBtn = document.getElementById("openCartBtn");
    if (desktopCartBtn) {
      desktopCartBtn.classList.remove("is-bouncing");
      void desktopCartBtn.offsetWidth;
      desktopCartBtn.classList.add("is-bouncing");
      setTimeout(() => {
        desktopCartBtn.classList.remove("is-bouncing");
      }, 520);
    }
  }

  function animateFlyToCart(sourceEl, fallbackImageUrl) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      bounceCartButton();
      return;
    }

    // Detectar imagen de origen desde la tarjeta, galería, modal o botón
    let imgEl = null;
    if (sourceEl) {
      if (sourceEl.tagName === "IMG") {
        imgEl = sourceEl;
      } else {
        const card = sourceEl.closest(".product-card, .app-modal-sheet, .product-detail-grid");
        if (card) {
          imgEl = card.querySelector("img");
        }
      }
    }

    const imgSrc = (imgEl && (imgEl.currentSrc || imgEl.src)) || fallbackImageUrl;
    if (!imgSrc) {
      bounceCartButton();
      return;
    }

    // Destino: botón central de la barra inferior en móvil (<= 768px) o botón de carrito en cabecera
    const mobileTarget =
      window.innerWidth <= 768 &&
      window.GlobalMobileNav &&
      typeof window.GlobalMobileNav.getCartTarget === "function"
        ? window.GlobalMobileNav.getCartTarget()
        : null;
    const targetEl = mobileTarget || document.getElementById("openCartBtn");
    if (!targetEl) {
      bounceCartButton();
      return;
    }

    const originNode = imgEl || sourceEl;
    const originRect = originNode.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    if (originRect.width === 0 && originRect.height === 0) {
      bounceCartButton();
      return;
    }

    const startSize = Math.min(Math.max(originRect.width * 0.65, 56), 92);
    const startX = originRect.left + originRect.width / 2 - startSize / 2;
    const startY = originRect.top + originRect.height / 2 - startSize / 2;
    const endX = targetRect.left + targetRect.width / 2 - startSize / 2;
    const endY = targetRect.top + targetRect.height / 2 - startSize / 2;

    // Punto de control para un arco parabólico elegante
    const ctrlX = (startX + endX) / 2;
    const ctrlY = Math.min(startY, endY) - Math.max(70, Math.min(130, Math.abs(endY - startY) * 0.35));

    const clone = document.createElement("img");
    clone.src = imgSrc;
    clone.alt = "";
    clone.className = "flying-product-clone";
    clone.style.width = `${startSize}px`;
    clone.style.height = `${startSize}px`;
    clone.style.left = "0px";
    clone.style.top = "0px";
    clone.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;
    document.body.appendChild(clone);

    const duration = 560;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      // Ease out cubic suave
      const t = 1 - Math.pow(1 - rawT, 3);
      const inv = 1 - t;

      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
      const scale = 1 - 0.76 * t;
      const rotate = -14 * t;
      const opacity = rawT > 0.82 ? Math.max(0, 1 - (rawT - 0.82) / 0.18) : 1;

      clone.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      clone.style.opacity = String(opacity);

      if (rawT < 1) {
        requestAnimationFrame(step);
      } else {
        clone.remove();
        bounceCartButton();
      }
    }

    requestAnimationFrame(step);
  }

  function renderCartSummary() {
    const t = computeQuoteTotals();
    const countEl = document.getElementById("navCartCount");
    const totalEl = document.getElementById("navCartTotal");
    if (countEl && totalEl) {
      countEl.textContent = String(t.totalUnits);
      countEl.classList.toggle("is-empty", t.totalUnits === 0);
      if (t.totalUnits > 0) {
        totalEl.textContent = formatCurrency(t.grandTotal);
        totalEl.hidden = false;
      } else {
        totalEl.hidden = true;
      }
    }
    syncMobileNav();
  }

  function completeWhatsAppOrder() {
    if (state.quote.length === 0) return;
    saveCustomer();
    const t = computeQuoteTotals();
    const summaryText = buildQuoteSummaryText();
    const waHref = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;

    state.lastCompletedOrder = {
      items: state.quote.map((entry) => {
        const p = getProductById(entry.productId);
        return {
          name: p.name,
          unit: p.unit,
          quantity: entry.quantity,
          price: p.price,
          subtotal: p.price * entry.quantity,
        };
      }),
      totalUnits: t.totalUnits,
      grandTotal: t.grandTotal,
      customerName: state.customerName.trim(),
      customerRuc: state.customerRuc.trim(),
      whatsappUrl: waHref,
      time: new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }),
    };

    // Abrir WhatsApp en nueva pestaña/app
    window.open(waHref, "_blank", "noopener,noreferrer");

    // Vaciar el carrito automáticamente y mostrar confirmación dentro del carrito
    state.quote = [];
    saveQuote();
    renderCartSummary();
    renderDrawer();
  }

  function renderDrawer() {
    const t = computeQuoteTotals();
    const subEl = document.getElementById("drawerSubCount");
    const bodyEl = document.getElementById("drawerBody");
    const footEl = document.getElementById("drawerFooter");
    if (!subEl) return;

    // Vista de confirmación tras enviar el pedido por WhatsApp
    if (state.quote.length === 0 && state.lastCompletedOrder) {
      const order = state.lastCompletedOrder;
      subEl.textContent = `Pedido enviado · ${order.time}`;
      footEl.hidden = true;

      const customerHtml =
        order.customerName || order.customerRuc
          ? `<div class="cart-order-sent__customer">
               ${order.customerName ? `<div><strong>Cliente:</strong> ${escapeHtml(order.customerName)}</div>` : ""}
               ${order.customerRuc ? `<div><strong>Empresa / RUC:</strong> ${escapeHtml(order.customerRuc)}</div>` : ""}
             </div>`
          : "";

      const summaryRowsHtml = order.items
        .map(
          (item) => `
          <div class="cart-order-sent__row">
            <span><strong>${item.quantity} ×</strong> ${escapeHtml(item.name)}</span>
            <strong>${formatCurrency(item.subtotal)}</strong>
          </div>`
        )
        .join("");

      bodyEl.innerHTML = `
        <div class="cart-order-sent">
          <div class="cart-order-sent__icon" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </div>
          <h3>¡Pedido listo en WhatsApp!</h3>
          <p class="cart-order-sent__lead">
            Abrimos WhatsApp con tu detalle listo para enviar y vaciamos tu carrito automáticamente.
          </p>

          <div class="cart-order-sent__summary">
            <div class="cart-order-sent__summary-head">
              <span>Resumen del pedido</span>
              <span>${order.totalUnits} ${order.totalUnits === 1 ? "artículo" : "artículos"}</span>
            </div>
            ${customerHtml}
            <div class="cart-order-sent__items">
              ${summaryRowsHtml}
            </div>
            <div class="cart-order-sent__total">
              <span>TOTAL</span>
              <strong>${formatCurrency(order.grandTotal)}</strong>
            </div>
          </div>

          <div class="cart-order-sent__actions">
            <a
              href="${order.whatsappUrl}"
              target="_blank"
              rel="noopener noreferrer"
              id="reopenWhatsAppBtn"
              class="btn btn--whatsapp btn--full"
            >
              ${getWhatsAppIconSvg(20)}
              Abrir WhatsApp nuevamente
            </a>
            <button type="button" id="newOrderBtn" class="btn btn--soft btn--full">
              Hacer un nuevo pedido
            </button>
          </div>
        </div>`;
      return;
    }

    subEl.textContent = `${state.quote.length} ${state.quote.length === 1 ? "producto" : "productos"} · ${t.totalUnits} u.`;

    if (state.quote.length === 0) {
      footEl.hidden = true;
      bodyEl.innerHTML = `
        <div style="text-align:center;padding:56px 16px;">
          <h3 style="font-size:21px;color:#0f172a;">Tu cotizador está vacío</h3>
          <p style="font-size:16px;color:#64748b;margin:10px 0 24px;">
            Agrega productos desde el catálogo y envía tu pedido directo por WhatsApp.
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

    bodyEl.innerHTML = itemsHtml;

    footEl.hidden = false;
    footEl.innerHTML = `
      <div class="drawer-customer">
        <small>Datos para la cotización (opcional)</small>
        <div class="drawer-customer__inputs">
          <input type="text" id="drawerNameInput" placeholder="Tu nombre" value="${escapeHtml(state.customerName)}" />
          <input type="text" id="drawerRucInput" placeholder="Empresa o RUC" value="${escapeHtml(state.customerRuc)}" />
        </div>
      </div>
      <div class="totals-list">
        <div class="totals-row totals-row--grand"><span>Total (${t.totalUnits} u.)</span><strong>${formatCurrency(t.grandTotal)}</strong></div>
      </div>
      <button type="button" id="sendWhatsAppOrderBtn" class="btn btn--whatsapp btn--full btn--sm">
        ${getWhatsAppIconSvg(19)}
        Enviar pedido por WhatsApp
      </button>
      <div class="drawer-secondary-actions">
        <button type="button" id="printQuoteBtn" class="btn btn--soft btn--sm">Imprimir / PDF</button>
        <button type="button" id="downloadQuoteBtn" class="btn btn--soft btn--sm">Descargar doc.</button>
      </div>
      <div class="drawer-bottom-links">
        <button type="button" id="copyQuoteBtn" class="btn-link-clear" style="color:#004c97;">Copiar texto</button>
        <button type="button" id="clearQuoteBtn" class="btn-link-clear">Vaciar cotización</button>
      </div>`;
  }

  // ================= MODAL BOTTOM SHEET (VISTA RÁPIDA) =================
  function renderQuickView() {
    const mount = document.getElementById("quickViewContent");
    if (!mount || !state.quickViewProductId) return;
    const p = getProductById(state.quickViewProductId);
    if (!p) return;

    const qty = Math.max(1, state.quickViewQty);
    const total = p.price * qty;
    const detailHref = `producto.html?id=${encodeURIComponent(p.id)}`;

    mount.innerHTML = `
      <div class="qv-header">
        <span class="qv-cat">${escapeHtml(p.category)}</span>
        <button type="button" id="closeQuickViewBtn" class="qv-close" aria-label="Cerrar vista rápida">✕</button>
      </div>
      <div class="qv-body">
        <div class="qv-media">
          <img src="${p.imageUrl}" alt="${escapeHtml(p.name)}" id="qvProductImg" />
        </div>
        <div class="qv-info">
          <h3>${escapeHtml(p.name)}</h3>
          <p class="qv-specs">${escapeHtml(p.specs)}</p>
          <p class="qv-desc">${escapeHtml(p.description)}</p>
          <div class="qv-price-row">
            <strong>${formatCurrency(p.price)}</strong>
            <span>/ ${escapeHtml(p.unit)}</span>
          </div>
          <div class="qv-buy-row">
            <div class="stepper">
              <button type="button" id="qvDecBtn" aria-label="Disminuir">−</button>
              <span class="qv-qty-val">${qty}</span>
              <button type="button" id="qvIncBtn" aria-label="Aumentar">+</button>
            </div>
            <button type="button" id="qvAddBtn" class="btn btn--primary btn--flex">
              + Agregar · ${formatCurrency(total)}
            </button>
          </div>
          <a href="${detailHref}" class="qv-detail-link">Ver ficha técnica completa →</a>
        </div>
      </div>`;
  }

  function openQuickView(productId) {
    const p = getProductById(productId);
    if (!p) return;
    state.quickViewProductId = p.id;
    state.quickViewQty = 1;
    renderQuickView();
    const backdrop = document.getElementById("quickViewBackdrop");
    if (backdrop) {
      backdrop.hidden = false;
      document.body.classList.add("has-modal-open");
    }
  }

  function closeQuickView() {
    const backdrop = document.getElementById("quickViewBackdrop");
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("has-modal-open");
  }

  function addToQuote(productId, quantity, sourceEl) {
    const prod = getProductById(productId);
    if (!prod) return;
    // Si había una confirmación de pedido anterior, limpiar al comenzar nuevo pedido
    state.lastCompletedOrder = null;

    const existing = state.quote.find((i) => i.productId === prod.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      state.quote.push({ productId: prod.id, quantity });
    }
    saveQuote();
    renderCartSummary();
    renderDrawer();

    if (sourceEl) {
      animateFlyToCart(sourceEl, prod.imageUrl);
    } else {
      bounceCartButton();
    }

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
    if (el) {
      el.hidden = false;
      document.body.classList.add("has-modal-open");
    }
  }

  function closeDrawer() {
    const el = document.getElementById("quoteDrawerBackdrop");
    if (el) el.hidden = true;
    document.body.classList.remove("has-modal-open");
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
        addToQuote(addBtn.dataset.quickAdd, 1, addBtn);
        const orig = addBtn.textContent;
        addBtn.textContent = "✓ Agregado";
        setTimeout(() => {
          addBtn.textContent = orig;
        }, 900);
        return;
      }

      const qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        e.preventDefault();
        openQuickView(qvBtn.dataset.quickView);
      }
    });

    const quickViewBackdrop = document.getElementById("quickViewBackdrop");
    if (quickViewBackdrop) {
      quickViewBackdrop.addEventListener("click", (e) => {
        if (e.target === quickViewBackdrop || e.target.id === "closeQuickViewBtn") {
          closeQuickView();
          return;
        }
        if (e.target.id === "qvDecBtn") {
          state.quickViewQty = Math.max(1, state.quickViewQty - 1);
          renderQuickView();
          return;
        }
        if (e.target.id === "qvIncBtn") {
          state.quickViewQty += 1;
          renderQuickView();
          return;
        }
        if (e.target.id === "qvAddBtn" && state.quickViewProductId) {
          const img = document.getElementById("qvProductImg");
          const pid = state.quickViewProductId;
          const qty = state.quickViewQty;
          addToQuote(pid, qty, img);
          closeQuickView();
        }
      });
    }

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
        if (e.target.closest("#sendWhatsAppOrderBtn")) {
          completeWhatsAppOrder();
          return;
        }
        if (e.target.id === "newOrderBtn") {
          state.lastCompletedOrder = null;
          renderDrawer();
          closeDrawer();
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
        if (e.target.id === "downloadQuoteBtn") {
          downloadProformaDoc();
          return;
        }
        if (e.target.id === "clearQuoteBtn") {
          state.quote = [];
          state.lastCompletedOrder = null;
          saveQuote();
          renderCartSummary();
          renderDrawer();
          showToast("Cotización vaciada");
        }
      });

      drawerBackdrop.addEventListener("input", (e) => {
        if (e.target.id === "drawerNameInput") {
          state.customerName = e.target.value;
          saveCustomer();
        }
        if (e.target.id === "drawerRucInput") {
          state.customerRuc = e.target.value;
          saveCustomer();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeQuickView();
      }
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
    animateFlyToCart,
    bounceCartButton,
    openQuickView,
    closeQuickView,
    openDrawer,
    closeDrawer,
    syncMobileNav,
    showToast,
  };
})();
