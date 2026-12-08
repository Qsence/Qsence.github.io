/**
 * 预渲染 products/{cat}.html / products/{cat}/{id}.html
 * 恢复完整 i18n 导航 + 产品图 + 详情布局（与 products-page.js 一致）
 */
(function () {
  'use strict';

  const app = document.getElementById('products-app');
  if (!app) return;

  function t(key, fallback) {
    return (typeof I18n !== 'undefined' && I18n.t(key) !== key) ? I18n.t(key) : fallback;
  }

  function catName(id) {
    return typeof I18n !== 'undefined' ? I18n.getCategoryName(id) : getCategoryById(id)?.name || id;
  }

  function isRuPath() {
    const p = location.pathname || '';
    return p === '/ru' || p.startsWith('/ru/');
  }

  function ruPrefix() {
    return isRuPath() ? '/ru' : '';
  }

  function ruCatCopy(catId) {
    const map = {
      pla: {
        h1: 'Пластик для 3D-принтера — PLA оптом с завода Фошань',
        intro: 'Пластик для 3D-принтера и PLA пластик с завода в Фошане, рядом с Гуанчжоу. Поиск «филамент 3D Гуанчжоу» или PLA Гуанчжоу всё равно заказывает эти катушки FOB Фошань. 1,75 и 2,85 мм, ±0,03 мм. От 50 кг. Образцы 1–2 катушки. PLA, PLA+, матовый, silk и wood. WhatsApp +852 5307 0568.',
      },
      petg: {
        h1: 'Поставщики PETG пластика — опт и OEM',
        intro: 'PETG пластик для 3D-принтера с завода в Фошани — опт и OEM. 1,75 и 2,85 мм, ±0,03 мм. От 50 кг. Образцы 1–2 катушки. Стандарт, матовый, прозрачный, shiny и PCTG. FOB Фошань. WhatsApp +852 5307 0568.',
      },
      flexible: {
        h1: 'TPU 85A vs 95A — гибкий пластик оптом',
        intro: 'Гибкий TPU филамент опт и OEM: сравните TPU 85A и 95A, плюс 90A, 98A и 72D. 1,75 мм ±0,03 мм, завод в Фошане, рядом с Гуанчжоу, от 50 кг, private label. FOB Фошань. WhatsApp +852 5307 0568.',
      },
    };
    return map[catId] || null;
  }

  function link(cat, id) {
    const pre = ruPrefix();
    if (id) return `${pre}/products/${cat}/${id}`;
    if (cat) return `${pre}/products/${cat}`;
    return `${pre}/products`;
  }

  function parseRoute() {
    const m = location.pathname.match(/\/products\/([^/]+)(?:\/([^/]+))?\/?$/);
    if (!m) return { view: 'hub' };
    if (m[2]) return { view: 'detail', cat: decodeURIComponent(m[1]), id: decodeURIComponent(m[2]) };
    return { view: 'category', cat: decodeURIComponent(m[1]) };
  }

  function breadcrumb(items) {
    return `<nav class="prod-breadcrumb">${items.map((it, i) => {
      const sep = i > 0 ? '<span class="sep">/</span>' : '';
      if (it.href) return `${sep}<a href="${it.href}">${it.label}</a>`;
      return `${sep}<span>${it.label}</span>`;
    }).join('')}</nav>`;
  }

  function shortRelatedExcerpt(text, maxLen) {
    const raw = String(text || '').replace(/\s+/g, ' ').trim();
    if (!raw) return '';
    if (raw.length <= maxLen) return raw;
    const cut = raw.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`;
  }

  function relatedBlogsHtml(productId, lang) {
    if (typeof getBlogPostsByProductId !== 'function' || typeof getBlogLocale !== 'function') {
      return '';
    }
    const posts = getBlogPostsByProductId(productId, 4);
    if (!posts.length) return '';
    const hasPostLang = (post, code) => !!(post.locales && post.locales[code])
      || (typeof BLOG_I18N !== 'undefined' && BLOG_I18N[post.id] && BLOG_I18N[post.id][code]);
    const cards = posts.map((post) => {
      const locLang = (lang === 'zh-TW' && !hasPostLang(post, 'zh-TW') && hasPostLang(post, 'zh')) ? 'zh' : lang;
      if (lang !== 'en' && !hasPostLang(post, locLang)) return '';
      const loc = getBlogLocale(post, locLang) || {};
      const title = loc.title || post.id;
      const excerpt = shortRelatedExcerpt(loc.excerpt || '', 110);
      const imgSrc =
        typeof assetUrl === 'function' ? assetUrl(post.image) : `/${String(post.image || '').replace(/^\//, '')}`;
      const imgEsc = String(title).replace(/"/g, '&quot;');
      const img = post.image
        ? `<img src="${imgSrc}" alt="${imgEsc}" title="${imgEsc}" loading="lazy" decoding="async" width="640" height="360" />`
        : '';
      const dateLabel =
        typeof formatBlogDate === 'function' ? formatBlogDate(post.date, lang) : post.date;
      return `
        <a href="${ruPrefix()}/blog/${post.id}" class="blog-teaser-card">
          <div class="blog-teaser-card-media">${img}</div>
          <div class="blog-teaser-card-panel">
            <div class="blog-teaser-card-panel-inner">
              <time class="blog-teaser-card-date" datetime="${post.date}">${dateLabel}</time>
              <h3 class="blog-teaser-card-title">${title}</h3>
              <div class="blog-teaser-card-reveal">
                <p class="blog-teaser-card-excerpt">${excerpt}</p>
                <span class="blog-teaser-card-more">${t('blog_read_more', 'Read more')} →</span>
              </div>
            </div>
          </div>
        </a>`;
    }).filter(Boolean).join('');
    if (!cards) return '';
    return `
      <section class="prod-related-blogs" aria-label="${t('prod_related_blogs', 'Related Articles')}">
        <h2 class="prod-section-title">${t('prod_related_blogs', 'Related Articles')}</h2>
        <div class="blog-teaser-grid prod-related-blogs-grid">${cards}</div>
        <p class="prod-related-blogs-more">
          <a href="${ruPrefix()}/blog" class="blog-teaser-card-more">${t('blog_view_all', 'View all articles')} →</a>
        </p>
      </section>`;
  }

  function renderCategory(catId) {
    const cat = getCategoryById(catId);
    if (!cat) return;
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
        <h1><span class="cat-badge" style="background:${meta.color}22;color:${meta.color}">${cat.icon}</span>${(isRuPath() && ruCatCopy(catId)) ? ruCatCopy(catId).h1 : ((lang !== 'en' && window.LOCALE_BUNDLE && window.LOCALE_BUNDLE[lang] && window.LOCALE_BUNDLE[lang]['cat_' + catId + '_h1']) ? window.LOCALE_BUNDLE[lang]['cat_' + catId + '_h1'] : ((lang === 'en' && typeof SeoKeywords !== 'undefined' && SeoKeywords.categoryLanding) ? SeoKeywords.categoryLanding(catId).h1 : catName(catId)))}</h1>
        <p class="cat-list-intro">${(isRuPath() && ruCatCopy(catId)) ? ruCatCopy(catId).intro : ((lang !== 'en' && window.LOCALE_BUNDLE && window.LOCALE_BUNDLE[lang] && window.LOCALE_BUNDLE[lang]['cat_' + catId + '_desc']) ? window.LOCALE_BUNDLE[lang]['cat_' + catId + '_desc'] : ((lang === 'en' && typeof SeoKeywords !== 'undefined' && SeoKeywords.categoryLanding) ? SeoKeywords.categoryLanding(catId).intro : t(meta.descKey || '', '')))}</p>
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

  function escAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function buildPdpGallery(p, productId, apps) {
    const items = [];
    const seen = new Set();
    const push = (src, alt) => {
      const raw = String(src || '').trim();
      if (!raw) return;
      const url = typeof assetUrl === 'function' ? assetUrl(raw) : raw;
      const key = url.split('?')[0];
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ src: url, alt: alt || p.name });
    };

    const mainSrc = (typeof getProductImage === 'function' ? getProductImage(productId) : '') || p.image;
    const mainAlt = typeof SeoKeywords !== 'undefined'
      ? SeoKeywords.productImageAlt(productId, p.name)
      : p.name;
    push(mainSrc, mainAlt);

    (p.gallery || []).forEach((src) => push(src, p.name));

    const slides = typeof getProductSceneSlides === 'function'
      ? getProductSceneSlides(productId, apps, p.image)
      : [];
    slides.slice(0, 5).forEach((s) => push(s.src, s.caption || p.name));

    if (!items.length) {
      items.push({
        src: '',
        alt: mainAlt,
        html: productImageHtml(productId, {
          alt: mainAlt,
          className: 'prod-pdp-stage-img',
          gradient: p.gradient,
          size: 280,
          name: p.name,
          eager: true,
        }),
      });
    }
    return items;
  }

  function relatedProductsHtml(catId, productId, lang) {
    const siblings = getProductsByCategory(catId)
      .filter((raw) => raw.id !== productId)
      .slice(0, 4)
      .map((raw) => ProductI18n.localizeProduct(raw, lang));
    if (!siblings.length) return '';
    return `
      <section class="prod-related-skus" aria-label="${escAttr(t('prod_related_title', 'Related products'))}">
        <h2 class="prod-section-title">${t('prod_related_title', 'Related products')}</h2>
        <div class="prod-related-grid">
          ${siblings.map((s) => `
            <a href="${link(catId, s.id)}" class="prod-related-card">
              <div class="prod-related-media">${productImageHtml(s.id, {
                alt: typeof SeoKeywords !== 'undefined' ? SeoKeywords.productImageAlt(s.id, s.name) : s.name,
                className: 'prod-related-photo',
                gradient: s.gradient,
                name: s.name,
              })}</div>
              <div class="prod-related-body">
                <strong>${s.name}</strong>
                <span>${s.tagline || ''}</span>
              </div>
            </a>`).join('')}
        </div>
      </section>`;
  }

  function bindPdpGallery(root) {
    const gallery = root.querySelector('.prod-pdp-gallery');
    if (!gallery) return;
    const stage = gallery.querySelector('.prod-pdp-stage-img');
    const thumbs = gallery.querySelectorAll('.prod-pdp-thumb');
    if (!stage || !thumbs.length) return;
    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-src');
        const alt = btn.getAttribute('data-alt') || '';
        if (!src) return;
        stage.setAttribute('src', src);
        if (alt) stage.setAttribute('alt', alt);
        thumbs.forEach((tBtn) => tBtn.classList.toggle('is-active', tBtn === btn));
      });
    });
  }

  function printerNoteText(noteKey) {
    const map = {
      note_open: t(
        'prod_compat_note_open',
        'Fits most FDM / FFF printers that take 1.75 mm filament (2.85 mm on request for selected grades). Open-frame and enclosed machines are fine when nozzle and bed temps match the TDS.',
      ),
      note_enclosed: t(
        'prod_compat_note_enclosed',
        '1.75 mm FDM compatible. Enclosed chamber (or a cover) is recommended for ABS / ASA to cut warping and layer split. Match nozzle and bed temps to the TDS.',
      ),
      note_tpu: t(
        'prod_compat_note_tpu',
        '1.75 mm flexible filament. Works on most FDM printers; direct-drive extruders are easier. Dry before printing and start slower than PLA/PETG.',
      ),
      note_eng: t(
        'prod_compat_note_eng',
        '1.75 mm engineering grades for FDM printers that can reach the TDS temperatures. Validate on your farm printers before OEM volume.',
      ),
      note_pc: t(
        'prod_compat_note_pc',
        '1.75 mm PC needs a high-temp hotend and an enclosed printer for best results. Follow the TDS for nozzle and bed settings.',
      ),
      note_cf: t(
        'prod_compat_note_cf',
        '1.75 mm carbon/glass-filled grades. Use a hardened nozzle (abrasive). Most FDM printers that accept 1.75 mm can run them when temps match the TDS.',
      ),
      note_cf_enclosed: t(
        'prod_compat_note_cf_enclosed',
        '1.75 mm carbon-filled ABS/ASA. Hardened nozzle recommended; enclosed chamber preferred. Match temps to the TDS.',
      ),
    };
    return map[noteKey] || map.note_open;
  }

  function printerCompatHtml(product, catId) {
    if (typeof ProductPrinterCompat === 'undefined') return '';
    const data = ProductPrinterCompat.get(product);
    const groups = data.groups || [];
    if (!groups.length) return '';
    const chipFn = ProductPrinterCompat.chipLabel || ((b, m) => (b === 'Others' ? m : `${b} ${m}`));
    const related = (data.relatedCats || []).map((c) => {
      const label = t(c.anchorKey, c.fallback);
      return `<a class="prod-compat-related-link" href="${link(c.id)}">${label}</a>`;
    }).join('<span class="prod-compat-related-sep">·</span>');
    return `
      <section class="prod-pdp-panel prod-compat-section" id="compatibilidad">
        <h2 class="prod-section-title">${t('prod_compat_title', 'Printer compatibility')}</h2>
        <p class="prod-compat-note">${printerNoteText(data.noteKey)}</p>
        <div class="prod-compat-groups">
          ${groups.map((g) => `
            <div class="prod-compat-group">
              <h3 class="prod-compat-brand">
                <a class="prod-compat-brand-link" href="${link(catId || product.category)}" title="${escAttr(t('prod_compat_brand_title', '{brand} printers → this filament series').replace('{brand}', g.brand))}">${escAttr(g.brand)}</a>
              </h3>
              <div class="prod-compat-chips">
                ${g.models.map((m) => {
                  const label = chipFn(g.brand, m);
                  return `<span class="prod-compat-chip" title="${escAttr(label)}">${escAttr(label)}</span>`;
                }).join('')}
              </div>
            </div>`).join('')}
        </div>
        ${related ? `
          <p class="prod-compat-related">
            <span class="prod-compat-related-label">${t('prod_compat_related', 'More filament for these printers')}:</span>
            ${related}
          </p>` : ''}
        <p class="prod-compat-footnote">${t(
          'prod_compat_footnote',
          'Examples only — not an exclusive certification list. Always check nozzle size, diameter (1.75 / 2.85 mm), and print temps against the TDS for your machine.',
        )}</p>
      </section>`;
  }

  function renderDetail(catId, productId) {
    const lang = I18n.getCurrentLang();
    const p = ProductI18n.localizeProduct(getProductById(productId), lang);
    if (!p || !p.id) { renderCategory(catId); return; }
    const specs = p.specs || {};
    const notes = typeof getProductPrecautions === 'function' ? getProductPrecautions(p, lang) : [];

    document.body.dataset.seoPage = 'products-detail';
    document.body.dataset.seoCat = catId;
    document.body.dataset.seoProduct = productId;
    if (typeof Seo !== 'undefined') Seo.updateProductDetail(p, catId, lang);

    const useGeoDisplay = lang === 'en';
    const geo = (useGeoDisplay && typeof GeoGemini !== 'undefined') ? GeoGemini.get(p) : null;
    const boxMeta = (key, v, l) => {
      const m = typeof GeoGemini !== 'undefined' ? GeoGemini.specBoxMeta(key, v) : { name: l, unitText: '', unitCode: '' };
      return { v, l, key, unit: m.unitText || '', unitCode: m.unitCode || '', propName: lang === 'en' ? (m.name || l) : l };
    };
    const specBoxes = [
      specs.hdt && specs.hdt !== '-' ? boxMeta('hdt', specs.hdt, t('spec_hdt', 'Heat Deflection')) : null,
      specs.impact && specs.impact !== '-' ? boxMeta('impact', specs.impact, t('spec_impact', 'Impact')) : null,
      specs.flex && specs.flex !== '-' ? boxMeta('flex', specs.flex, t('spec_flex', 'Flexural')) : null,
      specs.modulus ? boxMeta('modulus', specs.modulus, t('spec_modulus', 'Modulus')) : null,
      specs.density ? boxMeta('density', specs.density, t('spec_density', 'Density')) : null,
      specs.printTemp ? boxMeta('printTemp', specs.printTemp, t('spec_print_temp', 'Print Temp')) : null,
      specs.bedTemp ? boxMeta('bedTemp', specs.bedTemp, t('spec_bed_temp', 'Bed Temp')) : null,
      specs.printSpeed ? boxMeta('printSpeed', specs.printSpeed, t('spec_print_speed', 'Print Speed')) : null,
      specs.moisture ? boxMeta('moisture', specs.moisture, t('spec_moisture', 'Moisture')) : null,
      specs.colors ? boxMeta('colors', specs.colors, t('spec_color_count', 'Colors')) : null,
      boxMeta('diameter', p.diameter || '1.75 mm', t('spec_diameter', 'Diameter')),
      p.weight ? { v: p.weight, l: t('spec_weight', 'Weight'), key: 'weight', unit: '', unitCode: '', propName: t('spec_weight', 'Net Weight') } : null,
      boxMeta('tolerance', p.tolerance || t('prod_tolerance_v', '±0.03 mm'), t('prod_tolerance', 'Tolerance')),
      { v: '50 kg', l: t('prod_detail_moq', 'MOQ'), key: 'moq', unit: '', unitCode: '', propName: t('prod_detail_moq', 'MOQ') },
    ].filter(Boolean);

    const apps = p.applications || [];
    const slides = typeof getProductSceneSlides === 'function'
      ? getProductSceneSlides(productId, apps, p.image)
      : apps.map((caption) => ({ src: p.image, caption, tall: false }));

    const gallerySlides = slides.slice(0, 6);
    const appsGallery = gallerySlides.length
      ? `<section class="prod-apps-grid-section">
          <h2 class="prod-section-title prod-apps-grid-heading">${t('prod_apps_gallery_title', 'Application Scenarios')}</h2>
          <div class="prod-apps-grid">
            ${gallerySlides.map((s) => `
              <figure class="prod-apps-grid-item">
                <img class="prod-apps-grid-photo" src="${typeof assetUrl === 'function' ? assetUrl(s.src) : s.src}" alt="${escAttr(s.caption || p.name)}" loading="lazy" decoding="async" />
                ${s.caption ? `<figcaption>${s.caption}</figcaption>` : ''}
              </figure>`).join('')}
          </div>
        </section>`
      : '';

    const overviewBlock = p.overview
      ? `<section class="prod-rich-section">
          <h2 class="prod-section-title">${t('prod_overview_title', 'Overview')}</h2>
          <p class="prod-rich-text">${p.overview}</p>
        </section>`
      : '';

    const ecoBlock = (p.eco || []).length
      ? `<section class="prod-rich-section prod-eco-section">
          <h2 class="prod-section-title">${t('prod_eco_title', 'Eco & Environmental')}</h2>
          <ul class="prod-eco-list">${p.eco.map((item) => `<li>${item}</li>`).join('')}</ul>
        </section>`
      : '';

    const specRowsUi = (p.specRows || []).filter((row) => {
      const lab = String(row.label || '').trim();
      if (/^MOQ\s*\/\s*(Docs|文件)$/i.test(lab)) return false;
      if (/^(Docs|文件)$/i.test(lab)) return false;
      if (/^MOQ$/i.test(lab) && /FOB|TDS|COA|MSDS/i.test(String(row.value || ''))) return false;
      return true;
    });
    const specTableBlock = specRowsUi.length
      ? `<section class="prod-rich-section prod-table-card">
          <h2 class="prod-section-title">${t('prod_spec_table_title', 'Full Specifications')}</h2>
          <div class="prod-kv-grid">
            ${specRowsUi.map((row) => `<div class="prod-kv"><span class="prod-kv-k">${row.label}</span><span class="prod-kv-v">${row.value}</span></div>`).join('')}
          </div>
        </section>`
      : '';

    const colorSeriesBlock = (p.colorSeries || []).length
      ? `<section class="prod-rich-section">
          <h2 class="prod-section-title">${t('prod_color_series_title', 'Color Palette')}</h2>
          ${p.colorSeries.map((series) => `
            <div class="prod-color-series">
              <h3 class="prod-color-series-name">${series.name}</h3>
              <div class="prod-color-grid">${series.colors.map((c) => colorSampleItemHtml(c, p.name)).join('')}</div>
            </div>`).join('')}
        </section>`
      : '';

    const printTips = (p.printingTips || []).length ? p.printingTips : notes;
    const printTipsBlock = printTips.length
      ? `<section class="prod-rich-section prod-tips-section">
          <h2 class="prod-section-title prod-aside-title">${t('prod_print_tips_title', 'Printing Tips')}</h2>
          <ul class="prod-notes-list">${printTips.map((n) => `<li>${n}</li>`).join('')}</ul>
        </section>`
      : '';

    const mergedFaq = geo && typeof GeoGemini.mergeFaq === 'function'
      ? GeoGemini.mergeFaq(p.faq || [], geo.faq)
      : (p.faq || []);
    const faqBlock = mergedFaq.length
      ? `<section class="prod-rich-section prod-faq-section" id="faq">
          <h2 class="prod-section-title">${t('prod_faq_title', 'FAQ')}</h2>
          <div class="prod-faq">
            ${mergedFaq.map((item) => `<details class="prod-faq-item"><summary>${item.q}</summary><p>${item.a}</p></details>`).join('')}
          </div>
        </section>`
      : '';

    const au = (rel) => (typeof assetUrl === 'function' ? assetUrl(rel) : `/${rel}`);
    const lowPriceCards = [
      {
        img: 'assets/products/compare/vs-lowprice-stringing.svg',
        check: t('prod_lowprice_string', 'Stringing'),
        cheap: t('prod_lowprice_string_cheap', 'Hairs between travels are a common reason to reprint'),
        ours: t('prod_lowprice_string_ours', 'Stringing does not show up easily'),
      },
      {
        img: 'assets/products/compare/vs-lowprice-break.svg',
        check: t('prod_lowprice_break', 'Filament breaks'),
        cheap: t('prod_lowprice_break_cheap', 'A snap in the path or on the spool stops the job'),
        ours: t('prod_lowprice_break_ours', 'Breaks are uncommon'),
      },
      {
        img: 'assets/products/compare/vs-lowprice-layers.svg',
        check: t('prod_lowprice_layer', 'Layer lines'),
        cheap: t('prod_lowprice_layer_cheap', 'Walls often show rough, uneven bands'),
        ours: t('prod_lowprice_layer_ours', 'Layer lines look clean'),
      },
    ];
    const lowPriceBlock = `<section class="prod-rich-section prod-lowprice-section" id="vs-low-price">
          <h2 class="prod-section-title">${t('prod_lowprice_title', 'Compared with a low-price spool')}</h2>
          <div class="prod-lowprice-cards">
            ${lowPriceCards.map((c) => `
              <article class="prod-lowprice-card">
                <img class="prod-lowprice-img" src="${au(c.img)}" alt="${escAttr(c.check)} — ${escAttr(t('prod_lowprice_h_cheap', 'Low-price spool'))} vs ${escAttr(t('prod_lowprice_h_ours', 'This grade'))}" loading="lazy" decoding="async" width="960" height="540" />
                <h3 class="prod-lowprice-check">${c.check}</h3>
                <div class="prod-lowprice-cols">
                  <p><span>${t('prod_lowprice_h_cheap', 'Low-price spool')}</span>${c.cheap}</p>
                  <p><span>${t('prod_lowprice_h_ours', 'This grade')}</span>${c.ours}</p>
                </div>
              </article>`).join('')}
          </div>
        </section>`;

    const cmp = p.compareTable;
    const compareBlock = cmp && (cmp.headers || []).length
      ? `<section class="prod-rich-section prod-compare-section prod-table-card">
          <h2 class="prod-section-title">${cmp.title || t('prod_compare_title', 'Comparison')}</h2>
          <div class="prod-spec-table-wrap prod-spec-table-wrap--compact">
            <table class="prod-spec-table prod-compare-table">
              <thead><tr>${cmp.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${(cmp.rows || []).map((row) => `<tr>${row.map((c, i) => (i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </section>`
      : '';

    const oemBlock = (p.oemOptions || []).length
      ? `<section class="prod-rich-section prod-oem-section">
          <h2 class="prod-section-title prod-aside-title">${t('prod_oem_options_title', 'OEM Packaging Options')}</h2>
          <ul class="prod-oem-list">${p.oemOptions.map((item) => `<li>${item}</li>`).join('')}</ul>
          <div class="prod-detail-actions prod-oem-actions">
            <a href="${productWhatsAppUrl(p.name, location.origin + link(catId, productId))}" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">${t('prod_whatsapp_inquire', 'WhatsApp Quote')}</a>
            <a href="${InquiryShared.contactHref({ product: p.name })}" class="btn btn-ghost">${t('prod_inquire', 'Request Quote')}</a>
          </div>
        </section>`
      : '';

    const tipsOemDuo = (printTipsBlock || oemBlock)
      ? `<div class="prod-tips-oem-duo${!(printTipsBlock && oemBlock) ? ' prod-tips-oem-duo--solo' : ''}">${printTipsBlock}${oemBlock}</div>`
      : '';

    const pageUrl = location.origin + link(catId, productId);
    const priceLabel = typeof ProductOffer !== 'undefined'
      ? ProductOffer.priceLabel(t)
      : t('prod_price_from', 'From USD 4.50/kg · MOQ 50kg · FOB China (OEM quote)');
    const galleryItems = buildPdpGallery(p, productId, apps);
    const mainItem = galleryItems[0] || { src: '', alt: p.name };
    const thumbsHtml = galleryItems.length > 1
      ? `<div class="prod-pdp-thumbs" role="list">${galleryItems.map((item, i) => `
          <button type="button" class="prod-pdp-thumb${i === 0 ? ' is-active' : ''}" role="listitem"
            data-src="${escAttr(item.src)}" data-alt="${escAttr(item.alt)}"
            aria-label="${escAttr(t('prod_gallery_thumb', 'View image') + ' ' + (i + 1))}">
            <img src="${escAttr(item.src)}" alt="" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" />
          </button>`).join('')}</div>`
      : '';
    const stageHtml = mainItem.html
      || `<img class="prod-pdp-stage-img" src="${escAttr(mainItem.src)}" alt="${escAttr(mainItem.alt)}" loading="eager" decoding="async" itemprop="image" />`;

    const descText = p.detail || p.overview || p.desc || p.tagline || '';

    app.innerHTML = `
      ${breadcrumb([
        { href: link(), label: t('prod_hub_title', 'Products') },
        { href: link(catId), label: catName(catId) },
        { label: p.name },
      ])}

      <div class="prod-pdp">
        <div class="prod-pdp-gallery${galleryItems.length > 1 ? '' : ' prod-pdp-gallery--solo'}">
          ${thumbsHtml}
          <div class="prod-pdp-stage">${stageHtml}</div>
        </div>

        <div class="prod-pdp-buy">
          <p class="prod-pdp-meta">
            <span>${t('prod_detail_sku', 'SKU')}: <strong>${p.id}</strong></span>
            <span class="prod-pdp-meta-sep">|</span>
            <span>${t('prod_detail_brand', 'Brand')}: <strong>QSENCE</strong></span>
          </p>
          <h1 class="prod-pdp-title">${p.name}</h1>
          <p class="prod-detail-tagline">${p.tagline || ''}</p>
          <p class="prod-detail-price">${priceLabel}</p>

          <div class="prod-pdp-stock" role="status">
            <span class="prod-pdp-stock-dot" aria-hidden="true"></span>
            <span>${t('prod_stock_wholesale', 'Wholesale supply available')}</span>
            <span class="prod-pdp-stock-bits">
              <span>${t('prod_stock_samples', 'Samples: 1–2 spools')}</span>
              <span>${t('prod_stock_fob', 'FOB Foshan')}</span>
            </span>
          </div>

          <div class="prod-pdp-quick">
            ${specBoxes.slice(0, 6).map((s) => `<div class="prod-spec-box" itemprop="additionalProperty" itemscope itemtype="https://schema.org/PropertyValue" data-prop="${s.key || ''}" data-unit="${s.unit || ''}">
              <meta itemprop="name" content="${escAttr(s.propName || s.l)}" />
              ${s.unit ? `<meta itemprop="unitText" content="${escAttr(s.unit)}" />` : ''}
              ${s.unitCode ? `<meta itemprop="unitCode" content="${escAttr(s.unitCode)}" />` : ''}
              <strong itemprop="value">${s.v}</strong><span>${s.l}${lang === 'en' && s.unit ? ` (${s.unit})` : ''}</span>
            </div>`).join('')}
          </div>

          <div class="prod-detail-actions prod-pdp-actions">
            <a href="${productWhatsAppUrl(p.name, pageUrl)}" class="btn btn-whatsapp prod-pdp-cta" target="_blank" rel="noopener noreferrer">${t('prod_whatsapp_inquire', 'WhatsApp Quote')}</a>
            <a href="${InquiryShared.contactHref({ product: p.name })}" class="btn btn-ghost prod-pdp-cta">${t('prod_inquire', 'Request Quote')}</a>
          </div>
          <div class="prod-pdp-secondary-actions">
            <a href="/assets/docs/tds/${productId}-tds-en.pdf" class="btn btn-ghost" target="_blank" rel="noopener" download>${t('prod_download_tds', 'Download TDS (EN)')}</a>
            <a href="${link(catId)}" class="btn btn-ghost">${t('prod_back_cat', 'Back to Series')}</a>
          </div>

          <ul class="prod-pdp-trust">
            <li><strong>${t('prod_trust_factory', 'Source factory')}</strong><span>${t('prod_trust_factory_d', 'Gaoming, Foshan · next to Guangzhou')}</span></li>
            <li><strong>${t('prod_trust_oem', 'OEM / private label')}</strong><span>${t('prod_trust_oem_d', 'Custom colors, labels & packaging')}</span></li>
            <li><strong>${t('prod_trust_docs', 'Lot documents')}</strong><span>${t('spec_docs_v', 'TDS / COA / MSDS')}</span></li>
          </ul>

          ${(p.features || []).length ? `
            <p class="prod-section-title">${t('prod_features_title', 'Features')}</p>
            <div class="prod-features">${p.features.map((f) => `<span class="feature-tag">${f}</span>`).join('')}</div>` : ''}

          ${(p.colorSamples || []).length && !(p.colorSeries || []).length ? `
            <p class="prod-section-title">${t('prod_colors_title', 'Color Options')}</p>
            <div class="prod-color-grid">${p.colorSamples.map((c) => colorSampleItemHtml(c, p.name)).join('')}</div>` : ''}
        </div>
      </div>

      <section class="prod-pdp-panel" id="descripcion">
        <h2 class="prod-section-title">${t('prod_desc_title', 'Description')}</h2>
        <p class="prod-rich-text">${descText}</p>
        ${apps.length ? `
          <p class="prod-section-title" style="margin-top:1.5rem">${t('prod_apps_title', 'Applications')}</p>
          <div class="prod-apps">${apps.map((a) => `<span class="prod-app-chip">${a}</span>`).join('')}</div>` : ''}
      </section>

      <section class="prod-pdp-panel" id="detalles">
        <h2 class="prod-section-title">${t('prod_details_title', 'Details')}</h2>
        <div class="prod-detail-specs prod-pdp-spec-grid">
          ${specBoxes.map((s) => `<div class="prod-spec-box" data-prop="${s.key || ''}">
            <strong>${s.v}</strong><span>${s.l}${lang === 'en' && s.unit ? ` (${s.unit})` : ''}</span>
          </div>`).join('')}
        </div>
      </section>

      ${printerCompatHtml(p, catId)}
      ${lowPriceBlock}
      ${overviewBlock}
      ${ecoBlock}
      ${(specTableBlock || compareBlock) ? `<div class="prod-tables-duo${!(specTableBlock && compareBlock) ? ' prod-tables-duo--solo' : ''}">${specTableBlock}${compareBlock}</div>` : ''}
      ${colorSeriesBlock}
      ${tipsOemDuo}
      ${faqBlock}
      ${typeof InquiryShared !== 'undefined' ? InquiryShared.renderMiniForm({
        formId: 'prod-inquiry-form',
        product: p.name,
        pageUrl,
        prefix: '/',
      }) : ''}
      ${appsGallery}
      ${relatedProductsHtml(catId, productId, lang)}
      ${relatedBlogsHtml(productId, lang)}`;

    if (typeof InquiryShared !== 'undefined') InquiryShared.bindAll(app);
    bindPdpGallery(app);
  }

  let lastRenderKey = '';

  /** Static HTML language for this URL (EN pages vs /ru/…). */
  function staticPageLang() {
    return isRuPath() ? 'ru' : 'en';
  }

  /**
   * Keep prerender only on CATEGORY list pages (series grid) when lang matches —
   * avoids image/text flash on /products/pla etc.
   * DETAIL pages must always run full renderDetail (gallery / low-price / compat / OEM);
   * static HTML is a thin SEO shell, not the intended PDP.
   */
  function canKeepPrerender(route, lang) {
    if (lang !== staticPageLang()) return false;
    if (route.view === 'category') {
      return !!app.querySelector('.series-grid .series-card, .series-grid a.series-card');
    }
    return false;
  }

  function softEnhance(route, lang) {
    if (route.view === 'category' && route.cat) {
      document.body.dataset.seoPage = 'products-cat';
      document.body.dataset.seoCat = route.cat;
      delete document.body.dataset.seoProduct;
      if (typeof Seo !== 'undefined') Seo.updateProductsCategory(route.cat, lang);
    }
  }

  function render() {
    if (typeof PRODUCT_CATEGORIES === 'undefined' || typeof PRODUCTS === 'undefined') return;
    const route = parseRoute();
    const lang = (typeof I18n !== 'undefined' && I18n.getCurrentLang)
      ? I18n.getCurrentLang()
      : 'en';
    const key = `${route.view}|${route.cat || ''}|${route.id || ''}|${lang}`;
    if (key === lastRenderKey) return;
    lastRenderKey = key;

    if (canKeepPrerender(route, lang)) {
      softEnhance(route, lang);
      return;
    }

    if (route.view === 'category') renderCategory(route.cat);
    else if (route.view === 'detail') renderDetail(route.cat, route.id);
  }

  // Only paint after I18n.start() → langchange (never before init, or keys leak into DOM)
  document.addEventListener('langchange', render);
})();
