// GreenStoreFinds: small helper script for product cards and the mobile menu.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const featured = document.getElementById('featured-products');
  const listing = document.getElementById('category-products');
  const search = document.getElementById('product-search');

  fetch('data/products.json')
    .then(response => {
      if (!response.ok) throw new Error('Could not load product data');
      return response.json();
    })
    .then(data => {
      const products = data.products || [];
      if (featured) renderProducts(products.filter(p => p.featured).slice(0, 3), featured);
      if (listing) {
        const category = listing.dataset.category;
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered, listing);
        updateCount(filtered.length);
        if (search) search.addEventListener('input', () => {
          const term = search.value.trim().toLowerCase();
          const matches = filtered.filter(p => `${p.name} ${p.description}`.toLowerCase().includes(term));
          renderProducts(matches, listing);
          updateCount(matches.length);
        });
      }
    })
    .catch(() => {
      const message = '<div class="empty-state">Products could not be loaded. Please check that the site files are uploaded in the correct folders.</div>';
      if (featured) featured.innerHTML = message;
      if (listing) listing.innerHTML = message;
    });

  function updateCount(count) {
    const countEl = document.getElementById('product-count');
    if (countEl) countEl.textContent = `${count} product${count === 1 ? '' : 's'} in this category`;
  }

  function renderProducts(products, container) {
    if (!products.length) {
      container.innerHTML = '<div class="empty-state">No products have been added here yet. Check back soon!</div>';
      return;
    }
    container.innerHTML = products.map(product => {
      const image = product.image
        ? `<img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">`
        : '<div class="product-placeholder" aria-hidden="true">🌱</div>';
      const amazon = safeURL(product.amazonUrl);
      const meesho = safeURL(product.meeshoUrl);
      const buttons = [
        amazon ? `<a class="shop-button amazon" href="${amazon}" target="_blank" rel="sponsored nofollow noopener">Amazon</a>` : '',
        meesho ? `<a class="shop-button meesho" href="${meesho}" target="_blank" rel="sponsored nofollow noopener">Meesho</a>` : ''
      ].filter(Boolean).join('');
      return `<article class="product-card">${image}<div class="product-info"><span class="product-category">${escapeHTML(product.categoryLabel || '')}</span><h3>${escapeHTML(product.name)}</h3><p>${escapeHTML(product.description || '')}</p>${buttons ? `<div class="shop-links">${buttons}</div>` : '<p class="muted">Shopping links coming soon.</p>'}</div></article>`;
    }).join('');
  }

  function safeURL(value) {
    if (!value || value.includes('PASTE_')) return '';
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? escapeHTML(url.href) : '';
    } catch { return ''; }
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }
});
