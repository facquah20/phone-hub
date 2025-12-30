// Shared site JS: product data and render helpers
(function () {
  const products = [
    {
      id: '1',
      name: 'Apex X Pro 6.7"',
      price: 1299.0,
      category: 'Smartphones',
      image: 'https://themavemall.com/cdn/shop/files/ApexPro.jpg?v=1716956296&width=1946',
      description: 'Powerful performance, vivid display, and long battery life.',
      specs: {ram: '8GB', storage: '128GB', camera: '108MP'}
    },
    {
      id: '2',
      name: 'Aurora Mini',
      price: 699.0,
      category: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=9c7fc7bdf6a8b1d0f2c7a8b6f5a1d3a9',
      description: 'Compact design with exceptional camera performance.',
      specs: {ram: '6GB', storage: '64GB', camera: '48MP'}
    },
    {
      id: '3',
      name: 'PowerBank 20,000mAh',
      price: 79.99,
      category: 'Accessories',
      image: 'https://media.istockphoto.com/id/1409737619/photo/a-mobile-phone-being-charged-using-a-power-bank-is-on-the-table.jpg?s=612x612&w=0&k=20&c=Z8T2cLqSCItTo3UwbeL-Lx8N4gyjMH7QUvxd_XVuQlU=',
      description: 'High-capacity power bank with fast charging support.'
    },
    {
      id: '4',
      name: 'Clear Case (iPhone/Android)',
      price: 19.99,
      category: 'Accessories',
      image: 'https://cdn.thewirecutter.com/wp-content/media/2024/10/BEST-IPHONE-16-CASES-2048px-4833-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp',
      description: 'Slim, transparent case for everyday protection.'
    }
  ];

  function formatCurrency(v) {
    return 'GHS ' + v.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
  }

  function renderCard(p) {
    return `
      <article class="rounded bg-white p-4 shadow hover:shadow-lg transition">
        <a href="product.html?id=${p.id}" class="block">
          <img src="${p.image}" alt="${p.name}" class="h-44 w-full object-cover rounded"/>
          <h3 class="mt-3 font-semibold">${p.name}</h3>
          <p class="mt-1 text-sm text-gray-600">${p.category}</p>
          <div class="mt-2 font-bold">${formatCurrency(p.price)}</div>
        </a>
        <div class="mt-3 flex items-center justify-between">
          <button data-product-id="${p.id}" class="add-to-cart rounded border border-gray-500 bg-brand px-3 py-1 text-sm font-semibold">Add to cart</button>
          <a href="product.html?id=${p.id}" class="text-sm text-gray-600">Details →</a>
        </div>
      </article>
    `;
  }

  function renderProductsGrid(selector, search = '', category = '') {
    const container = document.querySelector(selector);
    if (!container) return;
    const q = (search || '').toLowerCase();
    const filtered = products.filter(p => {
      const matchesSearch = q === '' || p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q);
      const matchesCategory = !category || p.category === category;
      return matchesSearch && matchesCategory;
    });
    container.innerHTML = filtered.map(p => renderCard(p)).join('') || '<p class="text-gray-600">No products found.</p>';
  }

  function populateCategoryFilter(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    const cats = Array.from(new Set(products.map(p => p.category)));
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      el.appendChild(opt);
    });
  }

  function renderFeaturedProducts(selector, limit = 3) {
    const container = document.querySelector(selector);
    if (!container) return;
    const items = products.slice(0, limit);
    container.innerHTML = items.map(p => `
      <article class="rounded bg-white p-4 shadow">
        <a href="product.html?id=${p.id}">
          <img src="${p.image}" alt="${p.name}" class="h-48 w-full object-cover rounded"/>
          <h4 class="mt-3 font-semibold">${p.name}</h4>
          <div class="mt-1 font-bold">${formatCurrency(p.price)}</div>
        </a>
      </article>
    `).join('');
  }

  function renderProductDetail(id, targetSelector) {
    const target = document.querySelector(targetSelector || '#product-detail');
    if (!target) return;
    const p = products.find(x => x.id === String(id));
    if (!p) {
      target.innerHTML = '<p class="text-gray-600">Product not found.</p>';
      return;
    }
    target.innerHTML = `
      <div class="grid gap-6 md:grid-cols-2 items-start">
        <div>
          <img src="${p.image}" alt="${p.name}" class="w-full rounded shadow object-cover" />
        </div>
        <div>
          <h1 class="text-2xl font-bold">${p.name}</h1>
          <p class="text-gray-600 mt-2">${p.description || ''}</p>
          <div class="mt-4 text-xl font-extrabold">${formatCurrency(p.price)}</div>
          <div class="mt-4">
            <button class="add-to-cart rounded  border border-grey-500 bg-brand px-4 py-2 font-semibold mt-2" data-product-id="${p.id}">Add to cart</button>
          </div>
          
          <div class="mt-6">
            <h4 class="font-semibold">Specifications</h4>
            <ul class="mt-2 text-sm text-gray-600">
              ${p.specs ? Object.entries(p.specs).map(([k,v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('') : '<li>—</li>'}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  // Mobile menu toggle used on index
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-button');
    if (!btn) return;
    const menu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-open');
    const closeIcon = document.getElementById('menu-close');
    btn.addEventListener('click', () => {
      const open = menu.classList.toggle('hidden');
      openIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    });
  }

  // expose to global for simple pages
  window.renderProductsGrid = renderProductsGrid;
  window.populateCategoryFilter = populateCategoryFilter;
  window.renderFeaturedProducts = renderFeaturedProducts;
  window.renderProductDetail = renderProductDetail;

  document.addEventListener('DOMContentLoaded', () => {
    // init featured on pages that have #featured-grid
    renderFeaturedProducts('#featured-grid');
    initMobileMenu();
  });

  // --- Cart logic ---
  const CART_KEY = 'aph_cart_v1';

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  }

  function addToCart(productId, qty = 1) {
    const cart = loadCart();
    cart[productId] = (cart[productId] || 0) + Number(qty);
    saveCart(cart);
    renderCartModal();
  }

  function removeFromCart(productId) {
    const cart = loadCart();
    delete cart[productId];
    saveCart(cart);
    renderCartModal();
  }

  function clearCart() {
    saveCart({});
    renderCartModal();
  }

  function cartItemsDetailed() {
    const cart = loadCart();
    return Object.keys(cart).map(id => {
      const p = products.find(x => x.id === String(id));
      return { product: p, qty: cart[id] };
    }).filter(Boolean);
  }

  function cartTotal() {
    return cartItemsDetailed().reduce((s, it) => s + (it.product ? it.product.price * it.qty : 0), 0);
  }

  function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    if (!countEl) return;
    const total = Object.values(loadCart()).reduce((s, v) => s + Number(v), 0);
    countEl.textContent = String(total);
  }

  function renderCartModal() {
    const el = document.getElementById('cart-contents');
    const totalEl = document.getElementById('cart-total');
    if (!el || !totalEl) return;
    const items = cartItemsDetailed();
    if (!items.length) {
      el.innerHTML = '<p class="text-gray-600">Your cart is empty.</p>';
      totalEl.textContent = 'Total: GHS 0.00';
      return;
    }
    el.innerHTML = items.map(it => `
      <div class="flex items-center gap-4 py-3 border-b">
        <img src="${it.product.image}" alt="${it.product.name}" class="h-16 w-16 object-cover rounded" />
        <div class="flex-1">
          <div class="font-semibold">${it.product.name}</div>
          <div class="text-sm text-gray-600">${formatCurrency(it.product.price)} × ${it.qty}</div>
        </div>
        <div class="text-right">
          <div class="font-bold">${formatCurrency(it.product.price * it.qty)}</div>
          <button data-remove-id="${it.product.id}" class="mt-2 text-sm text-red-600 remove-from-cart">Remove</button>
        </div>
      </div>
    `).join('');
    totalEl.textContent = 'Total: ' + formatCurrency(cartTotal());
  }

  function openCartModal() {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderCartModal();
  }

  function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function checkoutSimulation() {
    const items = cartItemsDetailed();
    if (!items.length) {
      alert('Your cart is empty.');
      return;
    }
    const summary = items.map(it => `${it.product.name} × ${it.qty}`).join('\n');
    // simulate checkout
    const ok = confirm('Simulate checkout for:\n' + summary + '\n\nProceed?');
    if (ok) {
      clearCart();
      alert('Thank you — your order has been placed.');
      closeCartModal();
    }
  }

  // Delegate event listeners
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!t) return;

    // open cart
    if (t.id === 'cart-button' || t.closest && t.closest('#cart-button')) {
      openCartModal();
      return;
    }

    // close cart
    if (t.id === 'cart-close') {
      closeCartModal();
      return;
    }

    // remove from cart
    if (t.classList && t.classList.contains('remove-from-cart')) {
      const id = t.getAttribute('data-remove-id');
      if (id) removeFromCart(id);
      return;
    }

    // add-to-cart buttons
    if (t.classList && t.classList.contains('add-to-cart')) {
      const id = t.getAttribute('data-product-id');
      const qty = t.getAttribute('data-qty') || 1;
      if (id){
        addToCart(id, qty)
        alert('Product added to cart.');
      };
      return;
    }

    // checkout
    if (t.id === 'cart-checkout') {
      checkoutSimulation();
      return;
    }

    // clear cart
    if (t.id === 'cart-clear') {
      if (confirm('Clear cart?')) clearCart();
      return;
    }
  });

  // initialize cart count on load
  updateCartCount();

})();
