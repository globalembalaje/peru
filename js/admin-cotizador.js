/* ==========================================================================
   GLOBAL — Cotizador Privado con Precios Editables (Solo Administrador)
   CLAVE DE ACCESO POR DEFECTO: "global2026" (cámbiala abajo en ACCESS_KEY)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.GLOBAL_DATA;

  // Cambia aquí tu clave privada cuando desees:
  const ACCESS_KEY = "global2026";
  const SESSION_UNLOCK_KEY = "global-admin-unlocked-v1";
  const DRAFT_STORAGE_KEY = "global-admin-quote-v1";

  const DEFAULT_NOTES =
    "• Precios expresados en Soles (S/).\n• Entregas coordinadas en Trujillo y envíos a todo el Perú por agencia.\n• Confirmación de pedido y stock por WhatsApp.";

  const state = loadDraft();
  let pickerCategory = "Todos";
  let pickerQuery = "";
  let toastTimer = null;

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          clientName: parsed.clientName || "",
          clientRuc: parsed.clientRuc || "",
          clientPhone: parsed.clientPhone || "",
          validity: parsed.validity || "7 días",
          notes: parsed.notes !== undefined ? parsed.notes : DEFAULT_NOTES,
          extraDiscount: Number(parsed.extraDiscount) || 0,
          items: Array.isArray(parsed.items) ? parsed.items : [],
        };
      }
    } catch (e) {}
    return {
      clientName: "",
      clientRuc: "",
      clientPhone: "",
      validity: "7 días",
      notes: DEFAULT_NOTES,
      extraDiscount: 0,
      items: [],
    };
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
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

  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = "✓ " + msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function getWhatsAppIconSvg(size) {
    const s = size || 16;
    return `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.002 3.2C8.944 3.2 3.2 8.942 3.2 16c0 2.256.59 4.46 1.71 6.4L3.1 28.9l6.678-1.752A12.74 12.74 0 0 0 16.002 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8Zm0 23.434c-2.066 0-4.084-.554-5.84-1.6l-.418-.248-3.962 1.04 1.058-3.862-.272-.432a10.576 10.576 0 0 1-1.622-5.632c0-5.852 4.762-10.614 10.618-10.614 2.836 0 5.502 1.106 7.506 3.112a10.548 10.548 0 0 1 3.11 7.504c0 5.854-4.762 10.616-10.616 10.616Zm5.822-7.954c-.32-.16-1.888-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.214.32-.826 1.038-1.012 1.252-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.478-.56.16-.186.214-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.718-1.732-.984-2.372-.26-.624-.524-.54-.718-.55l-.612-.01c-.214 0-.56.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.214 2.252 3.438 5.456 4.82.762.33 1.358.526 1.822.674.766.244 1.462.21 2.014.128.614-.092 1.888-.772 2.154-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.612-.372Z"/></svg>`;
  }

  function getFacebookIconSvg(size) {
    const s = size || 14;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.5-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z"/></svg>`;
  }

  function getTikTokIconSvg(size) {
    const s = size || 14;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.048.87.14V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3.13 15.68 6.34 6.34 0 0 0 15.81 15.68V8.73a8.16 8.16 0 0 0 4.77 1.52V6.81a4.85 4.85 0 0 1-.99-.12Z"/></svg>`;
  }

  // ================= BLOQUEO / ACCESO PRIVADO =================
  function checkAccess() {
    const unlocked = sessionStorage.getItem(SESSION_UNLOCK_KEY) === "1";
    document.getElementById("lockScreen").hidden = unlocked;
    document.getElementById("adminApp").hidden = !unlocked;
    if (unlocked) {
      hydrateInputs();
      renderPicker();
      renderQuoteTable();
    }
  }

  function bindLockEvents() {
    const lockForm = document.getElementById("lockForm");
    const pinInput = document.getElementById("accessPin");
    const errEl = document.getElementById("lockError");

    lockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (pinInput.value.trim() === ACCESS_KEY) {
        sessionStorage.setItem(SESSION_UNLOCK_KEY, "1");
        errEl.hidden = true;
        pinInput.value = "";
        checkAccess();
      } else {
        errEl.hidden = false;
        pinInput.select();
      }
    });

    document.getElementById("lockNowBtn").addEventListener("click", () => {
      sessionStorage.removeItem(SESSION_UNLOCK_KEY);
      checkAccess();
    });
  }

  // ================= PANEL IZQUIERDO: CATÁLOGO =================
  function renderPicker() {
    const catsEl = document.getElementById("pickerCats");
    const listEl = document.getElementById("pickerList");
    const allCats = ["Todos", ...DATA.categories.map((c) => c.id)];

    catsEl.innerHTML = allCats
      .map(
        (c) => `
        <button type="button" class="picker-cat-btn ${pickerCategory === c ? "is-active" : ""}" data-pcat="${escapeHtml(c)}">
          ${escapeHtml(c)}
        </button>`
      )
      .join("");

    const q = pickerQuery.trim().toLowerCase();
    const filtered = DATA.products.filter((p) => {
      const okCat = pickerCategory === "Todos" || p.category === pickerCategory;
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.specs.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return okCat && okQ;
    });

    document.getElementById("pickerCount").textContent = `${filtered.length} productos`;

    listEl.innerHTML = filtered
      .map(
        (p) => `
        <div class="picker-item">
          <img src="${p.imageUrl}" alt="${escapeHtml(p.name)}" />
          <div class="picker-item__info">
            <div class="picker-item__name">${escapeHtml(p.name)}</div>
            <div class="picker-item__meta">${formatCurrency(p.price)} / ${escapeHtml(p.unit)}</div>
          </div>
          <button type="button" class="btn btn--primary btn--sm" data-add-prod="${p.id}">+ Agregar</button>
        </div>`
      )
      .join("");
  }

  function addCatalogProduct(prodId) {
    const p = DATA.products.find((item) => item.id === prodId);
    if (!p) return;
    const existing = state.items.find((i) => i.sourceId === p.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.items.push({
        uid: "row-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        sourceId: p.id,
        name: p.name,
        specs: p.specs,
        unit: p.unit,
        quantity: 1,
        unitPrice: p.price,
        basePrice: p.price,
      });
    }
    saveDraft();
    renderQuoteTable();
    showToast("Agregado: " + p.name);
  }

  // ================= PANEL DERECHO: COTIZACIÓN EDITABLE =================
  function hydrateInputs() {
    document.getElementById("admClientName").value = state.clientName;
    document.getElementById("admClientRuc").value = state.clientRuc;
    document.getElementById("admClientPhone").value = state.clientPhone;
    document.getElementById("admValidity").value = state.validity;
    document.getElementById("admNotes").value = state.notes;
    document.getElementById("admExtraDiscount").value = state.extraDiscount;
  }

  function computeTotals() {
    let totalUnits = 0;
    let subtotal = 0;
    state.items.forEach((item) => {
      const q = Math.max(0, Number(item.quantity) || 0);
      const pr = Math.max(0, Number(item.unitPrice) || 0);
      totalUnits += q;
      subtotal += q * pr;
    });
    const discount = Math.min(subtotal, Math.max(0, Number(state.extraDiscount) || 0));
    const grandTotal = Math.max(0, subtotal - discount);
    return { totalUnits, subtotal, discount, grandTotal };
  }

  function updateSummaryNumbersOnly() {
    const t = computeTotals();
    document.getElementById("admTotalUnits").textContent = String(t.totalUnits);
    document.getElementById("admGrandTotal").textContent = formatCurrency(t.grandTotal);

    const subRow = document.getElementById("admSubtotalRow");
    const discRow = document.getElementById("admDiscountRow");
    if (t.discount > 0) {
      subRow.hidden = false;
      discRow.hidden = false;
      document.getElementById("admSubtotalVal").textContent = formatCurrency(t.subtotal);
      document.getElementById("admDiscountVal").textContent = "-" + formatCurrency(t.discount);
    } else {
      subRow.hidden = true;
      discRow.hidden = true;
    }
  }

  function renderQuoteTable() {
    const tbody = document.getElementById("adminQuoteBody");
    if (state.items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;padding:34px 16px;color:#64748b;">
            Agrega productos desde el catálogo de la izquierda o crea un ítem personalizado abajo.
          </td>
        </tr>`;
      updateSummaryNumbersOnly();
      return;
    }

    tbody.innerHTML = state.items
      .map((item, idx) => {
        const lineTotal = (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
        const modified = item.basePrice !== null && Math.abs(Number(item.unitPrice) - Number(item.basePrice)) > 0.001;
        return `
          <tr data-row-uid="${item.uid}">
            <td style="text-align:center;font-weight:700;color:#64748b;">${idx + 1}</td>
            <td>
              <input type="text" class="inline-input" data-field="name" value="${escapeHtml(item.name)}" aria-label="Nombre del producto" />
              <input type="text" class="inline-input" data-field="specs" value="${escapeHtml(item.specs || "")}" placeholder="Descripción opcional" style="margin-top:4px;font-size:12px;font-weight:500;color:#475569;padding:4px 8px;" aria-label="Descripción" />
            </td>
            <td>
              <input type="text" class="inline-input inline-input--unit" data-field="unit" value="${escapeHtml(item.unit)}" aria-label="Unidad" />
            </td>
            <td>
              <input type="number" class="inline-input inline-input--qty" data-field="quantity" min="1" value="${item.quantity}" aria-label="Cantidad" />
            </td>
            <td>
              <input type="number" class="inline-input inline-input--price" data-field="unitPrice" step="0.10" min="0" value="${Number(item.unitPrice).toFixed(2)}" aria-label="Precio unitario" />
              ${
                modified
                  ? `<div class="price-hint"><span>Catálogo: ${formatCurrency(item.basePrice)}</span><button type="button" class="btn-reset-price" data-reset-row="${item.uid}" title="Restaurar precio de catálogo">↺</button></div>`
                  : ""
              }
            </td>
            <td style="text-align:right;font-weight:800;color:#00234a;white-space:nowrap;" data-line-total="${item.uid}">
              ${formatCurrency(lineTotal)}
            </td>
            <td style="text-align:center;">
              <button type="button" class="btn-remove" data-del-row="${item.uid}" aria-label="Eliminar fila">✕</button>
            </td>
          </tr>`;
      })
      .join("");

    updateSummaryNumbersOnly();
  }

  // ================= DOCUMENTO DE IMPRESIÓN / PDF (MISMO DISEÑO OFICIAL) =================
  function buildPrintableHtml() {
    const t = computeTotals();
    const today = new Date().toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const rows = state.items
      .map((item, idx) => {
        const q = Math.max(0, Number(item.quantity) || 0);
        const pr = Math.max(0, Number(item.unitPrice) || 0);
        return `
          <tr>
            <td style="text-align:center;color:#64748b;font-weight:700;">${idx + 1}</td>
            <td>
              <strong style="color:#0f172a;font-size:14px;">${escapeHtml(item.name)}</strong>
              ${item.specs ? `<div style="color:#64748b;font-size:12px;margin-top:2px;">${escapeHtml(item.specs)}</div>` : ""}
            </td>
            <td style="text-align:center;">${escapeHtml(item.unit)}</td>
            <td style="text-align:center;font-weight:700;">${q}</td>
            <td style="text-align:right;">${formatCurrency(pr)}</td>
            <td style="text-align:right;font-weight:800;color:#00234a;">${formatCurrency(q * pr)}</td>
          </tr>`;
      })
      .join("");

    const notesHtml = escapeHtml(state.notes || DEFAULT_NOTES).replace(/\n/g, "<br/>");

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
        min-width: 240px;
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
        margin-bottom: 6px;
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
        margin-top: 6px;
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
          <strong>Cliente:</strong> ${escapeHtml(state.clientName || "Cliente General")}<br/>
          <strong>Empresa / RUC:</strong> ${escapeHtml(state.clientRuc || "—")}
        </div>
        <div>
          <strong>Fecha de emisión:</strong> ${escapeHtml(today)}<br/>
          <strong>Validez:</strong> ${escapeHtml(state.validity || "7 días")} · <strong>Moneda:</strong> Soles (S/)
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
          ${notesHtml}
        </div>

        <div class="total-card">
          <div class="total-card__row">
            <span>Total de artículos:</span>
            <strong>${t.totalUnits}</strong>
          </div>
          ${
            t.discount > 0
              ? `<div class="total-card__row"><span>Subtotal:</span><strong>${formatCurrency(t.subtotal)}</strong></div>
                 <div class="total-card__row" style="color:#15803d;font-weight:700;"><span>Descuento:</span><strong>-${formatCurrency(t.discount)}</strong></div>`
              : ""
          }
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

  function buildWhatsAppText() {
    const t = computeTotals();
    const lines = [
      `*COTIZACIÓN — ${DATA.brand.name}*`,
      `RUC: ${DATA.brand.ruc}`,
      `${DATA.brand.subtitle} · ${DATA.brand.city}`,
      state.clientName ? `Cliente: ${state.clientName}` : null,
      state.clientRuc ? `Empresa / RUC: ${state.clientRuc}` : null,
      "--------------------------------",
      ...state.items.map((item, idx) => {
        const q = Math.max(0, Number(item.quantity) || 0);
        const pr = Math.max(0, Number(item.unitPrice) || 0);
        return `${idx + 1}. ${item.name} x ${q} ${item.unit} (${formatCurrency(pr)} c/u) = ${formatCurrency(q * pr)}`;
      }),
      "--------------------------------",
      `Artículos totales: ${t.totalUnits}`,
      t.discount > 0 ? `Subtotal: ${formatCurrency(t.subtotal)}` : null,
      t.discount > 0 ? `Descuento: -${formatCurrency(t.discount)}` : null,
      `*TOTAL: ${formatCurrency(t.grandTotal)}*`,
      "",
      `_${DATA.brand.slogan}_`,
    ];
    return lines.filter((l) => l !== null).join("\n");
  }

  function printDirectly() {
    if (state.items.length === 0) {
      showToast("Agrega al menos un producto antes de imprimir");
      return;
    }
    const existing = document.getElementById("adminPrintFrame");
    if (existing) existing.remove();

    const iframe = document.createElement("iframe");
    iframe.id = "adminPrintFrame";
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
    doc.write(buildPrintableHtml());
    doc.close();

    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }, 150);
  }

  function downloadDoc() {
    if (state.items.length === 0) {
      showToast("Agrega al menos un producto primero");
      return;
    }
    const html = buildPrintableHtml();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const fileName = "Cotizacion-GLOBAL.html";
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Documento descargado");
  }

  function sendWhatsApp() {
    if (state.items.length === 0) {
      showToast("Agrega al menos un producto primero");
      return;
    }
    const digits = (state.clientPhone || "").replace(/\D/g, "");
    const targetPhone = digits.length === 9 ? "51" + digits : digits;
    const base = targetPhone ? `https://wa.me/${targetPhone}` : "https://wa.me/";
    window.open(`${base}?text=${encodeURIComponent(buildWhatsAppText())}`, "_blank", "noopener");
  }

  // ================= EVENTOS DEL EDITOR =================
  function bindAppEvents() {
    document.getElementById("pickerSearch").addEventListener("input", (e) => {
      pickerQuery = e.target.value;
      renderPicker();
    });

    document.getElementById("pickerCats").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pcat]");
      if (!btn) return;
      pickerCategory = btn.dataset.pcat;
      renderPicker();
    });

    document.getElementById("pickerList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-prod]");
      if (btn) addCatalogProduct(btn.dataset.addProd);
    });

    // Inputs de cliente y condiciones
    const bindField = (id, key, isNum) => {
      document.getElementById(id).addEventListener("input", (e) => {
        state[key] = isNum ? Math.max(0, parseFloat(e.target.value) || 0) : e.target.value;
        saveDraft();
        if (isNum) updateSummaryNumbersOnly();
      });
    };
    bindField("admClientName", "clientName", false);
    bindField("admClientRuc", "clientRuc", false);
    bindField("admClientPhone", "clientPhone", false);
    bindField("admValidity", "validity", false);
    bindField("admNotes", "notes", false);
    bindField("admExtraDiscount", "extraDiscount", true);

    // Edición inline de tabla (nombre, specs, unidad, cantidad, precio unitario)
    const tbody = document.getElementById("adminQuoteBody");
    tbody.addEventListener("input", (e) => {
      const row = e.target.closest("tr[data-row-uid]");
      const field = e.target.dataset.field;
      if (!row || !field) return;
      const item = state.items.find((i) => i.uid === row.dataset.rowUid);
      if (!item) return;

      if (field === "quantity") {
        item.quantity = Math.max(1, parseInt(e.target.value, 10) || 1);
      } else if (field === "unitPrice") {
        item.unitPrice = Math.max(0, parseFloat(e.target.value) || 0);
      } else {
        item[field] = e.target.value;
      }

      const lineEl = row.querySelector(`[data-line-total="${item.uid}"]`);
      if (lineEl) {
        lineEl.textContent = formatCurrency((Number(item.quantity) || 0) * (Number(item.unitPrice) || 0));
      }
      saveDraft();
      updateSummaryNumbersOnly();
    });

    tbody.addEventListener("change", (e) => {
      if (e.target.dataset.field === "unitPrice") {
        renderQuoteTable();
      }
    });

    tbody.addEventListener("click", (e) => {
      const del = e.target.closest("[data-del-row]");
      if (del) {
        state.items = state.items.filter((i) => i.uid !== del.dataset.delRow);
        saveDraft();
        renderQuoteTable();
        return;
      }
      const rst = e.target.closest("[data-reset-row]");
      if (rst) {
        const item = state.items.find((i) => i.uid === rst.dataset.resetRow);
        if (item && item.basePrice !== null) {
          item.unitPrice = item.basePrice;
          saveDraft();
          renderQuoteTable();
          showToast("Precio restaurado al valor de catálogo");
        }
      }
    });

    // Agregar ítem personalizado
    document.getElementById("customItemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("customName").value.trim();
      const unit = document.getElementById("customUnit").value.trim() || "u.";
      const qty = Math.max(1, parseInt(document.getElementById("customQty").value, 10) || 1);
      const price = Math.max(0, parseFloat(document.getElementById("customPrice").value) || 0);
      if (!name) return;

      state.items.push({
        uid: "custom-" + Date.now(),
        sourceId: null,
        name,
        specs: "",
        unit,
        quantity: qty,
        unitPrice: price,
        basePrice: null,
      });
      saveDraft();
      renderQuoteTable();
      e.target.reset();
      document.getElementById("customUnit").value = "u.";
      document.getElementById("customQty").value = "1";
      showToast("Ítem personalizado añadido");
    });

    // Nueva cotización
    document.getElementById("newQuoteBtn").addEventListener("click", () => {
      state.clientName = "";
      state.clientRuc = "";
      state.clientPhone = "";
      state.validity = "7 días";
      state.notes = DEFAULT_NOTES;
      state.extraDiscount = 0;
      state.items = [];
      saveDraft();
      hydrateInputs();
      renderQuoteTable();
      showToast("Lista para nueva cotización");
    });

    document.getElementById("admPrintBtn").addEventListener("click", printDirectly);
    document.getElementById("admDownloadBtn").addEventListener("click", downloadDoc);
    document.getElementById("admWhatsAppBtn").addEventListener("click", sendWhatsApp);
    document.getElementById("admCopyBtn").addEventListener("click", () => {
      if (state.items.length === 0) {
        showToast("Agrega al menos un producto primero");
        return;
      }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(buildWhatsAppText()).then(() => {
          showToast("Resumen copiado");
        });
      }
    });
  }

  bindLockEvents();
  bindAppEvents();
  checkAccess();
})();
