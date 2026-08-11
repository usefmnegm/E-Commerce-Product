/* ============================================================
   LUXORA — ui.js
   Toast, Modal, Cart Drawer, Scroll Reveal, Skeleton UI
   ============================================================ */

/* ─── Toast System ─── */
const Toast = (() => {
  let container;

  function init() {
    container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  }

  function show({ title = '', message = '', type = 'info', duration = 3500 }) {
    if (!container) init();

    const icons = {
      success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`,
      error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3l14 9-14 9V3z"/></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>`
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || icons.info}</div>
      <div class="toast-content">
        ${title ? `<div class="toast-title">${title}</div>` : ''}
        ${message ? `<div class="toast-message">${message}</div>` : ''}
      </div>
      <button class="toast-dismiss" aria-label="Dismiss">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
      <div class="toast-progress" style="animation-duration: ${duration}ms"></div>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('toast-enter'));
    });

    const dismiss = () => {
      toast.classList.remove('toast-enter');
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 400);
    };

    toast.querySelector('.toast-dismiss').addEventListener('click', dismiss);
    const timer = setTimeout(dismiss, duration);
    toast.addEventListener('mouseenter', () => clearTimeout(timer));

    return { dismiss };
  }

  return {
    success: (title, message) => show({ title, message, type: 'success' }),
    error: (title, message) => show({ title, message, type: 'error' }),
    info: (title, message) => show({ title, message, type: 'info' }),
    warning: (title, message) => show({ title, message, type: 'warning' }),
    init
  };
})();

/* ─── Modal System ─── */
const Modal = (() => {
  let activeModal = null;
  let previousScrollY = 0;

  function open(modalId) {
    const container = document.getElementById(modalId);
    if (!container) return;

    // Close any existing modal
    if (activeModal && activeModal !== container) close(activeModal.id);

    previousScrollY = window.scrollY;
    activeModal = container;
    container.classList.add('active');
    document.body.classList.add('no-scroll');

    // Close on backdrop click
    container.addEventListener('click', onBackdropClick);
    document.addEventListener('keydown', onEscKey);
  }

  function close(modalId) {
    const container = modalId
      ? document.getElementById(modalId)
      : activeModal;
    if (!container) return;

    container.classList.remove('active');
    container.removeEventListener('click', onBackdropClick);
    document.removeEventListener('keydown', onEscKey);

    if (activeModal === container) {
      activeModal = null;
      document.body.classList.remove('no-scroll');
    }
  }

  function onBackdropClick(e) {
    if (e.target === e.currentTarget) close();
  }

  function onEscKey(e) {
    if (e.key === 'Escape') close();
  }

  // Close buttons
  document.addEventListener('click', e => {
    if (e.target.closest('.modal-close')) {
      const modal = e.target.closest('.modal-container');
      if (modal) close(modal.id);
    }
  });

  return { open, close };
})();

/* ─── Cart Drawer ─── */
const CartDrawer = (() => {
  let drawer, overlay;

  function init() {
    drawer = document.getElementById('cartDrawer');
    overlay = document.getElementById('cartDrawerOverlay');
    if (!drawer || !overlay) return;

    overlay.addEventListener('click', close);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) close();
    });

    const closeBtn = drawer.querySelector('.cart-drawer-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
  }

  function open() {
    if (!drawer) init();
    if (!drawer) return;
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  function close() {
    if (!drawer) return;
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  function toggle() {
    if (!drawer) init();
    if (drawer && drawer.classList.contains('open')) close();
    else open();
  }

  return { init, open, close, toggle };
})();

/* ─── Scroll Reveal ─── */
const ScrollReveal = (() => {
  let observer;

  function init() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements immediately
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
      return;
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  function observe(el) {
    if (observer) observer.observe(el);
    else el.classList.add('revealed');
  }

  return { init, observe };
})();

/* ─── Image Error Handling ─── */
function setupImageFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.addEventListener('error', function () {
      const fallback = this.dataset.fallback;
      if (fallback && this.src !== fallback) {
        this.src = fallback;
      } else {
        // Replace with placeholder div
        const placeholder = document.createElement('div');
        placeholder.className = 'product-img-fallback';
        placeholder.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          <span>Image unavailable</span>
        `;
        this.parentNode.replaceChild(placeholder, this);
      }
    });
  });
}

/* ─── Parallax Hero ─── */
function initHeroParallax() {
  const heroImg = document.querySelector('.hero-image');
  if (!heroImg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1) translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });

  heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
  if (heroImg.complete) heroImg.classList.add('loaded');
}

/* ─── Skeleton Cards ─── */
function renderSkeletons(container, count = 8) {
  container.innerHTML = Array(count).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton-image"></div>
      <div class="skeleton skeleton-line short" style="margin-top:12px"></div>
      <div class="skeleton skeleton-line medium"></div>
      <div class="skeleton skeleton-line short"></div>
      <div class="skeleton skeleton-line" style="width:40%;margin-bottom:12px"></div>
    </div>
  `).join('');
}

/* ─── Mobile Menu ─── */
const MobileMenu = (() => {
  let menu, hamburger, overlay;

  function init() {
    menu = document.getElementById('mobileMenu');
    hamburger = document.getElementById('navHamburger');
    overlay = document.getElementById('mobileMenuOverlay');
    if (!menu || !hamburger) return;

    hamburger.addEventListener('click', toggle);
    if (overlay) overlay.addEventListener('click', close);

    // Close when a link is clicked
    menu.querySelectorAll('a, .mobile-nav-link').forEach(link => {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });
  }

  function open() {
    menu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    if (overlay) overlay.classList.add('active');
  }

  function close() {
    menu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    if (overlay) overlay.classList.remove('active');
  }

  function toggle() {
    if (menu.classList.contains('open')) close();
    else open();
  }

  return { init, open, close, toggle };
})();

/* ─── Accordion ─── */
function initAccordions(container) {
  const items = (container || document).querySelectorAll('.accordion-item');
  items.forEach(item => {
    const btn = item.querySelector('.accordion-btn');
    const content = item.querySelector('.accordion-content');
    if (!btn || !content) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close siblings
      const parent = item.closest('.accordion');
      if (parent) {
        parent.querySelectorAll('.accordion-item.open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('open');
            const c = openItem.querySelector('.accordion-content');
            if (c) c.style.height = '0';
          }
        });
      }

      if (isOpen) {
        item.classList.remove('open');
        content.style.height = '0';
      } else {
        item.classList.add('open');
        content.style.height = content.scrollHeight + 'px';
      }
    });
  });
}

/* ─── Tabs ─── */
function initTabs(tabsWrap, onTabChange) {
  if (!tabsWrap) return;
  tabsWrap.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tabsWrap.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (onTabChange) onTabChange(btn.dataset.tab || btn.textContent.trim());
    });
  });
}

/* ─── Quantity Control ─── */
function initQuantityControl(wrap, onChange) {
  if (!wrap) return;
  const minus = wrap.querySelector('.qty-btn[data-action="minus"]');
  const plus = wrap.querySelector('.qty-btn[data-action="plus"]');
  const input = wrap.querySelector('.qty-input');
  if (!minus || !plus || !input) return;

  minus.addEventListener('click', () => {
    const val = parseInt(input.value) || 1;
    if (val > 1) {
      input.value = val - 1;
      if (onChange) onChange(val - 1);
    }
  });

  plus.addEventListener('click', () => {
    const val = parseInt(input.value) || 1;
    const max = parseInt(input.max) || 99;
    if (val < max) {
      input.value = val + 1;
      if (onChange) onChange(val + 1);
    }
  });

  input.addEventListener('input', () => {
    const val = parseInt(input.value);
    if (isNaN(val) || val < 1) input.value = 1;
    if (onChange) onChange(parseInt(input.value));
  });
}

/* ─── Navbar Search ─── */
function initNavSearch() {
  const searchBtn = document.getElementById('navSearchBtn');
  const searchWrap = document.getElementById('navSearchWrap');
  const searchInput = document.getElementById('navSearchInput');
  const searchClear = document.getElementById('navSearchClear');
  const searchResults = document.getElementById('navSearchResults');

  if (!searchBtn || !searchInput) return;

  searchBtn.addEventListener('click', () => {
    searchWrap.classList.toggle('open');
    if (searchWrap.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 200);
    } else {
      clearSearch();
    }
  });

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.classList.remove('visible');
      if (searchResults) searchResults.classList.remove('visible');
    });
  }

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim();
    if (searchClear) searchClear.classList.toggle('visible', q.length > 0);
    if (q.length >= 2) {
      showNavSearchResults(q);
    } else {
      if (searchResults) searchResults.classList.remove('visible');
    }
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && searchInput.value.trim()) {
      const q = encodeURIComponent(searchInput.value.trim());
      window.location.href = `shop.html?search=${q}`;
    }
    if (e.key === 'Escape') {
      searchWrap.classList.remove('open');
      clearSearch();
    }
  });

  document.addEventListener('click', e => {
    if (!searchWrap.contains(e.target) && e.target !== searchBtn) {
      if (searchResults) searchResults.classList.remove('visible');
    }
  });

  function clearSearch() {
    searchInput.value = '';
    if (searchClear) searchClear.classList.remove('visible');
    if (searchResults) searchResults.classList.remove('visible');
  }
}

function showNavSearchResults(query) {
  const results = searchProducts(query).slice(0, 5);
  const container = document.getElementById('navSearchResults');
  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = `<div class="search-no-results">No products found for "${query}"</div>`;
    container.classList.add('visible');
    return;
  }

  container.innerHTML = `
    <div class="search-results-header">${results.length} results for "${query}"</div>
    ${results.map(p => `
      <div class="search-result-item" onclick="window.location.href='product.html?id=${p.id}'">
        <img src="${p.image}" alt="${p.name}" class="search-result-image" loading="lazy">
        <div class="search-result-info">
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${p.category}</div>
        </div>
        <div class="search-result-price">${formatPrice(p.price)}</div>
      </div>
    `).join('')}
    <div class="search-results-footer" onclick="window.location.href='shop.html?search=${encodeURIComponent(query)}'">
      View all results →
    </div>
  `;
  container.classList.add('visible');
}
