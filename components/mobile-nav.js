/* ==========================================================================
   GLOBAL — Barra de Navegación Inferior Móvil estilo App (<= 768px)
   5 pestañas con botón central de carrito elevado
   ========================================================================== */

(function () {
  "use strict";

  function mountMobileNav() {
    if (document.getElementById("mobileBottomNav")) return;

    const currentPage = document.body.dataset.page || "home";
    const isCatalog = currentPage === "catalogo" || currentPage === "producto";

    const nav = document.createElement("nav");
    nav.id = "mobileBottomNav";
    nav.className = "mobile-bottom-nav";
    nav.setAttribute("aria-label", "Navegación móvil estilo App");

    nav.innerHTML = `
      <a href="index.html" class="mobile-nav__item ${currentPage === "home" ? "is-active" : ""}" aria-label="Inicio">
        <span class="mobile-nav__icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5"/>
            <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>
            <path d="M9.5 21v-6.5h5V21"/>
          </svg>
        </span>
        <span class="mobile-nav__label">Inicio</span>
      </a>

      <a href="catalogo.html" class="mobile-nav__item ${isCatalog ? "is-active" : ""}" aria-label="Catálogo">
        <span class="mobile-nav__icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1.5"/>
            <rect x="14" y="3" width="7" height="7" rx="1.5"/>
            <rect x="3" y="14" width="7" height="7" rx="1.5"/>
            <rect x="14" y="14" width="7" height="7" rx="1.5"/>
          </svg>
        </span>
        <span class="mobile-nav__label">Catálogo</span>
      </a>

      <div class="mobile-nav__center">
        <button type="button" id="mobileCartFab" class="mobile-nav__cart-fab" aria-label="Abrir mi cotización">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span id="mobileNavCartCount" class="mobile-nav__badge is-empty">0</span>
        </button>
        <span class="mobile-nav__center-label">Carrito</span>
      </div>

      <a href="nosotros.html" class="mobile-nav__item ${currentPage === "nosotros" ? "is-active" : ""}" aria-label="Nosotros">
        <span class="mobile-nav__icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </span>
        <span class="mobile-nav__label">Nosotros</span>
      </a>

      <a href="contacto.html" class="mobile-nav__item ${currentPage === "contacto" ? "is-active" : ""}" aria-label="Contacto">
        <span class="mobile-nav__icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>
          </svg>
        </span>
        <span class="mobile-nav__label">Contacto</span>
      </a>`;

    document.body.appendChild(nav);

    const cartFab = document.getElementById("mobileCartFab");
    if (cartFab) {
      cartFab.addEventListener("click", () => {
        if (window.GlobalApp && typeof window.GlobalApp.openDrawer === "function") {
          window.GlobalApp.openDrawer();
        }
      });
    }
  }

  function updateBadge(totalUnits) {
    const badge = document.getElementById("mobileNavCartCount");
    if (!badge) return;
    const count = Number(totalUnits) || 0;
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.classList.toggle("is-empty", count <= 0);
  }

  function getCartTarget() {
    const fab = document.getElementById("mobileCartFab");
    if (!fab) return null;
    const rect = fab.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) return fab;
    return null;
  }

  function bounce() {
    const fab = document.getElementById("mobileCartFab");
    if (!fab) return;
    fab.classList.remove("is-bouncing");
    // Force reflow to restart keyframe cleanly
    void fab.offsetWidth;
    fab.classList.add("is-bouncing");
    setTimeout(() => {
      fab.classList.remove("is-bouncing");
    }, 520);
  }

  mountMobileNav();

  window.GlobalMobileNav = {
    updateBadge,
    getCartTarget,
    bounce,
  };

  // Sincroniza inmediatamente con el carrito actual si GlobalApp ya cargó
  if (window.GlobalApp && typeof window.GlobalApp.syncMobileNav === "function") {
    window.GlobalApp.syncMobileNav();
  }
})();
