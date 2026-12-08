/**
 * Qianshuo官网 · 交互逻辑 + 多语言
 */
(function () {
  'use strict';

  let activeCategory = 'petg';

  function initPrinterAnimation() {
    const stack = document.getElementById('layer-stack');
    const head = document.getElementById('print-head');
    const gantry = head?.closest('.gantry-zone');
    const scene = document.getElementById('printer-scene');
    const layerNum = document.getElementById('print-layer-num');
    if (!stack || !head) return;

    function setHeadVars(props) {
      const target = gantry || head;
      Object.entries(props).forEach(([key, val]) => target.style.setProperty(key, val));
    }

    const COLORS = ['#1568B8', '#2EC8A0', '#F2C14E', '#F07A3A', '#E23B78', '#7B5CFF'];
    // 抽象模型轮廓：由窄到宽再收窄（类花瓶/零件）
    const PROFILE = [38, 44, 50, 56, 62, 66, 68, 70, 70, 68, 64, 58, 50, 42, 36, 30];
    const SWEEP = 72;
    const LAYER_H = 6;
    const LAYER_GAP = 2;

    let layerIndex = 0;
    let sweepPos = -1;
    let rafId = null;
    let lastTs = 0;
    let paused = false;

    function resetPrint() {
      stack.innerHTML = '';
      layerIndex = 0;
      sweepPos = -1;
      setHeadVars({
        '--head-x': '0px',
        '--head-z': '0px',
        '--extrusion-h': '0px',
      });
      if (layerNum) layerNum.textContent = '00';
    }

    function addLayer(i) {
      const w = PROFILE[i];
      const layer = document.createElement('div');
      layer.className = 'layer printing';
      layer.style.width = w + '%';
      layer.style.background = COLORS[i % COLORS.length];
      stack.appendChild(layer);
      if (layerNum) layerNum.textContent = String(i + 1).padStart(2, '0');

      const lift = i * (LAYER_H + LAYER_GAP);
      setHeadVars({
        '--head-z': (lift * 0.52) + 'px',
        '--extrusion-h': Math.min(28 + lift * 0.22, 72) + 'px',
      });
    }

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      const dt = ts - lastTs;
      lastTs = ts;

      if (!paused) {
        sweepPos += dt * 0.001;
        if (sweepPos >= 1) {
          sweepPos = 0;
          if (layerIndex < PROFILE.length) {
            addLayer(layerIndex);
            layerIndex++;
          } else {
            paused = true;
            setTimeout(() => {
              resetPrint();
              paused = false;
              lastTs = 0;
            }, 2200);
          }
        }

        const x = Math.sin(sweepPos * Math.PI * 2) * SWEEP;
        setHeadVars({ '--head-x': x + 'px' });
      }

      rafId = requestAnimationFrame(tick);
    }

    resetPrint();
    rafId = requestAnimationFrame(tick);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    });
  }

  function initCanvas() {
    const canvas = document.getElementById('layer-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      particles = Array.from({ length: 40 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        color: '#2F96FF',
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  function renderTabs() {
    const container = document.getElementById('category-tabs');
    if (!container || typeof PRODUCT_CATEGORIES === 'undefined') return;

    container.innerHTML = PRODUCT_CATEGORIES.map((cat) =>
      `<button class="tab-btn${cat.id === activeCategory ? ' active' : ''}" data-cat="${cat.id}">
        ${cat.icon} ${I18n.getCategoryName(cat.id)}
      </button>`
    ).join('');

    container.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderTabs();
        renderProducts();
      });
    });
  }

  function productDetailHref(cat, id) {
    const base = `/products/${cat}/${id}`;
    const lang = I18n.getCurrentLang();
    if (lang && lang !== 'en') return `${base}?lang=${encodeURIComponent(lang)}`;
    return base;
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid || typeof PRODUCTS === 'undefined') return;

    const filtered = PRODUCTS.filter((p) => p.category === activeCategory);
    const viewDetail = I18n.t('prod_view_detail');
    const waLabel = I18n.t('prod_whatsapp_inquire') || 'WhatsApp Quote';
    grid.innerHTML = filtered.map((raw) => {
      const p = typeof enrichProduct === 'function' ? enrichProduct(raw) : raw;
      const href = productDetailHref(p.category, p.id);
      const pageUrl = `${location.origin}${href.split('?')[0]}`;
      const wa = typeof productWhatsAppUrl === 'function'
        ? productWhatsAppUrl(p.name, pageUrl)
        : 'https://wa.me/85253070568';
      const photo = productImageHtml(p.id, { alt: typeof SeoKeywords !== 'undefined' ? SeoKeywords.productImageAlt(p.id, p.name) : p.name, className: 'product-card-photo', gradient: p.gradient, name: p.name });
      const blurb = p.tagline || p.desc || '';
      return `
        <article class="product-card">
          <a href="${href}" class="product-card-media" tabindex="-1" aria-hidden="true">
            <div class="product-card-header">${photo}</div>
          </a>
          <div class="product-card-body">
            <h3 class="product-card-title"><a href="${href}">${p.name}</a></h3>
            <p class="product-card-desc">${blurb}</p>
            <div class="product-card-actions">
              <a href="${href}" class="btn btn-outline btn-sm btn-full">${viewDetail}</a>
              <a href="${wa}" class="btn btn-whatsapp btn-sm btn-full" target="_blank" rel="noopener noreferrer">${waLabel}</a>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  let activeColorMaterial = 'petg';

  function renderColorMaterialTabs() {
    const tabs = document.getElementById('color-material-tabs');
    if (!tabs || typeof COLOR_SHOWCASE_MATERIALS === 'undefined') return;

    tabs.innerHTML = COLOR_SHOWCASE_MATERIALS.map((id) => {
      const p = typeof getProductById === 'function' ? getProductById(id) : null;
      if (!p) return '';
      return `<button type="button" class="color-mat-tab${id === activeColorMaterial ? ' active' : ''}" data-id="${id}">${p.name}</button>`;
    }).join('');

    tabs.querySelectorAll('.color-mat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeColorMaterial = btn.dataset.id;
        renderColorMaterialTabs();
        renderColorCatalog();
      });
    });
  }

  function renderColorCatalog() {
    const grid = document.getElementById('color-catalog-grid');
    const title = document.getElementById('color-material-name');
    const countEl = document.getElementById('color-material-count');
    const totalEl = document.getElementById('color-catalog-total');
    if (!grid || typeof getProductColors !== 'function') return;

    const p = typeof getProductById === 'function' ? getProductById(activeColorMaterial) : null;
    const colors = getProductColors(activeColorMaterial);

    if (title && p) title.textContent = p.name;
    if (countEl) {
      countEl.textContent = colors.length
        ? `${colors.length} ${I18n.t('color_count_unit')}`
        : '';
    }
    grid.innerHTML = colors.length
      ? colors.map((c) => colorSampleItemHtml(c, p ? p.name : '')).join('')
      : `<p class="color-catalog-empty">${I18n.t('color_catalog_empty')}</p>`;

    if (totalEl && typeof countTotalColorOptions === 'function') {
      totalEl.textContent = I18n.t('color_catalog_total').replace('{n}', countTotalColorOptions());
    }
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    if (typeof InquiryShared !== 'undefined') {
      InquiryShared.prefillMainForm();
      InquiryShared.bindForm(form);
    }
  }

  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 50 ? '0 4px 24px rgba(0,0,0,0.3)' : 'none';
    }, { passive: true });
  }

  function shortBlogExcerpt(text, maxLen) {
    const raw = String(text || '').replace(/\s+/g, ' ').trim();
    if (!raw) return '';
    if (raw.length <= maxLen) return raw;
    const cut = raw.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`;
  }

  function renderBlogTeaser() {
    const grid = document.getElementById('blog-teaser-grid');
    if (!grid || typeof getBlogPostsSorted !== 'function') return;

    const posts = getBlogPostsSorted().slice(0, 4);
    const lang = I18n.getCurrentLang();
    const path = location.pathname || '';
    const pre = (path === '/ru' || path.startsWith('/ru/')) ? '/ru' : '';
    const assetUrl = (src) => {
      if (!src) return '';
      if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
      return `/${String(src).replace(/^\//, '')}`;
    };

    grid.innerHTML = posts.map((post) => {
      const loc = getBlogLocale(post, lang);
      if (!loc) return '';
      const imgAlt = typeof SeoKeywords !== 'undefined' && SeoKeywords.blogImageAlt
        ? SeoKeywords.blogImageAlt(loc.title, post.productId)
        : (loc.title || '3D printing filament');
      const imgEsc = String(imgAlt).replace(/"/g, '&quot;');
      const excerpt = shortBlogExcerpt(loc.excerpt, 110);
      return `
        <a href="${pre}/blog/${post.id}" class="blog-teaser-card">
          <div class="blog-teaser-card-media">
            <img src="${assetUrl(post.image)}" alt="${imgEsc}" title="${imgEsc}" loading="lazy" />
          </div>
          <div class="blog-teaser-card-panel">
            <div class="blog-teaser-card-panel-inner">
              <time class="blog-teaser-card-date" datetime="${post.date}">${formatBlogDate(post.date, lang)}</time>
              <h3 class="blog-teaser-card-title">${loc.title}</h3>
              <div class="blog-teaser-card-reveal">
                <p class="blog-teaser-card-excerpt">${excerpt}</p>
                <span class="blog-teaser-card-more">${I18n.t('blog_read_more')} →</span>
              </div>
            </div>
          </div>
        </a>`;
    }).join('');
  }

  function initI18n() {
    document.body.dataset.seoPage = 'home';
    I18n.init();
    const mount = document.getElementById('lang-switcher-mount');
    if (mount && !mount.querySelector('.lang-switcher')) mount.appendChild(I18n.buildSwitcher());
    document.addEventListener('langchange', () => {
      renderTabs();
      renderProducts();
      renderColorMaterialTabs();
      renderColorCatalog();
      renderBlogTeaser();
    });
    // start() → apply() → langchange → one render pass (no duplicate dispatch)
    I18n.start();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initI18n();
    initPrinterAnimation();
    initCanvas();
    initContactForm();
    if (typeof InquiryShared !== 'undefined' && InquiryShared.bindWhatsAppTracking) {
      InquiryShared.bindWhatsAppTracking(document);
    }
    initHeaderScroll();
    initCatalogLightbox();
  });

  function initCatalogLightbox() {
    const trigger = document.getElementById('catalog-view');
    if (!trigger) return;
    const src = trigger.getAttribute('data-catalog-src')
      || trigger.getAttribute('href')
      || 'assets/catalog/QSENCE-3D-Filament-Color-CARD-2026.pdf';
    // PDF opens in a new tab via <a href>; skip image lightbox.
    if (trigger.tagName === 'A' || /\.pdf(\?|#|$)/i.test(src)) return;

    let overlay = null;

    function close() {
      if (!overlay) return;
      overlay.remove();
      overlay = null;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    function open() {
      if (overlay) return;
      overlay = document.createElement('div');
      overlay.className = 'catalog-lightbox';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      const closeLabel = I18n.t('catalog_lightbox_close') || 'Close';
      const openLabel = I18n.t('catalog_lightbox_open') || 'Open full size';
      overlay.innerHTML = `
        <div class="catalog-lightbox-bar">
          <a class="catalog-lightbox-full" href="${src}" target="_blank" rel="noopener">${openLabel}</a>
          <button type="button" class="catalog-lightbox-x" aria-label="${closeLabel}">×</button>
        </div>
        <div class="catalog-lightbox-scroll">
          <img src="${src}" alt="Qianshuo Filament Catalog" decoding="async" />
        </div>`;
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';
      overlay.querySelector('.catalog-lightbox-x').addEventListener('click', close);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.classList.contains('catalog-lightbox-scroll')) close();
      });
      document.addEventListener('keydown', onKey);
    }

    trigger.addEventListener('click', open);
  }
})();
