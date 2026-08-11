/* ============================================================
   LUXORA — products.js
   Product Card Rendering & Quick View Modal Logic
   ============================================================ */

const Products = (() => {

  function renderProductCard(product, options = {}) {
    const isWishlisted = Wishlist.hasItem(product.id);
    const fallbackImage = 'assets/images/categories/tshirts.jpg';

    let badgesHTML = '';
    if (product.isNew) {
      badgesHTML += `<span class="badge badge-new">New</span>`;
    } else if (product.discount > 0) {
      badgesHTML += `<span class="badge badge-sale">-${product.discount}%</span>`;
    } else if (product.isBestSeller) {
      badgesHTML += `<span class="badge badge-gold">Best Seller</span>`;
    }

    const priceOldHTML = product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : '';
    const discountTagHTML = product.discount ? `<span class="price-discount">-${product.discount}%</span>` : '';

    return `
      <div class="product-card ${options.listView ? 'list-view' : ''}" data-id="${product.id}">
        <div class="product-card-image-wrap" onclick="window.location.href='product.html?id=${product.id}'">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            class="product-card-image" 
            loading="lazy"
            data-fallback="${fallbackImage}"
            onerror="this.onerror=null;this.src='${fallbackImage}'"
          >
          <div class="product-card-badges">
            ${badgesHTML}
          </div>
          <div class="product-card-actions">
            <button 
              class="product-card-action-btn ${isWishlisted ? 'wishlist-active' : ''}" 
              data-action="wishlist" 
              data-id="${product.id}"
              title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}"
              aria-label="Wishlist"
            >
              <svg viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>
          <div class="product-card-quick-add">
            <button class="btn-quick-view" data-action="quickview" data-id="${product.id}">Quick View</button>
            <button class="btn-add-cart" data-action="addcart" data-id="${product.id}">+ Add</button>
          </div>
        </div>
        <div class="product-card-info" onclick="window.location.href='product.html?id=${product.id}'">
          <span class="product-card-brand">${product.brand}</span>
          <h3 class="product-card-name">${product.name}</h3>
          <div class="product-card-rating">
            <span class="stars">${renderStars(product.rating)}</span>
            <span class="rating-count">(${product.reviews})</span>
          </div>
          <div class="product-card-price">
            <span class="price-current">${formatPrice(product.price)}</span>
            ${priceOldHTML}
            ${discountTagHTML}
          </div>
        </div>
      </div>
    `;
  }

  function renderGrid(container, productList, options = {}) {
    if (!container) return;
    if (!productList || productList.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">🔍</div>
          <h3 class="empty-state-title">No Products Found</h3>
          <p class="empty-state-text">We couldn't find any products matching your criteria. Try resetting your filters.</p>
          <button class="btn btn-outline btn-sm" id="emptyStateResetBtn">Clear All Filters</button>
        </div>
      `;
      const resetBtn = container.querySelector('#emptyStateResetBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (typeof Filters !== 'undefined') Filters.clearAll();
        });
      }
      return;
    }

    container.innerHTML = productList.map(p => renderProductCard(p, options)).join('');
    setupCardEventListeners(container);
  }

  function setupCardEventListeners(container) {
    container.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      e.stopPropagation();

      const action = target.dataset.action;
      const id = parseInt(target.dataset.id);
      const product = getProductById(id);

      if (!product) return;

      if (action === 'wishlist') {
        const added = Wishlist.toggleItem(product);
        if (added) {
          target.classList.add('wishlist-active');
          target.querySelector('svg').setAttribute('fill', 'currentColor');
          Toast.success('Wishlist', `${product.name} added to your wishlist.`);
        } else {
          target.classList.remove('wishlist-active');
          target.querySelector('svg').setAttribute('fill', 'none');
          Toast.info('Wishlist', `${product.name} removed from your wishlist.`);
        }
      } else if (action === 'quickview') {
        openQuickView(product);
      } else if (action === 'addcart') {
        Cart.addItem(product, 1);
        Toast.success('Cart Updated', `${product.name} added to your cart.`);
      }
    });
  }

  function openQuickView(product) {
    const modal = document.getElementById('quickViewModal');
    if (!modal) return;

    let selectedColor = product.colors && product.colors.length > 0 ? product.colors[0] : null;
    let selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
    let selectedQty = 1;

    const modalBody = modal.querySelector('.modal-body');
    if (!modalBody) return;

    const colorHTML = product.colors && product.colors.length > 0 ? `
      <div>
        <span class="product-option-label">Color</span>
        <div class="color-options">
          ${product.colors.map((c, i) => `
            <button 
              class="color-btn ${i === 0 ? 'active' : ''}" 
              style="background-color: ${c};" 
              data-color="${c}"
              title="Color option"
            ></button>
          `).join('')}
        </div>
      </div>
    ` : '';

    const sizeHTML = product.sizes && product.sizes.length > 0 ? `
      <div>
        <span class="product-option-label">Size</span>
        <div class="size-options">
          ${product.sizes.map((s, i) => `
            <button 
              class="size-btn ${i === 0 ? 'active' : ''}" 
              data-size="${s}"
            >${s}</button>
          `).join('')}
        </div>
      </div>
    ` : '';

    const galleryThumbsHTML = product.images && product.images.length > 1 ? `
      <div class="quick-view-thumbs">
        ${product.images.map((img, i) => `
          <img 
            src="${img}" 
            alt="Thumbnail" 
            class="quick-view-thumb ${i === 0 ? 'active' : ''}" 
            data-src="${img}"
          >
        `).join('')}
      </div>
    ` : '';

    modalBody.innerHTML = `
      <div class="quick-view-content">
        <div class="quick-view-gallery">
          ${galleryThumbsHTML}
          <div class="quick-view-main-image-wrap">
            <img src="${product.image}" alt="${product.name}" class="quick-view-main-image" id="qvMainImage">
          </div>
        </div>
        <div class="quick-view-info">
          <div>
            <span class="quick-view-brand">${product.brand}</span>
            <h2 class="quick-view-name">${product.name}</h2>
            <div class="product-card-rating mt-2">
              <span class="stars">${renderStars(product.rating)}</span>
              <span class="rating-count">(${product.reviews} reviews)</span>
            </div>
          </div>
          <div class="quick-view-price">
            <span class="price-current">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
            ${product.discount ? `<span class="price-discount">-${product.discount}%</span>` : ''}
          </div>
          <p class="quick-view-desc">${product.description}</p>
          ${colorHTML}
          ${sizeHTML}
          <div>
            <span class="product-option-label">Quantity</span>
            <div class="qty-control" id="qvQtyControl">
              <button class="qty-btn" data-action="minus">-</button>
              <input type="number" class="qty-input" value="1" min="1" max="${product.stock}">
              <button class="qty-btn" data-action="plus">+</button>
            </div>
          </div>
          <div class="quick-view-actions">
            <button class="btn btn-primary btn-lg w-full" id="qvAddToCartBtn">Add To Cart — ${formatPrice(product.price)}</button>
          </div>
          <div class="quick-view-footer">
            <a href="product.html?id=${product.id}" class="view-details-link">
              View Full Product Details →
            </a>
          </div>
        </div>
      </div>
    `;

    // Quick View Image Switching
    const mainImg = modalBody.querySelector('#qvMainImage');
    modalBody.querySelectorAll('.quick-view-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        modalBody.querySelectorAll('.quick-view-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.src = thumb.dataset.src;
      });
    });

    // Options selection
    modalBody.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalBody.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = btn.dataset.color;
      });
    });

    modalBody.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalBody.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
      });
    });

    // Quantity controls
    initQuantityControl(modalBody.querySelector('#qvQtyControl'), (qty) => {
      selectedQty = qty;
      const addBtn = modalBody.querySelector('#qvAddToCartBtn');
      if (addBtn) {
        addBtn.textContent = `Add To Cart — ${formatPrice(product.price * selectedQty)}`;
      }
    });

    // Add to cart button
    const addToCartBtn = modalBody.querySelector('#qvAddToCartBtn');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', () => {
        Cart.addItem(product, selectedQty, { color: selectedColor, size: selectedSize });
        Toast.success('Cart Updated', `${selectedQty}x ${product.name} added to your cart.`);
        Modal.close('quickViewModal');
      });
    }

    Modal.open('quickViewModal');
  }

  return {
    renderProductCard,
    renderGrid,
    openQuickView,
    setupCardEventListeners
  };
})();
