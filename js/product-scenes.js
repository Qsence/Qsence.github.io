/**
 * 产品应用场景图 · 详情页流瀑画廊
 * 优先产品专属图，否则用分类场景图
 */
const CATEGORY_SCENES = {
  petg: [
    'assets/products/scenes/cat-petg-1.jpg?v=20260720prod3prod3',
    'assets/products/scenes/cat-petg-2.jpg?v=20260720prod3prod3',
    'assets/products/scenes/cat-petg-3.jpg?v=20260720prod3prod3',
  ],
  pla: [
    'assets/products/scenes/cat-pla-1.jpg?v=20260720prod3',
    'assets/products/scenes/cat-pla-2.jpg?v=20260720prod3',
    'assets/products/scenes/cat-pla-3.jpg?v=20260720prod3',
  ],
  abs: [
    'assets/products/scenes/cat-abs-1.jpg?v=20260720prod3',
    'assets/products/scenes/cat-abs-2.jpg?v=20260720prod3',
    'assets/products/scenes/cat-abs-3.jpg?v=20260720prod3',
  ],
  flexible: [
    'assets/products/scenes/cat-flexible-1.jpg?v=20260720prod3',
    'assets/products/scenes/cat-flexible-2.jpg?v=20260720prod3',
    'assets/products/scenes/cat-flexible-3.jpg?v=20260720prod3',
  ],
  engineering: [
    'assets/products/scenes/cat-engineering-1.jpg?v=20260720prod3',
    'assets/products/scenes/cat-engineering-2.jpg?v=20260720prod3',
    'assets/products/scenes/cat-engineering-3.jpg?v=20260720prod3',
  ],
};

const PRODUCT_SCENES = {
  pha: [
    'assets/pha/pha-spool-hero.png?v=20260722pha3',
    'assets/pha/pha-print-sample.png?v=20260722pha3',
    'assets/pha/pha-packaging.png?v=20260722pha3',
    'assets/pha/pha-color-palette.png?v=20260722pha3',
    'assets/pha/pha-eco-theme.png?v=20260722pha3',
    'assets/pha/pha-medical.png?v=20260722pha3',
  ],
};

function getProductSceneSlides(productId, applications, fallbackImage) {
  const product = (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find((p) => p.id === productId) : null;
  const cat = product?.category;
  const scenes = (PRODUCT_SCENES[productId] && PRODUCT_SCENES[productId].length)
    ? PRODUCT_SCENES[productId]
    : (cat && CATEGORY_SCENES[cat]) || [];
  const apps = applications || [];
  if (scenes.length) {
    return scenes.slice(0, 6).map((src, i) => ({
      src,
      caption: apps[i] || apps[apps.length - 1] || '',
      tall: productId === 'pha' ? false : i % 2 === 0,
    }));
  }
  const fb = fallbackImage || (typeof getProductImage === 'function' ? getProductImage(productId) : '');
  return apps.map((caption, i) => ({ src: fb, caption, tall: i % 2 === 0 }));
}
