/* ============================================================
   LUXORA — cart.js
   Cart State, LocalStorage Persistence & Drawer / Page Rendering
   ============================================================ */

const Cart = (() => {
  const STORAGE_KEY = 'luxora_cart';
  let items = [];

  function init() {
    loadFromStorage();
    updateCartUI();
  }

  function loadFromStorage() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      items = data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load cart from storage', e);
      items = [];
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  }

  function addItem(product, quantity = 1, options = {}) {
    const color = options.color || (product.colors && product.colors.length > 0 ? product.colors[0] : null);
    const size = options.size || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : null);

    const existingIndex = items.findIndex(
      item => item.product.id === product.id && item.color === color && item.size === size
    );

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        product,
        quantity,
        color,
        size
      });
    }

    saveToStorage();
    updateCartUI();
  }

  function removeItem(index) {
    if (index >= 0 && index < items.length) {
      items.splice(index, 1);
      saveToStorage();
      updateCartUI();
    }
  }

  function updateQuantity(index, quantity) {
    if (index >= 0 && index < items.length) {
      if (quantity <= 0) {
        removeItem(index);
      } else {
        items[index].quantity = quantity;
        saveToStorage();
        updateCartUI();
      }
    }
  }

  function clearCart() {
    items = [];
    saveToStorage();
    updateCartUI();
  }

  function getTotalCount() {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getSubtotal() {
    return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  function getShipping() {
    const subtotal = getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal > 200 ? 0 : 15; // Free shipping over $200
  }

  function getTotal() {
    return getSubtotal() + getShipping();
  }

  function updateCartUI() {
    // 1. Navbar badge counter
    const count = getTotalCount();
    document.querySelectorAll('.nav-cart-counter').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });

    // 2. Cart Drawer Body
    const drawerBody = document.getElementById('cartDrawerBody');
    const drawerFooter = document.getElementById('cartDrawerFooter');

    if (drawerBody) {
      if (items.length === 0) {
        drawerBody.innerHTML = `
          <div class="cart-drawer-empty">
            <div class="cart-drawer-empty-icon">🛍️</div>
            <p class="cart-drawer-empty-text">Your shopping bag is empty.</p>
            <a href="shop.html" class="btn btn-outline btn-sm" onclick="CartDrawer.close()">Explore Collection</a>
          </div>
        `;
        if (drawerFooter) drawerFooter.style.display = 'none';
      } else {
        drawerBody.innerHTML = items.map((item, index) => `
          <div class="drawer-cart-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="drawer-item-image">
            <div class="drawer-item-info">
              <div class="drawer-item-brand">${item.product.brand}</div>
              <div class="drawer-item-name">${item.product.name}</div>
              ${item.size || item.color ? `
                <div class="drawer-item-variant">
                  ${item.size ? `Size: ${item.size}` : ''} 
                  ${item.size && item.color ? ' | ' : ''} 
                  ${item.color ? `Color: <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${item.color};vertical-align:middle;border:1px solid #444;"></span>` : ''}
                </div>
              ` : ''}
              <div class="drawer-item-row">
                <div class="drawer-item-qty">
                  <button class="drawer-qty-btn" onclick="Cart.updateQuantity(${index}, ${item.quantity - 1})">-</button>
                  <span class="drawer-qty-num">${item.quantity}</span>
                  <button class="drawer-qty-btn" onclick="Cart.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                </div>
                <div class="drawer-item-price">${formatPrice(item.product.price * item.quantity)}</div>
              </div>
            </div>
            <button class="drawer-item-remove" onclick="Cart.removeItem(${index})" title="Remove item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        `).join('');

        if (drawerFooter) {
          drawerFooter.style.display = 'block';
          const totalPriceEl = drawerFooter.querySelector('.cart-drawer-total-price');
          if (totalPriceEl) totalPriceEl.textContent = formatPrice(getSubtotal());
        }
      }
    }

    // 3. Cart Page Rendering if on cart.html
    const cartPageItemsContainer = document.getElementById('cartPageItems');
    const cartPageSummaryContainer = document.getElementById('cartPageSummary');

    if (cartPageItemsContainer && cartPageSummaryContainer) {
      if (items.length === 0) {
        cartPageItemsContainer.innerHTML = `
          <div class="cart-empty" style="grid-column: 1 / -1;">
            <div class="cart-empty-icon">🛍️</div>
            <h2 class="cart-empty-title">Your Cart is Empty</h2>
            <p class="cart-empty-text">Looks like you haven't added any items to your luxury collection yet.</p>
            <a href="shop.html" class="btn btn-primary btn-lg">Start Shopping</a>
          </div>
        `;
        cartPageSummaryContainer.style.display = 'none';
      } else {
        cartPageSummaryContainer.style.display = 'block';
        cartPageItemsContainer.innerHTML = items.map((item, index) => `
          <div class="cart-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image">
            <div class="cart-item-info">
              <div class="cart-item-brand">${item.product.brand}</div>
              <h3 class="cart-item-name">${item.product.name}</h3>
              ${item.size || item.color ? `
                <div class="cart-item-variant">
                  ${item.size ? `Size: ${item.size}` : ''}
                  ${item.size && item.color ? ' | ' : ''}
                  ${item.color ? `Color: <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${item.color};vertical-align:middle;border:1px solid #444;"></span>` : ''}
                </div>
              ` : ''}
              <div class="cart-item-price-row">
                <div class="cart-item-qty">
                  <button class="cart-qty-btn" onclick="Cart.updateQuantity(${index}, ${item.quantity - 1})">-</button>
                  <span class="cart-qty-num">${item.quantity}</span>
                  <button class="cart-qty-btn" onclick="Cart.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-subtotal">${formatPrice(item.product.price * item.quantity)}</div>
                <button class="cart-item-remove" onclick="Cart.removeItem(${index})">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg> Remove
                </button>
              </div>
            </div>
          </div>
        `).join('');

        const subtotalEl = document.getElementById('cartSubtotal');
        const shippingEl = document.getElementById('cartShipping');
        const totalEl = document.getElementById('cartTotal');

        if (subtotalEl) subtotalEl.textContent = formatPrice(getSubtotal());
        if (shippingEl) shippingEl.textContent = getShipping() === 0 ? 'FREE' : formatPrice(getShipping());
        if (totalEl) totalEl.textContent = formatPrice(getTotal());
      }
    }
  }

  return {
    items,
    init,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalCount,
    getSubtotal,
    getShipping,
    getTotal
  };
})();
