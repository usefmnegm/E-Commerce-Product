/* ============================================================
   LUXORA — app.js
   Application Initialization, Navbar Scroll Behavior & Global Listeners
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Global UI Modules
  Toast.init();
  Cart.init();
  Wishlist.init();
  CartDrawer.init();
  MobileMenu.init();
  ScrollReveal.init();
  initHeroParallax();
  initNavSearch();
  setupImageFallbacks();

  // 2. Navbar Scroll Behavior
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        navbar.classList.remove('transparent');
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.add('transparent');
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 3. Cart Drawer Toggle Buttons
  document.querySelectorAll('.nav-action-cart, [data-action="open-cart"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      CartDrawer.open();
    });
  });

  // 4. Newsletter Form Submissions
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const errorMsg = form.querySelector('.newsletter-error');
      const successMsg = form.querySelector('.newsletter-success');

      if (!input) return;
      const email = input.value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        input.classList.add('error');
        if (errorMsg) {
          errorMsg.textContent = 'Please enter your email address.';
          errorMsg.classList.add('visible');
        }
        Toast.error('Newsletter', 'Please enter your email address.');
        return;
      }

      if (!emailRegex.test(email)) {
        input.classList.add('error');
        if (errorMsg) {
          errorMsg.textContent = 'Please enter a valid email address.';
          errorMsg.classList.add('visible');
        }
        Toast.error('Newsletter', 'Please enter a valid email address.');
        return;
      }

      // Success
      input.classList.remove('error');
      if (errorMsg) errorMsg.classList.remove('visible');
      input.value = '';

      if (successMsg) successMsg.classList.add('visible');
      Toast.success('Subscribed!', 'Welcome to LUXORA. Check your inbox for exclusive access.');
    });
  });

  // 5. Page-Specific Initialization Dispatch
  const path = window.location.pathname;

  if (path.includes('shop.html')) {
    initShopPage();
  } else if (path.includes('product.html')) {
    ProductDetails.init();
  } else if (path.includes('cart.html')) {
    initCartPage();
  } else if (path.includes('wishlist.html')) {
    initWishlistPage();
  } else {
    initHomePage();
  }
});

/* ─── Homepage Initialization ─── */
function initHomePage() {
  // Featured Products Grid
  const featuredGrid = document.getElementById('featuredProductsGrid');
  if (featuredGrid) {
    Products.renderGrid(featuredGrid, getFeaturedProducts());
  }

  // New Arrivals Tabs & Grid
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  const tabsWrap = document.getElementById('newArrivalsTabs');

  if (newArrivalsGrid) {
    Products.renderGrid(newArrivalsGrid, getNewArrivals().slice(0, 8));

    if (tabsWrap) {
      initTabs(tabsWrap, (tabName) => {
        const filtered = getProductsByCategory(tabName).slice(0, 8);
        Products.renderGrid(newArrivalsGrid, filtered);
      });
    }
  }

  // Trending List
  const trendingList = document.getElementById('trendingList');
  if (trendingList) {
    const trending = getTrendingProducts();
    trendingList.innerHTML = trending.map((p, idx) => `
      <div class="trending-item ${idx === 0 ? 'rank-1' : ''}" onclick="window.location.href='product.html?id=${p.id}'">
        <span class="trending-item-rank">#${idx + 1}</span>
        <img src="${p.image}" alt="${p.name}" class="trending-item-image" loading="lazy">
        <div class="trending-item-info">
          <div class="trending-item-brand">${p.brand}</div>
          <div class="trending-item-name">${p.name}</div>
          <div class="trending-item-price">${formatPrice(p.price)}</div>
        </div>
        <button 
          class="trending-item-cart" 
          onclick="event.stopPropagation(); Cart.addItem(getProductById(${p.id}), 1); Toast.success('Cart', '${p.name} added to cart.');"
          title="Add to Cart"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
        </button>
      </div>
    `).join('');
  }

  // Testimonials
  const testimonialsGrid = document.getElementById('testimonialsGrid');
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-card">
        <div class="testimonial-rating">${'★'.repeat(t.rating)}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar" loading="lazy">
          <div>
            <span class="testimonial-name">${t.name}</span>
            <span class="testimonial-product">Purchased: ${t.product}</span>
          </div>
        </div>
      </div>
    `).join('');
  }
}

/* ─── Shop Page Initialization ─── */
function initShopPage() {
  Filters.init({
    onFilterChange: (products, state) => {
      const grid = document.getElementById('shopProductGrid');
      if (grid) {
        Products.renderGrid(grid, products, { listView: state.viewMode === 'list' });
      }

      // Update count display
      const countEl = document.getElementById('shopProductCount');
      if (countEl) countEl.textContent = `Showing ${products.length} products`;

      // Update active filter tags
      renderActiveFilterTags(state);
    }
  });

  // Setup Sidebar Controls
  setupSidebarControls();

  // Toolbar Controls
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      Filters.setSortBy(e.target.value);
    });
  }

  const searchInput = document.getElementById('shopSearchInput');
  if (searchInput) {
    if (Filters.state.searchQuery) searchInput.value = Filters.state.searchQuery;
    searchInput.addEventListener('input', (e) => {
      Filters.setSearchQuery(e.target.value);
    });
  }

  // Grid/List toggle
  const gridViewBtn = document.getElementById('viewGridBtn');
  const listViewBtn = document.getElementById('viewListBtn');

  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
      Filters.setViewMode('grid');
    });

    listViewBtn.addEventListener('click', () => {
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
      Filters.setViewMode('list');
    });
  }

  // Mobile Sidebar Toggle
  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  const sidebar = document.getElementById('shopSidebar');

  if (sidebarToggleBtn && sidebar) {
    sidebarToggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('mobile-open');
    });
  }

  // Initial trigger
  Filters.notifyChange();
}

function setupSidebarControls() {
  // Category Radio / Checkbox
  const categoryOptions = document.querySelectorAll('[data-filter="category"]');
  categoryOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      categoryOptions.forEach(o => o.querySelector('.filter-checkbox')?.classList.remove('checked'));
      const cb = opt.querySelector('.filter-checkbox');
      if (cb) cb.classList.add('checked');
      Filters.setCategory(opt.dataset.value);
    });
  });

  // Price Slider
  const priceSlider = document.getElementById('priceRangeSlider');
  const priceDisplay = document.getElementById('priceRangeVal');
  if (priceSlider && priceDisplay) {
    priceSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      priceDisplay.textContent = `$${val}`;
      Filters.setMaxPrice(val);
    });
  }

  // Rating filter options
  document.querySelectorAll('[data-filter="rating"]').forEach(opt => {
    opt.addEventListener('click', () => {
      const rating = parseFloat(opt.dataset.value);
      Filters.setRating(rating);
    });
  });

  // Clear all button in sidebar
  const clearBtn = document.getElementById('clearSidebarFilters');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => Filters.clearAll());
  }
}

function renderActiveFilterTags(state) {
  const container = document.getElementById('activeFilterTags');
  if (!container) return;

  const tags = [];

  if (state.category !== 'All') {
    tags.push({ label: `Category: ${state.category}`, clear: () => Filters.setCategory('All') });
  }

  if (state.searchQuery) {
    tags.push({ label: `Search: "${state.searchQuery}"`, clear: () => Filters.setSearchQuery('') });
  }

  if (state.currentMaxPrice < state.maxPrice) {
    tags.push({ label: `Max Price: $${state.currentMaxPrice}`, clear: () => Filters.setMaxPrice(state.maxPrice) });
  }

  if (state.rating > 0) {
    tags.push({ label: `Rating: ${state.rating}+ ★`, clear: () => Filters.setRating(0) });
  }

  if (tags.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    ${tags.map((t, i) => `
      <span class="active-filter-tag">
        ${t.label}
        <button onclick="Filters.clearAll()" title="Remove filter">&times;</button>
      </span>
    `).join('')}
    <button class="clear-all-filters" onclick="Filters.clearAll()">Clear All</button>
  `;
}

/* ─── Cart Page Initialization ─── */
function initCartPage() {
  const checkoutBtn = document.getElementById('cartCheckoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (Cart.items.length === 0) return;
      Toast.success('Order Placed!', 'Thank you for shopping with LUXORA. Your order is being processed.');
      Cart.clearCart();
    });
  }
}

/* ─── Wishlist Page Initialization ─── */
function initWishlistPage() {
  Wishlist.updateWishlistUI();
}
