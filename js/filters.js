/* ============================================================
   LUXORA — filters.js
   State Management & Logic for Searching, Filtering & Sorting
   ============================================================ */

const Filters = (() => {

  const state = {
    searchQuery: '',
    category: 'All',
    brands: [],
    minPrice: 0,
    maxPrice: 2000,
    currentMaxPrice: 2000,
    rating: 0,
    inStockOnly: false,
    sortBy: 'featured',
    viewMode: 'grid'
  };

  let onFilterChangeCallback = null;

  function init(options = {}) {
    if (options.onFilterChange) {
      onFilterChangeCallback = options.onFilterChange;
    }
    
    // Parse URL params if available
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('category')) {
      state.category = urlParams.get('category');
    }
    if (urlParams.has('search')) {
      state.searchQuery = urlParams.get('search');
    }
    if (urlParams.has('brand')) {
      state.brands = [urlParams.get('brand')];
    }
  }

  function getFilteredProducts() {
    let result = [...PRODUCTS];

    // 1. Search Query
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // 2. Category Filter
    if (state.category && state.category !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === state.category.toLowerCase());
    }

    // 3. Brand Filter
    if (state.brands.length > 0) {
      result = result.filter(p => state.brands.includes(p.brand));
    }

    // 4. Price Filter
    result = result.filter(p => p.price <= state.currentMaxPrice);

    // 5. Rating Filter
    if (state.rating > 0) {
      result = result.filter(p => p.rating >= state.rating);
    }

    // 6. In Stock Filter
    if (state.inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // 7. Sorting
    switch (state.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }

  function setCategory(cat) {
    state.category = cat;
    notifyChange();
  }

  function setSearchQuery(query) {
    state.searchQuery = query;
    notifyChange();
  }

  function setMaxPrice(price) {
    state.currentMaxPrice = price;
    notifyChange();
  }

  function toggleBrand(brand) {
    const idx = state.brands.indexOf(brand);
    if (idx > -1) state.brands.splice(idx, 1);
    else state.brands.push(brand);
    notifyChange();
  }

  function setRating(rating) {
    state.rating = state.rating === rating ? 0 : rating;
    notifyChange();
  }

  function toggleInStock() {
    state.inStockOnly = !state.inStockOnly;
    notifyChange();
  }

  function setSortBy(sortBy) {
    state.sortBy = sortBy;
    notifyChange();
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    notifyChange();
  }

  function clearAll() {
    state.searchQuery = '';
    state.category = 'All';
    state.brands = [];
    state.currentMaxPrice = state.maxPrice;
    state.rating = 0;
    state.inStockOnly = false;
    state.sortBy = 'featured';
    notifyChange();
  }

  function notifyChange() {
    if (onFilterChangeCallback) {
      onFilterChangeCallback(getFilteredProducts(), state);
    }
  }

  return {
    state,
    init,
    getFilteredProducts,
    setCategory,
    setSearchQuery,
    setMaxPrice,
    toggleBrand,
    setRating,
    toggleInStock,
    setSortBy,
    setViewMode,
    clearAll,
    notifyChange
  };
})();
