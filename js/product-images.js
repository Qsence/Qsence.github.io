/**
 * 产品图 · 2026-07-14 全新生成（单卷棚拍，非旧画册截图）
 */
const PRODUCT_IMAGES = {
  petg: 'assets/products/petg.jpg?v=20260714new',
  'matte-petg': 'assets/products/matte-petg.jpg?v=20260714new',
  'petg-trans': 'assets/products/petg-trans.jpg?v=20260714new',
  'petg-shiny': 'assets/products/petg-shiny.jpg?v=20260714new',
  pctg: 'assets/products/pctg.jpg?v=20260714new',
  pla: 'assets/products/pla.jpg?v=20260714new',
  'pla-plus': 'assets/products/pla-plus.jpg?v=20260714new',
  'pla-matte': 'assets/products/pla-matte.jpg?v=20260714new',
  'pla-silk': 'assets/products/pla-silk.jpg?v=20260714new',
  'pla-wood': 'assets/products/pla-wood.jpg?v=20260714new',
  abs: 'assets/products/abs.jpg?v=20260714new',
  asa: 'assets/products/asa.jpg?v=20260714new',
  'tpu-95a': 'assets/products/tpu-95a.jpg?v=20260714new',
  'tpu-85a': 'assets/products/tpu-85a.jpg?v=20260714new',
  'tpu-90a': 'assets/products/tpu-90a.jpg?v=20260714new',
  'tpu-98a': 'assets/products/tpu-98a.jpg?v=20260714new',
  'tpu-72d': 'assets/products/tpu-72d.jpg?v=20260714new',
  'cf-pla': 'assets/products/cf-pla.jpg?v=20260714new',
  'cf-petg': 'assets/products/cf-petg.jpg?v=20260714new',
  'cf-asa': 'assets/products/cf-asa.jpg?v=20260714new',
  'cf-abs': 'assets/products/cf-abs.jpg?v=20260714new',
  'gf-petg': 'assets/products/gf-petg.jpg?v=20260714new',
  pc: 'assets/products/pc.jpg?v=20260714new',
  'petg-esd': 'assets/products/petg-esd.jpg?v=20260714new',
  pha: 'assets/products/pha.png?v=20260722phaclean',
  'cat-biomaterial': 'assets/products/pha.png?v=20260722phaclean',
  'cat-petg': 'assets/products/petg.jpg?v=20260714new',
  'cat-pla': 'assets/products/pla.jpg?v=20260714new',
  'cat-abs': 'assets/products/abs.jpg?v=20260714new',
  'cat-flexible': 'assets/products/tpu-95a.jpg?v=20260714new',
  'cat-engineering': 'assets/products/cf-pla.jpg?v=20260714new',
};

function getProductImage(id) {
  return PRODUCT_IMAGES[id] || '';
}
