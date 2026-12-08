/**
 * 耗材可选颜色 · 严格对照「3D打印耗材/产品分类」色卡包
 */
const PRODUCT_COLORS = {
  // PETG
  petg: [
    '黑色', '白色', '灰色', '红色', '黄色', '蓝色', '绿色', '紫色', '橙色', '银色',
    '肤色', '粉色', '青色', '军绿色', '青绿', '浅紫', '浅蓝', '糖果粉',
  ],
  'matte-petg': ['白色', '灰色', '黄色', '黑色'],
  'petg-trans': ['透明', '透明红', '透明黄', '透明蓝', '透明橙', '透明绿'],
  'petg-shiny': ['透明紫', '透明蓝', '透明黄', '透明橙', '透明粉'],
  pctg: ['黑色', '透明', '白色'],

  // PLA
  pla: ['黑色', '白色', '灰色', '红色', '蓝色', '绿色', '橙色', '紫色', '肤色', '荧光黄'],
  'pla-plus': ['白色', '灰色', '黑色', '紫色', '蓝色', '橙色', '红色', '绿色', '荧光黄', '荧光橙'],
  'pla-matte': ['白色', '灰色', '黑色', '红色', '黄色'],
  'pla-silk': [
    '亮金', '金色', '银色', '铜色', '红色', '黄色', '蓝色', '绿色', '奶油粉', '奶油蓝', '奶油绿', '奶油紫',
  ],
  'pla-wood': ['木质', '红木'],

  // ABS & ASA
  abs: ['白色', '黑色'],
  asa: ['黑色', '白色'],

  // TPU
  'tpu-95a': ['黑色', '白色', '透明', '透明橙', '透明蓝', '透明黄', '透明绿', '透明红'],
  'tpu-85a': ['黑色', '透明', '灰色'],
  'tpu-90a': ['黑色', '白色', '灰色', '红色', '蓝色', '黄色', '绿色', '透明'],
  'tpu-98a': ['黑色', '白色', '灰色', '红色', '蓝色', '橙色', '紫色', '绿色', '肤色', '黄色'],
  'tpu-72d': ['黑色', '白色', '灰色'],

  // Engineering
  'cf-pla': ['黑色'],
  'cf-petg': ['黑色'],
  'cf-asa': ['黑色'],
  'cf-abs': ['黑色'],
  'gf-petg': ['白色'],
  pc: ['黑色', '白色'],
  'petg-esd': ['黑色'],

  // PHA Biomaterial — Qianshuo catalog (18 colors, 4 series)
  pha: [
    '原色', '白色', '黑色',
    '丝绸黄', '丝绸白', '丝绸银', '丝绸红',
    '玉石蓝', '玉石绿', '玉石黄', '玉石白', '玉石黑', '玉石色', '玉石红', '玉石粉',
    '咖啡渣', '茶渣', '橘皮渣',
  ],
};

/** 首页色彩展示优先顺序 */
const COLOR_SHOWCASE_MATERIALS = [
  'petg', 'matte-petg', 'petg-trans', 'petg-shiny', 'pctg',
  'pla', 'pla-plus', 'pla-matte', 'pla-silk', 'pla-wood',
  'abs', 'asa',
  'tpu-95a', 'tpu-90a', 'tpu-98a', 'tpu-85a', 'tpu-72d',
  'cf-pla', 'cf-petg', 'pc', 'petg-esd',
  'pha',
];

function getProductColors(productId) {
  return PRODUCT_COLORS[productId] || [];
}

function countTotalCatalogColors() {
  const all = new Set();
  Object.values(PRODUCT_COLORS).forEach((arr) => arr.forEach((c) => all.add(c)));
  return all.size;
}

function countTotalColorOptions() {
  return Object.values(PRODUCT_COLORS).reduce((n, arr) => n + arr.length, 0);
}
