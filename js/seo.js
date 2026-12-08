/**
 * SEO / GEO / hreflang · Google + Yandex friendly
 */
const Seo = (function () {
  const ORG = {
    name: 'QSENCE',
    brand: 'QSENCE',
    subBrand: '乾硕',
    legalName: 'Foshan Qianshuo Technology Co., Ltd.',
    legalNameCn: '佛山市乾硕科技有限公司',
    taxID: '91440604MAE917R82F',
    email: 'evans@qs3dprinterfilament.com',
    logoPath: 'assets/logo-qs-icon.svg',
    sameAs: [
      'https://www.youtube.com/channel/UCiV5rI9BeeAkna5ixesog5A',
      'https://www.made-in-china.com/showroom/qs3dprinterfilament',
      'https://qs3dprinterfilament.com/directories',
      'https://qs3dprinterfilament.com/catalog',
      'https://wa.me/85253070568',
      'https://wa.me/8613392296489',
    ],
    geo: {
      region: 'CN-GD',
      placename: 'Gaoming, Foshan, Guangdong, China',
      latitude: 22.9288,
      longitude: 112.8188,
    },
  };

  function origin() {
    if (typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null') {
      return window.location.origin.replace(/\/$/, '');
    }
    return 'https://qs3dprinterfilament.com';
  }

  function hreflangCode(code) {
    if (code === 'zh-TW') return 'zh-Hant';
    if (code === 'pt-BR') return 'pt-BR';
    return code.split('-')[0];
  }

  /** Hub pages → extensionless paths (Vercel cleanUrls); prerendered pages keep clean paths */
  function toCleanPath(file) {
    const base = (file || 'index.html').replace(/^\//, '');
    const hub = {
      'index.html': '',
      'products.html': 'products',
      'blog.html': 'blog',
      'directories.html': 'directories',
      'catalog.html': 'catalog',
    };
    if (base in hub) return hub[base];
    return base.replace(/\.html$/, '');
  }

  function buildUrl(path, lang, hash) {
    // Prefer real paths: blog/{id}, products/{cat}/{id}
    // Legacy hash kept only for hub pagination
    let clean = toCleanPath(path || 'index.html');
    if (hash && hash !== '/' && hash !== '#/') {
      const h = hash.replace(/^#\/?/, '');
      if (clean === 'blog.html' && h && !h.startsWith('page/')) {
        clean = `blog/${h}`;
        hash = '';
      } else if (clean === 'products.html' && h) {
        const parts = h.split('/').filter(Boolean);
        if (parts.length === 1) clean = `products/${parts[0]}`;
        else if (parts.length >= 2) clean = `products/${parts[0]}/${parts[1]}`;
        hash = '';
      }
    }
    const url = new URL(clean, origin() + '/');
    if (hash && hash !== '/' && hash !== '#/') {
      url.hash = hash.startsWith('#') ? hash : `#${hash}`;
    }
    if (lang === 'ru') {
      let leaf = (url.pathname || '/').replace(/\/$/, '') || '/';
      while (leaf === '/ru' || leaf.startsWith('/ru/')) {
        leaf = leaf.replace(/^\/ru(?=\/|$)/, '') || '/';
      }
      url.pathname = leaf && leaf !== '/' ? `/ru${leaf.startsWith('/') ? leaf : `/${leaf}`}` : '/ru';
      url.searchParams.delete('lang');
    } else if (lang && lang !== DEFAULT_LANG) {
      url.searchParams.set('lang', lang);
    } else {
      url.searchParams.delete('lang');
    }
    return url.pathname + url.search + url.hash;
  }

  /** Query locales with their own copy. Other ?lang= stay noindex. */
  const INDEXABLE_QUERY_LANGS = { zh: true, 'zh-TW': true, ru: true, es: true, it: true, 'pt-BR': true, ar: true };

  function pathLang() {
    if (typeof window === 'undefined') return '';
    const p = String(window.location.pathname || '');
    return (p === '/ru' || p.startsWith('/ru/')) ? 'ru' : '';
  }

  function queryLang() {
    if (typeof window === 'undefined') return '';
    const m = String(window.location.search || '').match(/[?&]lang=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function isIndexableQueryLang(lang) {
    return !lang || lang === DEFAULT_LANG || INDEXABLE_QUERY_LANGS[lang];
  }

  function canonicalUrl(path, hash) {
    const qLang = pathLang() || queryLang();
    const useLang = INDEXABLE_QUERY_LANGS[qLang] ? qLang : DEFAULT_LANG;
    return origin() + buildUrl(path, useLang, hash);
  }

  function upsertMeta(attr, key, content) {
    if (!content) return;
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  }

  function upsertLink(rel, href, extra) {
    const attrs = { rel, href, ...(extra || {}) };
    const selector = `link[rel="${rel}"][hreflang="${attrs.hreflang || ''}"]` +
      (attrs.hreflang ? '' : `:not([hreflang])`);
    let el = document.querySelector(
      attrs.hreflang
        ? `link[rel="${rel}"][hreflang="${attrs.hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`
    );
    if (!el) {
      el = document.createElement('link');
      document.head.appendChild(el);
    }
    Object.entries(attrs).forEach(([k, v]) => { if (v) el.setAttribute(k, v); });
  }

  function removeHreflang() {
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());
  }

  function injectHreflang(path, hash) {
    removeHreflang();
    const enHref = origin() + buildUrl(path, DEFAULT_LANG, hash);
    upsertLink('alternate', enHref, { hreflang: 'en' });
    upsertLink('alternate', origin() + buildUrl(path, 'zh', hash), { hreflang: 'zh' });
    upsertLink('alternate', origin() + buildUrl(path, 'zh-TW', hash), { hreflang: 'zh-Hant' });
    upsertLink('alternate', origin() + buildUrl(path, 'ru', hash), { hreflang: 'ru' });
    upsertLink('alternate', origin() + buildUrl(path, 'es', hash), { hreflang: 'es' });
    upsertLink('alternate', origin() + buildUrl(path, 'es', hash), { hreflang: 'es-MX' });
    upsertLink('alternate', origin() + buildUrl(path, 'it', hash), { hreflang: 'it' });
    upsertLink('alternate', origin() + buildUrl(path, 'pt-BR', hash), { hreflang: 'pt-BR' });
    upsertLink('alternate', origin() + buildUrl(path, 'ar', hash), { hreflang: 'ar' });
    upsertLink('alternate', enHref, { hreflang: 'x-default' });
  }

  function setJsonLd(graph) {
    let el = document.getElementById('seo-jsonld');
    if (!el) {
      el = document.createElement('script');
      el.id = 'seo-jsonld';
      el.type = 'application/ld+json';
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  function baseGraph(lang) {
    const t = (k) => (typeof I18n !== 'undefined' ? I18n.t(k) : k);
    const siteUrl = origin();
    return [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: ORG.name,
        legalName: ORG.legalName,
        alternateName: ['Qianshuo', ORG.subBrand, ORG.legalNameCn, 'Qianshuo 3D Printer Filament'],
        taxID: ORG.taxID,
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/${ORG.logoPath}`,
          name: typeof SeoKeywords !== 'undefined' ? SeoKeywords.logoAlt() : 'Qianshuo 3D printer filament manufacturer logo',
          caption: typeof SeoKeywords !== 'undefined' ? SeoKeywords.logoAlt() : 'Qianshuo logo',
        },
        email: ORG.email,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            email: 'evans@qs3dprinterfilament.com',
            telephone: '+852-5307-0568',
            contactType: 'sales',
            availableLanguage: ['English', 'Chinese', 'Spanish', 'Portuguese', 'Arabic'],
          },
        ],
        sameAs: ORG.sameAs,
        description: t('meta_desc'),
        areaServed: 'Worldwide',
        knowsAbout: typeof SeoKeywords !== 'undefined'
          ? SeoKeywords.knowsAbout(lang)
          : ['3D printer filament', 'PLA PETG ABS TPU wholesale', 'OEM filament manufacturing'],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: t('meta_title'),
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: LANGUAGES.map((l) => hreflangCode(l.code)),
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#localbusiness`,
        name: ORG.name,
        url: siteUrl,
        email: ORG.email,
        image: `${siteUrl}/${ORG.logoPath}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Building 33, No. 88 Haitian Road, Hecheng Subdistrict, Gaoming District',
          addressLocality: 'Foshan',
          addressRegion: 'Guangdong',
          addressCountry: 'CN',
          postalCode: '528500',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: ORG.geo.latitude,
          longitude: ORG.geo.longitude,
        },
      },
    ];
  }

  function pageKeywords(type, lang, extra) {
    if (typeof SeoKeywords === 'undefined') {
      return (typeof I18n !== 'undefined' ? I18n.t('meta_keywords') : '');
    }
    let kw = '';
    if (type === 'home') kw = SeoKeywords.forPage('home', lang);
    else if (type === 'products') kw = SeoKeywords.forPage('products', lang);
    else if (type === 'blog') kw = SeoKeywords.forPage('blog', lang);
    else if (type === 'category' && extra) kw = SeoKeywords.forCategory(extra, lang);
    else if (type === 'product' && extra) kw = SeoKeywords.forProduct(extra.id, extra.name, extra.catId, lang);
    else if (type === 'blogArticle' && extra) kw = SeoKeywords.forBlogArticle(extra.title, extra.productId, lang);
    else kw = SeoKeywords.forPage('home', lang);

    const fromBundle = typeof I18n !== 'undefined' ? I18n.t('meta_keywords') : '';
    if (fromBundle && fromBundle !== 'meta_keywords') {
      kw = `${fromBundle}, ${kw}`;
    }
    return typeof SeoKeywords.withBrand === 'function' ? SeoKeywords.withBrand(kw, 480) : kw;
  }

  function faqGraph(lang) {
    const items = [
      { q: 'faq_q1', a: 'faq_a1' },
      { q: 'faq_q2', a: 'faq_a2' },
      { q: 'faq_q3', a: 'faq_a3' },
      { q: 'faq_q4', a: 'faq_a4' },
    ];
    const mainEntity = items
      .map(({ q, a }) => {
        const name = I18n.t(q);
        const text = I18n.t(a);
        if (!name || name === q || !text || text === a) return null;
        return {
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        };
      })
      .filter(Boolean);
    return {
      '@type': 'FAQPage',
      '@id': `${origin()}/#faq`,
      inLanguage: hreflangCode(lang),
      mainEntity,
    };
  }

  function applyMeta({ title, description, keywords, path, hash, lang, type, image, noindex }) {
    const ruLocked = pathLang() === 'ru';
    const existingDesc = document.querySelector('meta[name="description"]');
    const t = (ruLocked && document.title)
      ? document.title
      : (title || (typeof I18n !== 'undefined' ? I18n.t('meta_title') : ORG.brand));
    const d = (ruLocked && existingDesc && existingDesc.content)
      ? existingDesc.content
      : (description || (typeof I18n !== 'undefined' ? I18n.t('meta_desc') : ''));
    const k = keywords || (typeof I18n !== 'undefined' ? I18n.t('meta_keywords') : '');
    const canonical = canonicalUrl(path || 'index.html', hash);
    const ogImage = image || `${origin()}/${ORG.logoPath}`;
    const ogLocale = lang === 'zh-TW' ? 'zh_TW' : (lang || DEFAULT_LANG).replace('-', '_');
    const qLang = pathLang() || queryLang();
    const robots = (noindex || (qLang && !isIndexableQueryLang(qLang)))
      ? 'noindex,follow'
      : 'index,follow,max-image-preview:large';

    document.title = t;
    upsertMeta('name', 'description', d);
    upsertMeta('name', 'keywords', k);
    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'geo.region', ORG.geo.region);
    upsertMeta('name', 'geo.placename', ORG.geo.placename);
    upsertMeta('name', 'geo.position', `${ORG.geo.latitude};${ORG.geo.longitude}`);
    upsertMeta('name', 'ICBM', `${ORG.geo.latitude}, ${ORG.geo.longitude}`);
    upsertMeta('name', 'author', ORG.name);
    upsertMeta('name', 'publisher', ORG.brand);
    upsertMeta('name', 'copyright', `© ${new Date().getFullYear()} ${ORG.name}`);
    upsertMeta('name', 'language', lang || DEFAULT_LANG);
    upsertMeta('name', 'revisit-after', '1 days');
    upsertMeta('name', 'rating', 'general');
    upsertMeta('name', 'target', 'all');
    upsertMeta('name', 'audience', 'business, manufacturing, 3D printing');
    upsertMeta('name', 'classification', 'Business, Industrial, 3D Printing Filament');
    upsertMeta('name', 'subject', k.slice(0, 200));

    upsertMeta('name', 'content-language', hreflangCode(lang || DEFAULT_LANG));

    upsertLink('canonical', canonical);
    injectHreflang(path || 'index.html', hash);

    document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((n) => n.remove());
    LANGUAGES.filter((l) => l.code !== lang).forEach((l) => {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:locale:alternate');
      el.content = l.code === 'zh-TW' ? 'zh_TW' : l.code.replace('-', '_');
      document.head.appendChild(el);
    });

    upsertMeta('property', 'og:type', type || 'website');
    upsertMeta('property', 'og:site_name', ORG.brand);
    upsertMeta('property', 'og:title', t);
    upsertMeta('property', 'og:description', d);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:locale', ogLocale);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', t);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', t);
    upsertMeta('name', 'twitter:description', d);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:image:alt', t);
  }

  function updateHome(lang) {
    const logoUrl = `${origin()}/${ORG.logoPath}`;
    const logoAlt = typeof SeoKeywords !== 'undefined' ? SeoKeywords.logoAlt() : 'Qianshuo 3D printer filament manufacturer';
    applyMeta({
      title: I18n.t('meta_title'),
      description: I18n.t('meta_desc'),
      keywords: pageKeywords('home', lang),
      path: 'index.html',
      lang,
      image: logoUrl,
    });
    setJsonLd([
      ...baseGraph(lang),
      faqGraph(lang),
      {
        '@type': 'WebPage',
        '@id': `${origin()}/#webpage`,
        url: origin() + buildUrl('index.html', lang),
        name: I18n.t('meta_title'),
        description: I18n.t('meta_desc'),
        isPartOf: { '@id': `${origin()}/#website` },
        about: { '@type': 'Thing', name: I18n.t('meta_title') },
        primaryImageOfPage: { '@type': 'ImageObject', url: logoUrl, name: logoAlt, description: logoAlt },
        inLanguage: hreflangCode(lang),
      },
      typeof SeoKeywords !== 'undefined'
        ? SeoKeywords.imageObjectMeta({
          url: logoUrl,
          name: logoAlt,
          alt: logoAlt,
          keywords: pageKeywords('home', lang),
        })
        : null,
    ].filter(Boolean));
  }

  function updateProductsHub(lang) {
    applyMeta({
      title: `${I18n.t('meta_products_title')} | ${ORG.brand}`,
      description: I18n.t('meta_products_desc'),
      keywords: pageKeywords('products', lang),
      path: 'products.html',
      hash: '/',
      lang,
    });
    setJsonLd([
      ...baseGraph(lang),
      {
        '@type': 'CollectionPage',
        name: I18n.t('prod_hub_title'),
        description: I18n.t('prod_hub_desc'),
        url: origin() + buildUrl('products.html', lang, '/'),
      },
    ]);
  }

  function localeField(lang, key) {
    const bundle = (typeof window !== 'undefined' && window.LOCALE_BUNDLE) ? window.LOCALE_BUNDLE[lang] : null;
    return bundle && bundle[key] ? bundle[key] : '';
  }

  function updateProductsCategory(catId, lang) {
    const land = typeof SeoKeywords !== 'undefined' && SeoKeywords.categoryLanding
      ? SeoKeywords.categoryLanding(catId)
      : { title: `${I18n.getCategoryName(catId)} | ${ORG.brand}`, intro: I18n.t('meta_products_desc') };
    const localTitle = lang && lang !== 'en' ? localeField(lang, `cat_${catId}_title`) : '';
    const localIntro = lang && lang !== 'en' ? localeField(lang, `cat_${catId}_desc`) : '';
    const title = localTitle || land.title;
    const intro = localIntro || land.intro;
    applyMeta({
      title: title,
      description: (intro || '').slice(0, 160),
      keywords: pageKeywords('category', lang, catId),
      path: 'products.html',
      hash: `/${catId}`,
      lang,
    });
    setJsonLd([
      ...baseGraph(lang),
      {
        '@type': 'CollectionPage',
        name: (lang && lang !== 'en' && localeField(lang, `cat_${catId}_h1`)) || land.h1 || title,
        description: intro,
        url: origin() + buildUrl('products.html', lang, `/${catId}`),
      },
    ]);
  }

  function updateProductDetail(product, catId, lang) {
    const meta = typeof ProductI18n !== 'undefined'
      ? ProductI18n.getProductMeta(product.id, lang)
      : { title: product.name, description: product.desc || product.tagline };
    const img = product.image ? origin() + '/' + product.image.replace(/^\//, '') : undefined;
    const imgAlt = typeof SeoKeywords !== 'undefined'
      ? SeoKeywords.productImageAlt(product.id, meta.title || product.name)
      : `${product.name} 3D printer filament`;
    const imgCaption = typeof SeoKeywords !== 'undefined' && SeoKeywords.productImageCaption
      ? SeoKeywords.productImageCaption(product.id, meta.title || product.name)
      : imgAlt;
    const geo = (lang === 'en' && typeof GeoGemini !== 'undefined') ? GeoGemini.get(product) : null;
    const desc = `${(geo && geo.scenario) || meta.description} ${I18n.t('seo_product_suffix')}`;
    const pageTitle = typeof SeoKeywords !== 'undefined' && SeoKeywords.productPageTitle
      ? `${SeoKeywords.productPageTitle(product.id, meta.title, lang)} | ${ORG.brand}`
      : `${meta.title} | ${ORG.brand}`;
    applyMeta({
      title: pageTitle,
      description: desc.trim().slice(0, 160),
      keywords: pageKeywords('product', lang, { id: product.id, name: meta.title, catId }),
      path: 'products.html',
      hash: `/${catId}/${product.id}`,
      lang,
      type: 'product',
      image: img,
    });

    const imageNode = img && typeof SeoKeywords !== 'undefined'
      ? SeoKeywords.imageObjectMeta({
        url: img,
        name: imgAlt,
        alt: imgAlt,
        caption: imgCaption,
        keywords: pageKeywords('product', lang, { id: product.id, name: meta.title, catId }),
      })
      : (img ? { '@type': 'ImageObject', url: img, name: imgAlt, description: imgAlt } : undefined);

    const pageUrl = origin() + buildUrl('products.html', lang, `/${catId}/${product.id}`);
    const mergedFaq = (lang === 'en' && geo && typeof GeoGemini.mergeFaq === 'function')
      ? GeoGemini.mergeFaq(product.faq || [], geo.faq)
      : (product.faq || []);
    const productNode = {
      '@type': 'Product',
      '@id': `${pageUrl}#product`,
      name: product.name,
      description: (geo && geo.scenario) || product.detail || product.desc,
      brand: { '@type': 'Brand', name: ORG.subBrand },
      manufacturer: { '@id': `${origin()}/#organization` },
      category: I18n.getCategoryName(catId),
      image: imageNode || img,
      sku: product.id,
      additionalProperty: geo ? geo.additionalProperty : undefined,
      offers: (typeof ProductOffer !== 'undefined'
        ? ProductOffer.buildOffer({
          url: pageUrl,
          seller: { '@id': `${origin()}/#organization` },
        })
        : {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          price: '4.50',
          priceCurrency: 'USD',
          url: pageUrl,
          seller: { '@id': `${origin()}/#organization` },
        }),
    };
    if (!productNode.additionalProperty) delete productNode.additionalProperty;
    const graph = [
      ...baseGraph(lang),
      productNode,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: I18n.t('prod_hub_title'), item: origin() + buildUrl('products.html', lang, '/') },
          { '@type': 'ListItem', position: 2, name: I18n.getCategoryName(catId), item: origin() + buildUrl('products.html', lang, `/${catId}`) },
          { '@type': 'ListItem', position: 3, name: product.name },
        ],
      },
    ];
    if (imageNode) graph.push(imageNode);
    const faqNode = typeof GeoGemini !== 'undefined' && GeoGemini.faqPageNode
      ? GeoGemini.faqPageNode(mergedFaq, pageUrl, lang)
      : null;
    if (faqNode) graph.push(faqNode);
    setJsonLd(graph);
  }

  function updateBlogHub(lang) {
    applyMeta({
      title: `${I18n.t('meta_blog_title')} | ${ORG.brand}`,
      description: I18n.t('meta_blog_desc'),
      keywords: pageKeywords('blog', lang),
      path: 'blog.html',
      hash: '/',
      lang,
    });
    setJsonLd([
      ...baseGraph(lang),
      {
        '@type': 'Blog',
        name: I18n.t('sec_blog_title'),
        description: I18n.t('sec_blog_desc'),
        url: origin() + buildUrl('blog.html', lang, '/'),
        publisher: { '@id': `${origin()}/#organization` },
      },
    ]);
  }

  function updateBlogArticle(post, lang) {
    const loc = typeof getBlogLocale === 'function' ? getBlogLocale(post, lang) : null;
    if (!loc) return;
    const img = post.image ? origin() + '/' + post.image.replace(/^\//, '') : undefined;
    const imgAlt = (post.imageAlt && (post.imageAlt[lang] || post.imageAlt.en || post.imageAlt.zh))
      || (typeof SeoKeywords !== 'undefined'
        ? SeoKeywords.blogImageAlt(loc.title, post.productId)
        : loc.title);
    applyMeta({
      title: `${loc.title} | ${I18n.t('sec_blog_title')} | ${ORG.brand}`,
      description: loc.excerpt,
      keywords: pageKeywords('blogArticle', lang, { title: loc.title, productId: post.productId }),
      path: 'blog.html',
      hash: `/${post.id}`,
      lang,
      type: 'article',
      image: img,
    });
    const imageNode = img && typeof SeoKeywords !== 'undefined'
      ? SeoKeywords.imageObjectMeta({
        url: img,
        name: imgAlt,
        alt: imgAlt,
        caption: imgAlt,
        keywords: pageKeywords('blogArticle', lang, { title: loc.title, productId: post.productId }),
      })
      : (img ? { '@type': 'ImageObject', url: img, name: imgAlt, description: imgAlt } : undefined);
    const posting = {
      '@type': 'BlogPosting',
      headline: loc.title,
      description: loc.excerpt,
      datePublished: post.date,
      image: imageNode || img,
      url: origin() + buildUrl('blog.html', lang, `/${post.id}`),
      author: { '@type': 'Organization', name: ORG.name },
      publisher: { '@id': `${origin()}/#organization` },
    };
    if (post.geo) {
      posting.contentLocation = { '@type': 'Place', name: post.geo };
      if (imageNode) imageNode.contentLocation = { '@type': 'Place', name: post.geo };
    }
    if (post.focusKeyword) {
      posting.keywords = post.focusKeyword[lang] || post.focusKeyword.en || post.focusKeyword.zh;
    }
    setJsonLd([
      ...baseGraph(lang),
      posting,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: I18n.t('sec_blog_title'), item: origin() + buildUrl('blog.html', lang, '/') },
          { '@type': 'ListItem', position: 2, name: loc.title },
        ],
      },
      imageNode,
    ].filter(Boolean));
  }

  function applyLogoSeo() {
    const alt = typeof SeoKeywords !== 'undefined' ? SeoKeywords.logoAlt() : 'Qianshuo 3D printer filament manufacturer logo';
    document.querySelectorAll('img.logo-icon').forEach((img) => {
      img.setAttribute('alt', alt);
      img.setAttribute('title', alt);
      img.removeAttribute('aria-hidden');
    });
  }

  function onLangChange(lang) {
    applyLogoSeo();
    const page = document.body.dataset.seoPage || 'home';
    if (page === 'home') updateHome(lang);
    else if (page === 'products-hub') updateProductsHub(lang);
    else if (page === 'products-cat' && document.body.dataset.seoCat) {
      updateProductsCategory(document.body.dataset.seoCat, lang);
    } else if (page === 'products-detail' && document.body.dataset.seoProduct) {
      const p = typeof getProductById === 'function' ? getProductById(document.body.dataset.seoProduct) : null;
      if (p) updateProductDetail(p, document.body.dataset.seoCat, lang);
    } else if (page === 'blog-hub') updateBlogHub(lang);
    else if (page === 'blog-article' && document.body.dataset.seoArticle) {
      const post = typeof getBlogPostById === 'function' ? getBlogPostById(document.body.dataset.seoArticle) : null;
      if (post) updateBlogArticle(post, lang);
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', applyLogoSeo);
    } else {
      applyLogoSeo();
    }
  }

  return {
    updateHome,
    updateProductsHub,
    updateProductsCategory,
    updateProductDetail,
    updateBlogHub,
    updateBlogArticle,
    onLangChange,
    applyMeta,
    applyLogoSeo,
  };
})();
