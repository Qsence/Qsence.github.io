/**
 * FDM printer compatibility for product detail pages.
 * 1.75 mm (2.85 mm on request) — most open-market FDM printers.
 * Not an exclusive certification list; examples of common / current models.
 */
const ProductPrinterCompat = (function () {
  'use strict';

  const GROUPS = [
    {
      brand: 'Bambu Lab',
      models: [
        'X1 Carbon', 'X1E', 'P1S', 'P1P', 'P2S',
        'A1', 'A1 mini', 'H2D', 'H2S', 'H2C',
      ],
    },
    {
      brand: 'Creality',
      models: [
        'K2 Plus', 'K2 Pro', 'K1', 'K1 Max', 'K1C', 'K1 SE',
        'Ender-3 V3', 'Ender-3 V3 KE', 'Ender-3 V3 SE', 'Ender-3 V3 Plus',
        'Ender-3 V4', 'Ender-5 Max', 'Ender-5 S1', 'Hi', 'Sermoon D3',
        'CR-10 Smart Pro', 'Sparkx I7',
      ],
    },
    {
      brand: 'Snapmaker',
      models: [
        'Artisan', 'U1', 'J1s', 'J1', '2.0 A350', '2.0 A250',
        'Snapmaker 2.0 Dual Extruder',
      ],
    },
    {
      brand: 'Anycubic',
      models: [
        'Kobra S1', 'Kobra 3', 'Kobra 3 Max', 'Kobra 2 Pro', 'Kobra 2 Max',
        'Vyper', 'i3 Mega S',
      ],
    },
    {
      brand: 'Elegoo',
      models: [
        'Centauri Carbon', 'Neptune 4', 'Neptune 4 Pro', 'Neptune 4 Plus',
        'Neptune 4 Max', 'Neptune 3 Pro', 'Neptune 3 Plus', 'Neptune 3 Max',
      ],
    },
    {
      brand: 'Flashforge',
      models: [
        'Adventurer 5M', 'Adventurer 5M Pro', 'AD5X', 'Guider 3 Ultra',
        'Creator 3 Pro',
      ],
    },
    {
      brand: 'Prusa',
      models: ['CORE One', 'XL', 'MK4S', 'MK4', 'MINI+', 'MK3.9', 'MK3S+'],
    },
    {
      brand: 'Raise3D',
      models: ['Pro3', 'Pro3 Plus', 'E2CF', 'E2', 'RMF500'],
    },
    {
      brand: 'Ultimaker / UltiMaker',
      models: ['S7', 'S5', 'S3', 'Factor 4'],
    },
    {
      brand: 'Others',
      models: [
        'Voron (Trident / 2.4)', 'RatRig V-Core', 'Qidi Q1 Pro', 'Qidi X-Plus 3',
        'Artillery Sidewinder X3 / X4', 'Sovol SV06 / SV07',
      ],
    },
  ];

  /** Category / SKU notes — keep factual; no invented certifications */
  const NOTE_BY_CAT = {
    pla: 'note_open',
    petg: 'note_open',
    flexible: 'note_tpu',
    abs: 'note_enclosed',
    engineering: 'note_eng',
    biomaterial: 'note_open',
  };

  const NOTE_BY_ID = {
    pc: 'note_pc',
    'cf-pla': 'note_cf',
    'cf-petg': 'note_cf',
    'cf-abs': 'note_cf_enclosed',
    'cf-asa': 'note_cf_enclosed',
    'gf-petg': 'note_cf',
    'petg-esd': 'note_eng',
    asa: 'note_enclosed',
    abs: 'note_enclosed',
  };

  /** SEO lead key by category — printer brands × filament family on the SKU page */
  const SEO_LEAD_BY_CAT = {
    pla: 'prod_compat_seo_pla',
    petg: 'prod_compat_seo_petg',
    flexible: 'prod_compat_seo_tpu',
    abs: 'prod_compat_seo_abs',
    engineering: 'prod_compat_seo_eng',
    biomaterial: 'prod_compat_seo_bio',
  };

  /** Related category anchors (keyword → /products/{id}) for internal linking */
  const RELATED_CATS = [
    { id: 'pla', anchorKey: 'prod_compat_link_pla', fallback: 'PLA filament' },
    { id: 'petg', anchorKey: 'prod_compat_link_petg', fallback: 'PETG filament' },
    { id: 'flexible', anchorKey: 'prod_compat_link_tpu', fallback: 'TPU filament' },
    { id: 'abs', anchorKey: 'prod_compat_link_abs', fallback: 'ABS & ASA filament' },
    { id: 'engineering', anchorKey: 'prod_compat_link_eng', fallback: 'carbon fiber filament' },
    { id: 'biomaterial', anchorKey: 'prod_compat_link_bio', fallback: 'PHA bio filament' },
  ];

  function noteKeyFor(product) {
    if (!product) return 'note_open';
    if (NOTE_BY_ID[product.id]) return NOTE_BY_ID[product.id];
    return NOTE_BY_CAT[product.category] || 'note_open';
  }

  function seoLeadKeyFor(product) {
    const cat = product && product.category;
    return SEO_LEAD_BY_CAT[cat] || 'prod_compat_lead';
  }

  function flatModelLabels() {
    const out = [];
    GROUPS.forEach((g) => {
      g.models.forEach((m) => {
        out.push(g.brand === 'Others' ? m : `${g.brand} ${m}`);
      });
    });
    return out;
  }

  function chipLabel(brand, model) {
    if (!brand || brand === 'Others') return model;
    return `${brand} ${model}`;
  }

  function relatedCategories(currentCatId) {
    return RELATED_CATS.filter((c) => c.id !== currentCatId);
  }

  function get(product) {
    return {
      groups: GROUPS,
      models: flatModelLabels(),
      noteKey: noteKeyFor(product),
      seoLeadKey: seoLeadKeyFor(product),
      relatedCats: relatedCategories(product && product.category),
      diameter: (product && product.diameter) || '1.75 mm',
      productName: (product && product.name) || 'filament',
      category: (product && product.category) || '',
    };
  }

  return {
    GROUPS,
    RELATED_CATS,
    get,
    noteKeyFor,
    seoLeadKeyFor,
    chipLabel,
    flatModelLabels,
    relatedCategories,
  };
})();

if (typeof window !== 'undefined') {
  window.ProductPrinterCompat = ProductPrinterCompat;
}
