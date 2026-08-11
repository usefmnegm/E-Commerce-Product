/* ============================================================
   LUXORA — wishlist.js
   Wishlist State, LocalStorage Persistence & Wishlist Page Rendering
   ============================================================ */

const Wishlist = (() => {
  const STORAGE_KEY = 'luxora_wishlist';
  let items = [];

  function init() {
    loadFromStorage();
    updateWishlistUI();
  }

  function loadFromStorage() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      items = data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load wishlist from storage', e);
      items = [];
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save wishlist to storage', e);
    }
  }

  function hasItem(productId) {
    return items.some(p => p.id === parseInt(productId));
  }

  function toggleItem(product) {
    const idx = items.findIndex(p => p.id === product.id);
    let added = false;

    if (idx > -1) {
      items.splice(idx, 1);
    } else {
      items.push(product);
      added = true;
    }

    saveToStorage();
    updateWishlistUI();
    return added;
  }

  function removeItem(productId) {
    const id = parseInt(productId);
    items = items.filter(p => p.id !== id);
    saveToStorage();
    updateWishlistUI();
  }

  function updateWishlistUI() {
    // 1. Badge counters
    const count = items.length;
    document.querySelectorAll('.nav-wishlist-counter').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });

    // 2. Wishlist Page Rendering if on wishlist.html
    const grid = document.getElementById('wishlistGrid');
    if (grid) {
      if (items.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🤍</div>
            <h3 class="empty-state-title">Your Wishlist is Empty</h3>
            <p class="empty-state-text">Save your favorite pieces here to view or purchase them later.</p>
            <a href="shop.html" class="btn btn-primary btn-sm">Discover Products</a>
          </div>
        `;
      } else {
        Products.renderGrid(grid, items);
      }
    }
  }

  return {
    items,
    init,
    hasItem,
    toggleItem,
    removeItem
  };
})();
