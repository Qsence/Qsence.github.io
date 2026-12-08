/**
 * 产品详情扩展 + 工具函数
 */
function enrichProduct(p) {
  const lang = (typeof I18n !== 'undefined') ? I18n.getCurrentLang() : 'en';
  const base = (typeof ProductI18n !== 'undefined')
    ? ProductI18n.localizeProduct(p, lang)
    : p;
  const catalogColors = (typeof getProductColors === 'function') ? getProductColors(p.id) : [];
  const colorSamples = catalogColors.length ? catalogColors : (p.colorSamples || []);
  const specs = base.specs ? { ...base.specs } : {};
  if (colorSamples.length) specs.colors = String(colorSamples.length);
  return {
    ...base,
    gradient: base.gradient || p.gradient || ['#6366f1', '#ec4899'],
    diameter: p.diameter || '1.75mm',
    weight: p.weight || '1kg',
    detail: base.detail || base.desc,
    applications: base.applications || [],
    colorSamples,
    specs,
    image: (typeof getProductImage === 'function') ? getProductImage(p.id) : '',
  };
}

/** Blog / legacy slugs → catalog product id */
const PRODUCT_ID_ALIASES = {
  'pla-cf': 'cf-pla',
  'pa-cf': 'cf-pla',
  'pa6-cf': 'cf-pla',
  'petg-cf': 'cf-petg',
};

function resolveProductId(id) {
  return PRODUCT_ID_ALIASES[id] || id;
}

function getProductById(id) {
  const resolved = resolveProductId(id);
  return PRODUCTS.map(enrichProduct).find((p) => p.id === resolved) || null;
}

function getProductsByCategory(catId) {
  return PRODUCTS.map(enrichProduct).filter((p) => p.category === catId);
}

function getCategoryById(id) {
  return PRODUCT_CATEGORIES.find((c) => c.id === id) || null;
}

function assetUrl(rel) {
  if (!rel) return '';
  if (/^https?:\/\//i.test(rel)) return rel;
  return rel.startsWith('/') ? rel : `/${rel}`;
}

function countByCategory() {
  const m = {};
  PRODUCT_CATEGORIES.forEach((c) => { m[c.id] = 0; });
  PRODUCTS.forEach((p) => { if (m[p.category] !== undefined) m[p.category]++; });
  return m;
}

/** 打印注意事项 · 按材料类别 + 可选产品级覆盖 */
const PRODUCT_PRECAUTIONS = {
  en: {
    petg: [
      'Dry storage recommended; PETG is hygroscopic — re-dry if exposed to humidity.',
      'Moderate bed adhesion; use glue stick or PEI for large flat parts.',
      'Good ventilation; avoid excessive nozzle temperature to reduce stringing.',
    ],
    pla: [
      'Keep filament dry; PLA absorbs moisture and may cause popping or weak layers.',
      'Not for high-heat or long-term outdoor load — HDT typically ~55–60°C.',
      'Use adequate part cooling; large overhangs may need supports.',
    ],
    abs: [
      'Print in a well-ventilated area; ABS can emit odors during printing.',
      'Enclosed chamber recommended to reduce warping and cracking.',
      'Avoid drafts; use brim or raft on large flat parts if needed.',
    ],
    flexible: [
      'Print slowly (20–40 mm/s) with direct drive preferred for TPU.',
      'Keep filament dry; flexible materials are moisture-sensitive.',
      'Disable retraction or use minimal retraction to avoid jams.',
    ],
    engineering: [
      'Abrasive — use hardened nozzle for CF/GF reinforced grades.',
      'Enclosed printer recommended for PC and high-temp engineering materials.',
      'Follow TDS drying and temperature settings for best layer adhesion.',
    ],
    biomaterial: [
      'Dry PHA at 65 °C for 4–8 h before printing — moisture causes popping and weak layers.',
      'Use 0.4 mm or larger nozzle; fast crystallization supports 200–300 mm/s with minimal stringing.',
      'Cool Plate 20–45 °C or Textured PEI 50–70 °C; keep part cooling fan at 100%.',
      'Tune flow ratio (1.016–1.026) and K factor (0.015–0.035) — bio-fermented batches may vary slightly.',
    ],
  },
};
PRODUCT_PRECAUTIONS.zh = {
  petg: [
    '建议干燥保存；PETG 易吸潮，受潮后需重新烘干。',
    '底床附着力适中，大平面件可使用固体胶或 PEI 板。',
    '保持通风，避免温度过高导致拉丝。',
  ],
  pla: [
    '保持干燥存放；PLA 吸潮后易出现气泡、层间结合弱。',
    '不适合长期高温或户外承重（热变形约 55–60°C）。',
    '保证冷却；大悬垂结构建议加支撑。',
  ],
  abs: [
    '请在通风环境打印；ABS 打印时可能产生气味。',
    '建议使用封闭腔体，减少翘曲与开裂。',
    '避免直吹风；大平面可加 brim 或 raft。',
  ],
  flexible: [
    'TPU 建议低速打印（20–40 mm/s），直驱挤出更稳定。',
    '保持干燥；柔性材料对湿度敏感。',
    '减少回抽或关闭回抽，避免堵头。',
  ],
  engineering: [
    '碳纤/玻纤类磨损喷嘴，建议使用硬化钢喷嘴。',
    'PC 等工程料建议封闭打印机与按 TDS 烘干。',
    '按 TDS 温度与速度设置，确保层间结合。',
  ],
  biomaterial: [
    'PHA 打印前 65 °C 烘干 4–8 小时——受潮易产生气泡、层间弱。',
    '建议 0.4 mm 及以上喷嘴；快速结晶支持 200–300 mm/s、拉丝少。',
    '光面冷板 20–45 °C 或纹理 PEI 50–70 °C；模型冷却风扇 100%。',
    '微调流量比（1.016–1.026）与 K 值（0.015–0.035）——生物发酵批次间存在正常差异。',
  ],
};

function getProductPrecautions(product, lang) {
  if (!product) return [];
  if (Array.isArray(product.precautions) && product.precautions.length) return product.precautions;
  const langKey = lang === 'zh-TW' ? 'zh-TW' : lang;
  if (typeof PRODUCT_PRECAUTIONS_I18N !== 'undefined' && PRODUCT_PRECAUTIONS_I18N[langKey]?.[product.category]) {
    return PRODUCT_PRECAUTIONS_I18N[langKey][product.category];
  }
  const l = (langKey === 'zh' || langKey === 'zh-TW') ? 'zh' : langKey;
  if (PRODUCT_PRECAUTIONS[l]?.[product.category]) return PRODUCT_PRECAUTIONS[l][product.category];
  return PRODUCT_PRECAUTIONS.en[product.category] || [];
}

function spoolSvgHtml(gradient, size) {
  const id = 'sg' + Math.random().toString(36).slice(2, 8);
  const colors = gradient.length >= 2 ? gradient : ['#6366f1', '#ec4899'];
  const stops = colors.map((c, i) =>
    `<stop offset="${(i / (colors.length - 1)) * 100}%" stop-color="${c}"/>`
  ).join('');
  const s = size || 200;
  return `<svg viewBox="0 0 200 200" width="${s}" height="${s}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">${stops}</linearGradient></defs>
    <circle cx="100" cy="100" r="88" fill="#1a1a24" stroke="#333" stroke-width="3"/>
    <circle cx="100" cy="100" r="72" fill="none" stroke="url(#${id})" stroke-width="28" stroke-dasharray="8 4"/>
    <circle cx="100" cy="100" r="28" fill="#0a0a0f" stroke="#444" stroke-width="2"/>
    <text x="100" y="105" text-anchor="middle" fill="#888" font-size="11" font-family="sans-serif">1.75mm</text>
  </svg>`;
}

const CATEGORY_META = {
  petg:         { color: '#0077b6', descKey: 'cat_petg_desc' },
  pla:          { color: '#16a34a', descKey: 'cat_pla_desc' },
  abs:          { color: '#dc2626', descKey: 'cat_abs_desc' },
  flexible:     { color: '#06b6d4', descKey: 'cat_flexible_desc' },
  engineering:  { color: '#f97316', descKey: 'cat_engineering_desc' },
  biomaterial:  { color: '#059669', descKey: 'cat_biomaterial_desc' },
};

/** 颜色名称 → 色块（纯色或渐变） */
const COLOR_SWATCH_MAP = {
  '黑色': '#1a1a1a', '白色': '#f2f2f2', '红色': '#dc2626', '深红色': '#991b1b', '深红': '#991b1b',
  '橙色': '#ea580c', '橘橙': '#f97316', '橘黄': '#fb923c', '黄色': '#eab308', '暖黄色': '#fbbf24',
  '绿色': '#16a34a', '圣诞绿': '#15803d', '拓竹绿': '#00ae42', '草绿': '#4ade80', '果绿色': '#84cc16',
  '丛林绿': '#166534', '青柠绿': '#a3e635', '柠檬绿': '#84cc16', '松石绿': '#0d9488',
  '灰色': '#6b7280', '深灰': '#374151', '浅灰': '#d1d5db', '岩石灰': '#78716c', '枪灰色': '#52525b',
  '熔岩灰': '#44403c', '钛灰色': '#71717a', '透明灰': 'rgba(180,180,190,0.45)',
  '蓝色': '#2563eb', '天蓝色': '#38bdf8', '天蓝': '#38bdf8', '湖蓝': '#0891b2', '海蓝': '#0284c7',
  '灰蓝': '#64748b', '钴蓝色': '#1d4ed8', '皇家蓝': '#1e3a8a', '牛仔蓝': '#3b82f6', '靛蓝色': '#4338ca',
  '冰封蓝': '#7dd3fc', '太空蓝': '#0ea5e9', '冰蓝': '#bae6fd', '绀紫色': '#6d28d9', '紫色': '#9333ea',
  '丁香紫': '#c084fc', '泡泡紫': '#a855f7', '紫罗兰': '#8b5cf6', '鸢尾花紫': '#7c3aed', '莓果紫': '#86198f',
  '粉色': '#f472b6', '桃红色': '#ec4899', '樱花粉': '#fbcfe8', '霞光粉': '#f9a8d4', '烟粉色': '#fda4af',
  '丝绸粉': '#f0abfc', '品红': '#db2777', '胭脂红': '#be123c', '猩红': '#ef4444', '砖红色': '#b45309',
  '砖红': '#b45309', '金色': '#ca8a04', '银色': '#c0c0c0', '青铜': '#92400e', '香槟色': '#d4a574',
  '香槟金': '#c9a227', '咖啡金': '#a16207', '丝绸金': '#eab308', '丝绸银': '#d4d4d8',
  '玉石白': '#e8e4dc', '象牙白': '#fffff0', '骨白': '#f5f5dc', '奶油白': '#fffdd0', '丝绸白': '#fafafa',
  '杏色': '#fdba74', '拿铁褐': '#a8a29e', '沙棕色': '#a18072', '沙漠黄': '#d97706', '赭石黄': '#b45309',
  '可可棕': '#78350f', '棕色': '#92400e', '深棕色': '#57534e', '暗夜棕': '#44403c', '陶土褐': '#9a3412',
  '花生棕': '#854d0e', '南瓜橙': '#ea580c', '日落橙': '#f97316', '暖橙色': '#fb923c', '苍青色': '#06b6d4',
  '青色': '#06b6d4', '薄荷绿': '#6ee7b7', '糖果绿': '#4ade80', '糖果红': '#ef4444', '灰烬红': '#7f1d1d', '抹茶绿': '#86efac', '极光绿': '#10b981',
  '橄榄绿': '#65a30d', '透明橄榄绿': 'rgba(120,140,80,0.45)', '透明浅绿': 'rgba(150,220,150,0.4)',
  '暗夜红': '#7f1d1d', '暗夜蓝': '#1e3a5f', '暗夜绿': '#14532d', '炭黑': '#0a0a0a', '深空灰': '#475569',
  '典雅蓝': '#1e40af', '孔雀绿': '#059669', '勃艮第红': '#881337', '柠檬黄': '#fde047', '荧光绿': '#39ff14',
  '透明': 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(200,220,255,0.2))',
  '半透明': 'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(180,200,220,0.28))',
  '透明浅蓝': 'rgba(147,197,253,0.45)', '透明茶色': 'rgba(180,140,100,0.45)', '透明紫': 'rgba(192,132,252,0.4)',
  '透明粉': 'rgba(251,182,206,0.45)', '透明橘': 'rgba(253,186,116,0.45)', '透明黑': 'rgba(30,30,30,0.75)',
  '蓝绿渐变': 'linear-gradient(135deg, #0077b6, #06d6a0)', '蓝白渐变': 'linear-gradient(135deg, #2563eb, #f8fafc)',
  '红白渐变': 'linear-gradient(135deg, #dc2626, #f8fafc)', '粉蓝渐变': 'linear-gradient(135deg, #ec4899, #3b82f6)',
  '双色渐变': 'linear-gradient(135deg, #6366f1, #ec4899, #f97316)',
  '蓝粉双色': 'linear-gradient(135deg, #3b82f6, #ec4899)', '蓝红双色': 'linear-gradient(135deg, #2563eb, #dc2626)',
  '蓝绿双色': 'linear-gradient(135deg, #2563eb, #16a34a)', '金粉双色': 'linear-gradient(135deg, #eab308, #ec4899)',
  '丝绸双色': 'linear-gradient(135deg, #c084fc, #38bdf8)', 'CMYK': 'linear-gradient(135deg, #00bcd4, #e91e63, #ffeb3b, #212121)',
  '星空棕': 'linear-gradient(135deg, #78350f, #fcd34d, #92400e)', '星空绿': 'linear-gradient(135deg, #14532d, #86efac, #065f46)',
  '星河紫': 'linear-gradient(135deg, #4c1d95, #c084fc, #1e1b4b)', '星空幻彩': 'linear-gradient(135deg, #6366f1, #ec4899, #06b6d4, #f97316)',
  '夜光黄': '#d9f99d', '夜光绿': '#bbf7d0', '夜光蓝': '#93c5fd', '夜光粉': '#fbcfe8', '夜光橙': '#fed7aa',
  '大理石': 'linear-gradient(135deg, #e5e7eb 40%, #9ca3af 60%)', '白橡木': '#d4b896', '经典桦木': '#deb887',
  '黑胡桃': '#5c4033', '红木': '#8b2500', '深蓝': '#1e3a8a', '藏青色': '#1e3a8a', '藏青': '#1e3a8a',
  '军绿色': '#4b5320', '肤色': '#f5d0c5', '草绿': '#65a30d', '青绿': '#0d9488', '蔚蓝': '#0284c7',
  '卡其': '#c2b280', '深绿': '#14532d', '铜色': '#b87333', '咖啡色': '#6f4e37',
  '白木': '#f5e6d3', '浅木': '#d4a574', '深木': '#8b5a2b', '黄木': '#c9a227',
  '深木色': '#5c4033', '原木色': '#c4a574',
  '透明红': 'rgba(220,38,38,0.4)', '透明蓝': 'rgba(37,99,235,0.4)', '透明藏青': 'rgba(30,58,138,0.45)',
  '透明金': 'rgba(202,138,4,0.4)', '透明绿': 'rgba(22,163,74,0.4)',
  '透明黄': 'rgba(234,179,8,0.4)', '透明橙': 'rgba(234,88,12,0.4)', '透明粉': 'rgba(236,72,153,0.4)',
  '透明紫': 'rgba(147,51,234,0.4)',
  '浅紫': '#c4b5fd', '浅蓝': '#93c5fd', '糖果粉': '#f472b6',
  '荧光黄': '#d9f99d', '荧光橙': '#fb923c',
  '亮金': '#facc15', '奶油粉': '#fbcfe8', '奶油蓝': '#bae6fd', '奶油绿': '#bbf7d0', '奶油紫': '#e9d5ff',
  '木质': '#d4a574',
  '原色': '#f5f0e6', '咖啡渣': 'linear-gradient(135deg, #6f4e37 30%, #d4a574 70%)',
  '茶渣': 'linear-gradient(135deg, #4d7c0f 30%, #a3a37a 70%)',
  '橘皮渣': 'linear-gradient(135deg, #ea580c 30%, #fdba74 70%)',
  '玉石蓝': 'linear-gradient(135deg, #93c5fd, #2563eb)', '玉石绿': 'linear-gradient(135deg, #86efac, #059669)',
  '玉石黄': 'linear-gradient(135deg, #fde047, #eab308)', '玉石白': '#f5f5f0',
  '玉石黑': '#2d2d2d', '玉石色': 'linear-gradient(135deg, #a7f3d0, #6ee7b7)',
  '玉石红': 'linear-gradient(135deg, #fca5a5, #dc2626)', '玉石粉': 'linear-gradient(135deg, #fbcfe8, #f472b6)',
  '丝绸黄': 'linear-gradient(135deg, #fde047, #ca8a04)', '丝绸白': 'linear-gradient(135deg, #fafafa, #e5e7eb)',
  '丝绸银': 'linear-gradient(135deg, #e5e7eb, #9ca3af)', '丝绸红': 'linear-gradient(135deg, #fca5a5, #be123c)',
  'black': '#1a1a1a', 'white': '#f2f2f2', 'red': '#dc2626', 'blue': '#2563eb', 'green': '#16a34a',
  'yellow': '#eab308', 'orange': '#ea580c', 'gray': '#6b7280', 'grey': '#6b7280',
};

function resolveColorSwatch(name) {
  if (!name) return { background: '#6366f1' };
  const trimmed = String(name).trim();
  if (COLOR_SWATCH_MAP[trimmed]) {
    return { background: COLOR_SWATCH_MAP[trimmed] };
  }
  if (/渐变|gradient/i.test(trimmed)) {
    return { background: 'linear-gradient(135deg, #6366f1, #ec4899, #f97316)' };
  }
  if (/透明|translucent/i.test(trimmed)) {
    return { background: 'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(147,197,253,0.3))' };
  }
  // 按名称哈希生成稳定 fallback 色
  let hash = 0;
  for (let i = 0; i < trimmed.length; i++) hash = trimmed.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return { background: `hsl(${hue}, 65%, 48%)` };
}

function productImageHtml(productId, opts) {
  const o = opts || {};
  const src = (typeof getProductImage === 'function') ? getProductImage(productId) : '';
  const altRaw = o.alt
    || (typeof SeoKeywords !== 'undefined' && SeoKeywords.productImageAlt
      ? SeoKeywords.productImageAlt(productId, o.name)
      : productId);
  const alt = String(altRaw).replace(/"/g, '&quot;');
  const title = o.title ? String(o.title).replace(/"/g, '&quot;') : alt;
  const cls = o.className || 'product-photo';
  const loading = o.eager ? 'eager' : 'lazy';
  if (src) {
    return `<img class="${cls}" src="${assetUrl(src)}" alt="${alt}" title="${title}" loading="${loading}" decoding="async" itemprop="image" />`;
  }
  return spoolSvgHtml(o.gradient || ['#6366f1', '#ec4899'], o.size);
}

function colorSampleItemHtml(name, productName) {
  const lang = (typeof I18n !== 'undefined') ? I18n.getCurrentLang() : 'en';
  const label = (typeof ProductI18n !== 'undefined')
    ? ProductI18n.translateColorName(name, lang)
    : name;
  const swatch = resolveColorSwatch(name);
  const isLight = /白|white|玉石|象牙|骨白|奶油|丝绸白|透明/i.test(name);
  const swatchAlt = typeof SeoKeywords !== 'undefined' && SeoKeywords.colorSwatchAlt
    ? SeoKeywords.colorSwatchAlt(label, productName)
    : `${label} 3D printer filament color`;
  const esc = String(swatchAlt).replace(/"/g, '&quot;');
  return `<div class="prod-color-item" title="${esc}">
    <span class="prod-color-name">${label}</span>
    <span class="prod-color-swatch${isLight ? ' prod-color-swatch-light' : ''}" style="background:${swatch.background}" role="img" aria-label="${esc}" title="${esc}"></span>
  </div>`;
}

const PRODUCT_WA_PHONE = '85253070568';

function productWhatsAppUrl(productName, pageUrl) {
  const raw = String(productName || '3D printer filament').replace(/\s+/g, ' ').trim();
  const name = raw.length > 48 ? '3D printer filament' : raw;
  const url = pageUrl || (typeof location !== 'undefined' ? location.href.split('#')[0] : 'https://qs3dprinterfilament.com');
  const onRu = typeof location !== 'undefined'
    && (location.pathname === '/ru' || location.pathname.startsWith('/ru/'));
  const text = onRu
    ? `${name}: оптовая цена и образцы, FOB Фошань.\n${url}`
    : `${name} OEM, 50 kg, FOB Foshan. Please send the price list and sample options.\n${url}`;
  return `https://wa.me/${PRODUCT_WA_PHONE}?text=${encodeURIComponent(text)}`;
}
