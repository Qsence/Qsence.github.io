/**
 * 产品中心 · 路由与渲染
 * products.html                     分类总览
 * products/{cat}.html               分类列表（可抓取）
 * products/{cat}/{id}.html          产品详情（可抓取）
 * 旧 hash products.html#/... → 自动跳转真实路径
 */
(function () {
  'use strict';

  const app = document.getElementById('products-app');
  if (!app) return;

  function migrateLegacyHash() {
    const hash = location.hash.replace(/^#\/?/, '') || '';
    const parts = hash.split('/').filter(Boolean);
    if (!parts.length) return false;
    const q = location.search || '';
    if (parts.length === 1) {
      location.replace(`products/${parts[0]}${q}`);
      return true;
    }
    location.replace(`products/${parts[0]}/${parts[1]}${q}`);
    return true;
  }

  function parseRoute() {
    const hash = location.hash.replace(/^#\/?/, '') || '';
    const parts = hash.split('/').filter(Boolean);
    if (!parts.length) return { view: 'hub' };
    if (parts.length === 1) return { view: 'category', cat: parts[0] };
    return { view: 'detail', cat: parts[0], id: parts[1] };
  }

  function link(cat, id) {
    const p = location.pathname || '';
    const pre = (p === '/ru' || p.startsWith('/ru/')) ? '/ru' : '';
    if (id) return `${pre}/products/${cat}/${id}`;
    if (cat) return `${pre}/products/${cat}`;
    return `${pre}/products`;
  }

  function t(key, fallback) {
    return (typeof I18n !== 'undefined' && I18n.t(key) !== key) ? I18n.t(key) : fallback;
  }

  function catName(id) {
    return typeof I18n !== 'undefined' ? I18n.getCategoryName(id) : getCategoryById(id)?.name || id;
  }

  function breadcrumb(items) {
    return `<nav class="prod-breadcrumb">${items.map((it, i) => {
      const sep = i > 0 ? '<span class="sep">/</span>' : '';
      if (it.href) return `${sep}<a href="${it.href}">${it.label}</a>`;
      return `${sep}<span>${it.label}</span>`;
    }).join('')}</nav>`;
  }

  function renderHub() {
    const counts = countByCategory();
    const lang = I18n.getCurrentLang();
    document.body.dataset.seoPage = 'products-hub';
    delete document.body.dataset.seoCat;
    delete document.body.dataset.seoProduct;
    if (typeof Seo !== 'undefined') Seo.updateProductsHub(lang);

    app.innerHTML = `
      <div class="prod-hub-head">
        <p>${t('prod_hub_desc', 'Full range FDM filament — source factory direct supply')}</p>
      </div>
      <div class="cat-hub-grid">
        ${PRODUCT_CATEGORIES.map((cat) => {
          const meta = CATEGORY_META[cat.id] || {};
          return `
            <a href="${link(cat.id)}" class="cat-hub-card" style="--cat-color:${meta.color || '#6366f1'}">
              <div class="cat-hub-visual">${productImageHtml(`cat-${cat.id}`, { alt: typeof SeoKeywords !== 'undefined' ? SeoKeywords.productImageAlt(`cat-${cat.id}`, catName(cat.id)) : catName(cat.id), className: 'cat-hub-photo', gradient: [meta.color, '#6366f1'], name: catName(cat.id) })}</div>
              <div class="cat-hub-body">
                <h2>${catName(cat.id)}</h2>
                <p>${t(meta.descKey || '', cat.name + ' series')}</p>
                <span class="cat-hub-count">${counts[cat.id] || 0} ${t('prod_series_count', 'series')}</span>
              </div>
            </a>`;
        }).join('')}
      </div>`;
  }

  function renderCategory(catId) {
    const cat = getCategoryById(catId);
    if (!cat) { renderHub(); return; }
    const meta = CATEGORY_META[catId] || {};
    const lang = I18n.getCurrentLang();
    const items = getProductsByCategory(catId).map((raw) => ProductI18n.localizeProduct(raw, lang));

    document.body.dataset.seoPage = 'products-cat';
    document.body.dataset.seoCat = catId;
    delete document.body.dataset.seoProduct;
    if (typeof Seo !== 'undefined') Seo.updateProductsCategory(catId, lang);

    app.innerHTML = `
      ${breadcrumb([
        { href: link(), label: t('prod_hub_title', 'Products') },
        { label: catName(catId) },
      ])}
      <div class="cat-list-head">
        <h1><span class="cat-badge" style="background:${meta.color}22;color:${meta.color}">${cat.icon}</span>${typeof SeoKeywords !== 'undefined' && SeoKeywords.categoryLanding ? SeoKeywords.categoryLanding(catId).h1 : catName(catId)}</h1>
        <p class="cat-list-intro">${typeof SeoKeywords !== 'undefined' && SeoKeywords.categoryLanding ? SeoKeywords.categoryLanding(catId).intro : ''}</p>
        <p style="color:var(--text-muted)">${items.length} ${t('prod_series_count', 'series')}</p>
      </div>
      <div class="series-grid">
        ${items.map((p) => `
          <a href="${link(catId, p.id)}" class="series-card">
            <div class="series-card-img">${productImageHtml(p.id, { alt: typeof SeoKeywords !== 'undefined' ? SeoKeywords.productImageAlt(p.id, p.name) : p.name, className: 'series-card-photo', gradient: p.gradient, name: p.name })}</div>
            <div class="series-card-name">
              ${p.name}
              <span class="series-card-tag">${p.tagline}</span>
            </div>
          </a>`).join('')}
      </div>`;
  }

  /** Detail markup lives in product-page-hydrate.js (prod-pdp). Hub never paints old prod-detail-grid. */
  function renderDetail(catId, productId) {
    location.replace(link(catId, productId) + (location.search || ''));
  }

  function render() {
    try {
      if (migrateLegacyHash()) return;
      if (typeof PRODUCT_CATEGORIES === 'undefined' || typeof PRODUCTS === 'undefined') {
        app.innerHTML = '<p style="color:#f87171;padding:40px 0">Product data failed to load. Please refresh.</p>';
        return;
      }
      const route = parseRoute();
      window.scrollTo(0, 0);
      // hub only on products.html; category/detail use prerendered paths
      renderHub();
    } catch (err) {
      console.error('Products render error:', err);
      app.innerHTML = `<p style="color:#f87171;padding:40px 0">Error: ${err.message}</p>`;
    }
  }

  window.addEventListener('hashchange', render);
  // Single paint path: I18n.start() → langchange → render (avoid DOMContentLoaded+load triple flash)
  document.addEventListener('langchange', render);
})();
