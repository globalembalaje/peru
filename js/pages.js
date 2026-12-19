/* ==========================================================================
   GLOBAL — Controladores por Página (Rediseño Editorial)
   ========================================================================== */

(function () {
  "use strict";

  const App = window.GlobalApp;
  const DATA = App.DATA;
  const page = document.body.dataset.page;

  // ================= 1. INICIO (index.html) =================
  function initHomePage() {
    // 2x2 Categorías con foto grande
    const homeCats = document.getElementById("homeCategoriesGrid");
    if (homeCats) {
      homeCats.innerHTML = DATA.categories
        .map((cat) => {
          const count = DATA.products.filter((p) => p.category === cat.id).length;
          return `
            <a href="catalogo.html?categoria=${encodeURIComponent(cat.id)}" class="cat-showcase-card">
              <div class="cat-showcase-card__text">
                <span class="cat-pill-count">${count} ${count === 1 ? "producto" : "presentaciones"}</span>
                <h3>${App.escapeHtml(cat.title)}</h3>
                <p>${App.escapeHtml(cat.tagline)}</p>
                <span class="cat-showcase-card__link">Ver productos →</span>
              </div>
              <div class="cat-showcase-card__img">
                <img src="${cat.imageUrl}" alt="${App.escapeHtml(cat.title)}" loading="lazy" />
              </div>
            </a>`;
        })
        .join("");
    }

    // Tabla rápida de precios — Stretch Film
    const sfBody = document.getElementById("homeStretchTableBody");
    if (sfBody) {
      const sfList = DATA.products.filter((p) => p.category === "Stretch Film");
      sfBody.innerHTML = sfList
        .map(
          (p) => `
          <tr>
            <td><a href="producto.html?id=${encodeURIComponent(p.id)}" style="font-weight:700;">${App.escapeHtml(p.tamano)}</a></td>
            <td>${App.escapeHtml(p.peso)}</td>
            <td><strong>${App.formatCurrency(p.price)}</strong></td>
            <td class="price-table__action">
              <button type="button" class="btn btn--primary btn--sm" data-quick-add="${p.id}">+ Agregar</button>
            </td>
          </tr>`
        )
        .join("");
    }

    // Tabla rápida de precios — Cintas, Papel Bond y Plumón
    const otherBody = document.getElementById("homeOthersTableBody");
    if (otherBody) {
      const others = DATA.products.filter((p) => p.category !== "Stretch Film");
      otherBody.innerHTML = others
        .map(
          (p) => `
          <tr>
            <td>
              <a href="producto.html?id=${encodeURIComponent(p.id)}" style="font-weight:700;">${App.escapeHtml(p.name)}</a>
            </td>
            <td><strong>${App.formatCurrency(p.price)}</strong></td>
            <td class="price-table__action">
              <button type="button" class="btn btn--soft btn--sm" data-quick-add="${p.id}">+ Agregar</button>
            </td>
          </tr>`
        )
        .join("");
    }

    // 4 Destacados compactos
    const featuredGrid = document.getElementById("homeFeaturedGrid");
    if (featuredGrid) {
      const homeIds = ["sf-20-4kg", "sf-20-negro-2kg", "cinta-360m", "bond-atlas-caja"];
      const featured = homeIds.map((id) => App.getProductById(id)).filter(Boolean);
      featuredGrid.innerHTML = featured.map((p) => App.renderProductCardHtml(p)).join("");
    }
  }

  // ================= 2. CATÁLOGO CON SIDEBAR (catalogo.html) =================
  function initCatalogPage() {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("categoria");
    const validCat = DATA.categories.some((c) => c.id === paramCat) ? paramCat : "Todos";

    const filterState = {
      category: validCat,
      query: "",
      sort: "featured",
    };

    const sidebarEl = document.getElementById("sidebarCategories");
    const gridEl = document.getElementById("productsGrid");
    const countEl = document.getElementById("catalogCountLabel");
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");

    function renderSidebar() {
      const all = [{ id: "Todos", title: "Todos los productos" }, ...DATA.categories];
      sidebarEl.innerHTML = all
        .map((cat) => {
          const count =
            cat.id === "Todos"
              ? DATA.products.length
              : DATA.products.filter((p) => p.category === cat.id).length;
          const active = filterState.category === cat.id;
          return `
            <button type="button" class="sidebar-cat-btn ${active ? "is-active" : ""}" data-cat-btn="${cat.id}">
              <span>${App.escapeHtml(cat.title)}</span>
              <span class="sidebar-cat-count">${count}</span>
            </button>`;
        })
        .join("");
    }

    function renderGrid() {
      const q = filterState.query.trim().toLowerCase();
      let list = DATA.products.filter((p) => {
        const matchCat = filterState.category === "Todos" || p.category === filterState.category;
        const matchQuery =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.specs.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        return matchCat && matchQuery;
      });

      list = [...list].sort((a, b) => {
        if (filterState.sort === "price-asc") return a.price - b.price;
        if (filterState.sort === "price-desc") return b.price - a.price;
        return 0;
      });

      if (countEl) {
        countEl.textContent = `Mostrando ${list.length} de ${DATA.products.length} productos`;
      }

      if (list.length === 0) {
        gridEl.innerHTML = `
          <div class="empty-state">
            <h3>No encontramos coincidencias</h3>
            <p>Prueba con otra palabra o muestra todos los productos.</p>
            <button type="button" id="resetFiltersBtn" class="btn btn--primary">Ver todos los productos</button>
          </div>`;
        return;
      }

      gridEl.innerHTML = list.map((p) => App.renderProductCardHtml(p)).join("");
    }

    sidebarEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat-btn]");
      if (!btn) return;
      filterState.category = btn.dataset.catBtn;
      renderSidebar();
      renderGrid();
    });

    searchInput.addEventListener("input", (e) => {
      filterState.query = e.target.value;
      renderGrid();
    });

    sortSelect.addEventListener("change", (e) => {
      filterState.sort = e.target.value;
      renderGrid();
    });

    gridEl.addEventListener("click", (e) => {
      if (e.target.id === "resetFiltersBtn") {
        filterState.category = "Todos";
        filterState.query = "";
        searchInput.value = "";
        renderSidebar();
        renderGrid();
      }
    });

    renderSidebar();
    renderGrid();
  }

  // ================= 3. DETALLE DE PRODUCTO (producto.html) =================
  function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id") || DATA.products[0].id;
    const prod = App.getProductById(idParam) || DATA.products[0];
    let quantity = 1;

    document.title = `${prod.name} — GLOBAL`;

    const crumbEl = document.getElementById("productBreadcrumb");
    if (crumbEl) {
      crumbEl.innerHTML = `
        <a href="index.html">Inicio</a>
        <span>/</span>
        <a href="catalogo.html">Catálogo</a>
        <span>/</span>
        <a href="catalogo.html?categoria=${encodeURIComponent(prod.category)}">${App.escapeHtml(prod.category)}</a>
        <span>/</span>
        <strong>${App.escapeHtml(prod.name)}</strong>`;
    }

    const altMap = {
      "bond-atlas-paq": { id: "bond-atlas-caja", label: "Ver por caja x 10 paquetes (S/ 114.00)" },
      "bond-atlas-caja": { id: "bond-atlas-paq", label: "Ver por paquete individual (S/ 14.00)" },
      "bond-milenium-paq": { id: "bond-milenium-caja", label: "Ver por caja x 10 paquetes (S/ 112.00)" },
      "bond-milenium-caja": { id: "bond-milenium-paq", label: "Ver por paquete individual (S/ 13.00)" },
    };
    const altOption = altMap[prod.id] || null;
    const detailMount = document.getElementById("productDetailMount");

    function renderDetail() {
      const qty = Math.max(1, quantity);
      const lineTotal = prod.price * qty;

      const waProductHref = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(
        `Hola GLOBAL (Trujillo), me interesa: ${prod.name} (${prod.sku}) x ${qty} ${prod.unit} (${App.formatCurrency(lineTotal)}).`
      )}`;

      detailMount.innerHTML = `
        <div class="product-detail-grid">
          <div>
            <div class="product-gallery-card">
              <img src="${prod.imageUrl}" alt="${App.escapeHtml(prod.name)}" />
            </div>
            <div class="detail-info-box">
              <div>
                <small>Disponibilidad</small>
                <strong style="color:#15803d;">Disponible ahora</strong>
              </div>
              <div>
                <small>Entregas</small>
                <strong>Trujillo y provincias</strong>
              </div>
            </div>
          </div>

          <div>
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px;flex-wrap:wrap;">
              <span class="promo-tag">${App.escapeHtml(prod.sku)}</span>
              <span class="sku-tag">${App.escapeHtml(prod.category)}</span>
              ${prod.badge ? `<span class="sku-tag" style="background:#dcfce7;color:#166534;">${App.escapeHtml(prod.badge)}</span>` : ""}
            </div>

            <h1 style="font-size:clamp(30px,3.6vw,42px);font-weight:800;color:#020617;">${App.escapeHtml(prod.name)}</h1>
            <p style="font-size:18px;font-weight:700;color:#004c97;margin-top:8px;">${App.escapeHtml(prod.specs)}</p>
            <p style="font-size:17.5px;color:#475569;margin-top:16px;">${App.escapeHtml(prod.description)}</p>

            <ul class="detail-highlights">
              ${prod.highlights.map((h) => `<li>✓ ${App.escapeHtml(h)}</li>`).join("")}
            </ul>

            ${
              altOption
                ? `<div style="margin-top:16px;"><a href="producto.html?id=${altOption.id}" class="btn btn--soft">⇄ ${App.escapeHtml(altOption.label)}</a></div>`
                : ""
            }

            <div class="detail-buy-box">
              <div style="font-size:14px;color:#475569;font-weight:700;">Precio unitario</div>
              <div style="display:flex;align-items:baseline;gap:8px;margin-top:4px;">
                <span class="price-main" style="font-size:36px;">${App.formatCurrency(prod.price)}</span>
                <span class="price-unit" style="font-size:17px;">/ ${App.escapeHtml(prod.unit)}</span>
              </div>

              <div class="preset-row">
                ${[1, 5, 10, 20]
                  .map(
                    (n) => `
                    <button type="button" class="preset-btn ${qty === n ? "is-active" : ""}" data-qty-preset="${n}">
                      ${n} ${n === 1 ? App.escapeHtml(prod.unit) : "u."}
                    </button>`
                  )
                  .join("")}
              </div>

              <div class="modal-buy-row">
                <div class="stepper">
                  <button type="button" id="detailDecBtn" aria-label="Disminuir">−</button>
                  <input type="number" id="detailQtyInput" min="1" max="9999" value="${qty}" />
                  <button type="button" id="detailIncBtn" aria-label="Aumentar">+</button>
                </div>
                <button type="button" id="detailAddBtn" class="btn btn--primary btn--flex">
                  Agregar · ${App.formatCurrency(lineTotal)}
                </button>
              </div>

              <a href="${waProductHref}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--full" style="margin-top:12px;">
                ${App.getWhatsAppIconSvg(22)}
                Pedir por WhatsApp (${DATA.brand.phoneDisplay})
              </a>
            </div>

            <table class="specs-table" aria-label="Especificaciones técnicas">
              <tbody>
                <tr><th>Código / SKU</th><td>${App.escapeHtml(prod.sku)}</td></tr>
                <tr><th>Categoría</th><td>${App.escapeHtml(prod.category)}</td></tr>
                <tr><th>Tamaño / Presentación</th><td>${App.escapeHtml(prod.tamano)}</td></tr>
                <tr><th>Peso</th><td>${App.escapeHtml(prod.peso)}</td></tr>
                <tr><th>Color / Acabado</th><td>${App.escapeHtml(prod.color)}</td></tr>
                <tr><th>Unidad de venta</th><td>${App.escapeHtml(prod.unit)}</td></tr>
                <tr><th>Cobertura</th><td>${App.escapeHtml(DATA.brand.region)} y envíos nacionales</td></tr>
              </tbody>
            </table>
          </div>
        </div>`;
    }

    detailMount.addEventListener("click", (e) => {
      const preset = e.target.closest("[data-qty-preset]");
      if (preset) {
        quantity = parseInt(preset.dataset.qtyPreset, 10) || 1;
        renderDetail();
        return;
      }
      if (e.target.id === "detailDecBtn") {
        quantity = Math.max(1, quantity - 1);
        renderDetail();
        return;
      }
      if (e.target.id === "detailIncBtn") {
        quantity += 1;
        renderDetail();
        return;
      }
      if (e.target.id === "detailAddBtn") {
        App.addToQuote(prod.id, quantity);
        App.openDrawer();
      }
    });

    detailMount.addEventListener("change", (e) => {
      if (e.target.id === "detailQtyInput") {
        quantity = Math.max(1, parseInt(e.target.value, 10) || 1);
        renderDetail();
      }
    });

    renderDetail();

    const relGrid = document.getElementById("relatedProductsGrid");
    if (relGrid) {
      const related = DATA.products
        .filter((p) => p.id !== prod.id)
        .sort((a, b) => (b.category === prod.category ? 1 : 0) - (a.category === prod.category ? 1 : 0))
        .slice(0, 4);
      relGrid.innerHTML = related.map((p) => App.renderProductCardHtml(p)).join("");
    }
  }

  // ================= 4. COBERTURA TRUJILLO =================
  function renderCoverageInto(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = DATA.coverageZones
      .map(
        (z) => `
        <article class="coverage-card">
          <span class="promo-tag">${App.escapeHtml(z.badge)}</span>
          <h3>${App.escapeHtml(z.title)}</h3>
          <p>${App.escapeHtml(z.description)}</p>
          <ul class="coverage-points">
            ${z.points.map((pt) => `<li>✓ ${App.escapeHtml(pt)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // ================= 5. NOSOTROS (nosotros.html) =================
  function initAboutPage() {
    renderCoverageInto("aboutCoverageList");

    const faqEl = document.getElementById("faqList");
    if (faqEl) {
      faqEl.innerHTML = DATA.faqs
        .map(
          (item, idx) => `
          <details class="faq-item" ${idx === 0 ? "open" : ""}>
            <summary>${App.escapeHtml(item.q)}</summary>
            <p>${App.escapeHtml(item.a)}</p>
          </details>`
        )
        .join("");
    }
  }

  // ================= 6. CONTACTO (contacto.html — SOLO WHATSAPP) =================
  function initContactPage() {
    renderCoverageInto("contactCoverageList");

    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");
    const resetBtn = document.getElementById("resetContactBtn");
    if (!contactForm) return;

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const company = document.getElementById("cCompany").value.trim();
      const phone = document.getElementById("cPhone").value.trim();
      const delivery = document.getElementById("cDelivery").value;
      const message = document.getElementById("cMessage").value.trim();

      const lines = [
        `Hola equipo de ${DATA.brand.name} (${DATA.brand.city}), solicito atención:`,
        `• Nombre: ${name}`,
        company ? `• Empresa / RUC: ${company}` : null,
        phone ? `• Teléfono: ${phone}` : null,
        `• Modalidad de entrega: ${delivery}`,
        `• Requerimiento: ${message}`,
      ].filter(Boolean);

      document.getElementById("contactSuccessText").textContent =
        `Gracias, ${name}. Tu mensaje está listo para enviarse directamente a nuestro WhatsApp ${DATA.brand.phoneDisplay}.`;
      const waLink = document.getElementById("contactWhatsappLink");
      waLink.href = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
      waLink.innerHTML = `${App.getWhatsAppIconSvg(20)} Enviar al WhatsApp ${DATA.brand.phoneDisplay}`;

      contactForm.hidden = true;
      contactSuccess.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        contactForm.reset();
        contactForm.hidden = false;
        contactSuccess.hidden = true;
      });
    }
  }

  if (page === "home") initHomePage();
  if (page === "catalogo") initCatalogPage();
  if (page === "producto") initProductPage();
  if (page === "nosotros") initAboutPage();
  if (page === "contacto") initContactPage();
})();
