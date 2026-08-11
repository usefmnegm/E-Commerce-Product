/* ============================================================
   LUXORA — product-details.js
   Product Detail Page Specific Logic (Gallery, Variants, Accordion)
   ============================================================ */

const ProductDetails = (() => {

  function init() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
      window.location.href = 'shop.html';
      return;
    }

    const product = getProductById(id);
    if (!product) {
      window.location.href = 'shop.html';
      return;
    }

    renderProductDetails(product);
    renderRelatedProducts(product);
  }

  function renderProductDetails(product) {
    const container = document.getElementById('productDetailLayout');
    if (!container) return;

    // Update document title
    document.title = `${product.name} — LUXORA Premium E-Commerce`;

    // Breadcrumb
    const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
    const breadcrumbCategory = document.getElementById('breadcrumbCategory');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = product.name;
    if (breadcrumbCategory) {
      breadcrumbCategory.textContent = product.category;
      breadcrumbCategory.href = `shop.html?category=${encodeURIComponent(product.category)}`;
    }

    let selectedColor = product.colors && product.colors.length > 0 ? product.colors[0] : null;
    let selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
    let selectedQty = 1;

    const isWishlisted = Wishlist.hasItem(product.id);

    const galleryThumbsHTML = product.images && product.images.length > 1 ? `
      <div class="product-thumbs">
        ${product.images.map((img, i) => `
          <img 
            src="${img}" 
            alt="Thumbnail" 
            class="product-thumb ${i === 0 ? 'active' : ''}" 
            data-src="${img}"
          >
        `).join('')}
      </div>
    ` : '';

    const colorHTML = product.colors && product.colors.length > 0 ? `
      <div>
        <span class="product-option-label">Color Option</span>
        <div class="color-options">
          ${product.colors.map((c, i) => `
            <button 
              class="color-btn ${i === 0 ? 'active' : ''}" 
              style="background-color: ${c};" 
              data-color="${c}"
              title="Select color"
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

    container.innerHTML = `
      <div class="product-gallery">
        ${galleryThumbsHTML}
        <div class="product-main-image-wrap">
          <img src="${product.image}" alt="${product.name}" class="product-main-image" id="pdMainImage">
        </div>
      </div>

      <div class="product-info">
        <div>
          <span class="product-info-brand">${product.brand}</span>
          <h1 class="product-info-name">${product.name}</h1>
          <div class="product-card-rating mt-2">
            <span class="stars">${renderStars(product.rating)}</span>
            <span class="rating-count">(${product.reviews} customer reviews)</span>
          </div>
        </div>

        <div class="product-info-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          ${product.discount ? `<span class="price-discount">Save ${product.discount}%</span>` : ''}
        </div>

        <p class="product-info-desc">${product.description}</p>

        ${colorHTML}
        ${sizeHTML}

        <div>
          <span class="product-option-label">Quantity</span>
          <div class="quantity-wrap">
            <div class="qty-control" id="pdQtyControl">
              <button class="qty-btn" data-action="minus">-</button>
              <input type="number" class="qty-input" value="1" min="1" max="${product.stock}">
              <button class="qty-btn" data-action="plus">+</button>
            </div>
            <span class="filter-count" style="margin-left:12px">${product.stock} items in stock</span>
          </div>
        </div>

        <div class="product-info-actions">
          <button class="btn btn-primary btn-lg" id="pdAddToCartBtn">Add to Cart — ${formatPrice(product.price)}</button>
          <button class="btn btn-outline btn-lg" id="pdBuyNowBtn">Buy Now</button>
          <button class="wishlist-btn-detail ${isWishlisted ? 'active' : ''}" id="pdWishlistBtn" title="Wishlist">
            <svg viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
        </div>

        <!-- Accordions -->
        <div class="accordion mt-6">
          <div class="accordion-item open">
            <button class="accordion-btn">
              <span>Product Details & Specifications</span>
              <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            </button>
            <div class="accordion-content" style="height: auto;">
              <div class="accordion-content-inner">
                <ul>
                  <li>Authentic luxury craftsmanship from ${product.brand}</li>
                  <li>Category: ${product.category}</li>
                  <li>Premium materials sourced under ethical standards</li>
                  <li>Hand-inspected before dispatch</li>
                  <li>Includes branded protective packaging and certificate of authenticity</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <button class="accordion-btn">
              <span>Shipping & Delivery</span>
              <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            </button>
            <div class="accordion-content">
              <div class="accordion-content-inner">
                <p>Complimentary express shipping on all orders over $200. Standard delivery arrives within 2–4 business days. Signature required upon delivery.</p>
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <button class="accordion-btn">
              <span>Returns & Exchanges</span>
              <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            </button>
            <div class="accordion-content">
              <div class="accordion-content-inner">
                <p>We accept returns of unused items in original condition with tags attached within 30 days of delivery. Prepaid return labels provided inside your package.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Gallery switching
    const mainImg = container.querySelector('#pdMainImage');
    container.querySelectorAll('.product-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        container.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.src = thumb.dataset.src;
      });
    });

    // Options Selection
    container.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = btn.dataset.color;
      });
    });

    container.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
      });
    });

    // Quantity controls
    initQuantityControl(container.querySelector('#pdQtyControl'), (qty) => {
      selectedQty = qty;
      const addBtn = container.querySelector('#pdAddToCartBtn');
      if (addBtn) addBtn.textContent = `Add to Cart — ${formatPrice(product.price * selectedQty)}`;
    });

    // Buttons
    const addCartBtn = container.querySelector('#pdAddToCartBtn');
    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => {
        Cart.addItem(product, selectedQty, { color: selectedColor, size: selectedSize });
        Toast.success('Cart Updated', `${selectedQty}x ${product.name} added to your cart.`);
      });
    }

    const buyNowBtn = container.querySelector('#pdBuyNowBtn');
    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', () => {
        Cart.addItem(product, selectedQty, { color: selectedColor, size: selectedSize });
        window.location.href = 'cart.html';
      });
    }

    const wishlistBtn = container.querySelector('#pdWishlistBtn');
    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', () => {
        const added = Wishlist.toggleItem(product);
        if (added) {
          wishlistBtn.classList.add('active');
          wishlistBtn.querySelector('svg').setAttribute('fill', 'currentColor');
          Toast.success('Wishlist', `${product.name} added to your wishlist.`);
        } else {
          wishlistBtn.classList.remove('active');
          wishlistBtn.querySelector('svg').setAttribute('fill', 'none');
          Toast.info('Wishlist', `${product.name} removed from your wishlist.`);
        }
      });
    }

    initAccordions(container);
  }

  function renderRelatedProducts(product) {
    const relatedContainer = document.getElementById('relatedProductsGrid');
    if (!relatedContainer) return;
    const related = getRelatedProducts(product, 4);
    Products.renderGrid(relatedContainer, related);
  }

  return { init };
})();
