/**
 * SEO / GEO 关键词库 · 15 语言 · 产品热门搜索词 + Qianshuo 品牌
 */
const SeoKeywords = (function () {
  'use strict';

  /** 全站关键词尾缀（用户要求每页必须带） */
  const BRAND_PHRASE = 'QSENCE 3D Printer Filament';
  const BRAND_TAIL = 'QSENCE, Qianshuo, Foshan China, qs3dprinterfilament, qsense';

  /**
   * 焦点六语关键词（2026-10-28 Semrush 登录后 Keyword Magic / Overview）
   * US: pla 33.1K KD44；pla filament 3d 6.6K；petg 12.1K KD41；tpu 12.1K KD23；
   *     3d printer pla filament 2.9K；wholesale pla ~70（B2B）；china chip 277
   * BR: filamento pla 9.9K KD21；pla filamento 2.4K；filamento pla 1kg 1.9K；atacado 140
   * ES: filamento pla 1.6K KD17；comprar filamento pla 140
   * RU: пластик для 3d принтера 1.3K；pla пластик 1.0K；купить 260；производство 90
   * AR/ZH/MX：当日请求额度用尽，保留本地写法 + GSC
   */
  const CORE = {
    en: 'wholesale pla filament, filament manufacturer china, OEM filament, private label filament, print farm filament supplier, petg suppliers, wholesale petg filament, tpu filament wholesale, tpu 85a vs 95a, pla filament for 3d printing, filament manufacturer china, 1.75mm filament OEM, Foshan filament factory, Foshan next to Guangzhou',
    th: 'เส้นพลาสติก 3D, ฟิแลament 3D printer, PLA PETG ABS TPU, โรงงานต้นทาง, OEM, B2B, ขายส่ง, 3d printer filament',
    ja: '3Dプリンター フィラメント, 3d printer filament, PLA PETG ABS TPU, フィラメント メーカー, 工場直販, OEM, 卸売, B2B',
    ru: 'пластик для 3d принтера, pla пластик, pla пластик купить, пластик pla, PLA пластик оптом, PETG пластик, производство пластика для 3d принтеров, филамент PLA, TPU 85A vs 95A, производитель филамента Китай, OEM, Фошань',
    id: 'filamen 3D printing, 3d printer filament, PLA PETG ABS TPU, pabrik filamen, grosir, OEM, B2B',
    vi: 'sợi in 3D, 3d printer filament, PLA PETG ABS TPU, nhà máy sợi in, bán sỉ, OEM, B2B',
    zh: '3D打印耗材, PLA丝, 3D打印PLA耗材, 用于3D打印机的PLA材料, PLA耗材批发, PETG供应商, PETG耗材, TPU 85A与95A, ABS线材, 1.75mm线材, OEM贴牌, 佛山工厂, Qianshuo',
    ko: '3D 프린터 필라멘트, 3d printer filament, PLA PETG ABS TPU, 필라멘트 제조, OEM, B2B, 도매',
    'pt-BR': 'filamento pla, pla filamento, filamento pla 1kg, filamentos pla, filamento impressora 3d pla, filamento pla impressora 3d, filamento pla atacado, filamento PETG, filamento TPU, fabricante filamento China, OEM, fábrica Foshan',
    es: 'filamento pla, filamentos pla, pla filamento, comprar filamento pla, filamento pla mayoreo, filamento PETG, filamento TPU, filamento impresora 3D, fabricante filamento China, OEM, fábrica Foshan',
    it: 'filamento pla, filamento petg, filamento tpu, filamento stampante 3D, filamento pla all’ingrosso, produttore filamento Cina, OEM, fabbrica Foshan, Guangzhou',
    ar: 'خيط PLA, خيط PETG, خيط TPU, خيوط طابعة ثلاثية الأبعاد, خيط PLA بالجملة, مصنع خيوط الصين, TPU 85A مقابل 95A, خيوط OEM, خيط 1.75 مم, مصنع فوشان',
    'zh-TW': '3D列印耗材, PLA絲, PLA耗材批發, PETG供應商, TPU 85A與95A, OEM貼牌, 佛山工廠, Qianshuo',
    de: '3D-Druck Filament, 3d printer filament, PLA PETG ABS TPU, Filament Hersteller, Großhandel, OEM, B2B',
    fr: 'filament imprimante 3D, 3d printer filament, PLA PETG ABS TPU, fabricant filament, grossiste, OEM, B2B',
    hi: '3D प्रिंटर फिलामेंट, 3d printer filament, PLA PETG ABS TPU, फिलामेंट निर्माता, OEM, B2B, थोक',
  };

  const PAGES = {
    home: {
      en: 'wholesale pla filament, pla filament manufacturer china, pla filament 3d, petg suppliers, tpu filament OEM, private label filament, Foshan filament factory',
      th: 'โรงงานต้นทางเส้นพลาสติก 3D, ผู้ผลิตขายส่ง, OEM ส่งออก, buy 3d printer filament wholesale',
      ja: '3Dプリンターフィラメント原産工場, 卸売メーカー, OEM輸出, buy 3d printer filament wholesale',
      ru: 'пластик для 3d принтера, pla пластик купить, PLA пластик оптом, производство пластика для 3d принтеров, OEM, FOB Фошань',
      id: 'pabrik sumber filamen 3D, produsen grosir, ekspor OEM, buy 3d printer filament wholesale',
      vi: 'nhà máy nguồn sợi in 3D, sản xuất bán sỉ, xuất khẩu OEM, buy 3d printer filament wholesale',
      zh: '3D打印耗材源头工厂, PLA丝批发, PETG供应商, OEM贴牌, 佛山工厂, PLA PETG批发出口',
      ko: '3D 프린터 필라멘트 원산 공장, 도매 제조, OEM 수출, buy 3d printer filament wholesale',
      'pt-BR': 'filamento pla, filamento pla atacado, filamento pla 1kg, fabricante filamento China, fornecedor PETG, OEM, fábrica Foshan',
      es: 'filamento pla, comprar filamento pla, filamento pla mayoreo, fabricante filamento China, proveedor PETG, OEM, fábrica Foshan',
      it: 'filamento pla, filamento pla all’ingrosso, produttore filamento Cina, fornitore PETG, OEM, fabbrica Foshan',
      ar: 'خيط PLA بالجملة, مصنع خيوط الصين, مورد PETG, خيوط OEM, مصنع فوشان',
      'zh-TW': '3D列印耗材源頭工廠, PLA絲批發, PETG供應商, OEM貼牌, 佛山工廠',
      de: '3D-Druckfilament Quellfabrik, Großhandel Hersteller, OEM Export, buy 3d printer filament wholesale',
      fr: 'usine source filament 3D, fabricant grossiste, export OEM, buy 3d printer filament wholesale',
      hi: '3D फिलामेंट स्रोत कारखाना, थोक निर्माता, OEM निर्यात, buy 3d printer filament wholesale',
    },
    products: {
      en: 'pla filament catalog, petg filament catalog, tpu 85a 95a filament, 3d printer filament wholesale, 1.75mm filament spool OEM, FDM filament supplier',
      th: 'แคตตาล็อกเส้นพลาสติก 3D, ซัพพลายเออร์ FDM, ขายส่ง PLA PETG, 3d printer filament catalog',
      ja: '3Dプリントフィラメントカタログ, FDMサプライヤー, PLA PETG ABS 卸売, 3d printer filament catalog',
      ru: 'каталог PLA PETG филамента, TPU 85A 95A, пластик для 3D-принтера оптом, 1.75 мм OEM',
      id: 'katalog filamen 3D, supplier FDM, grosir PLA PETG, 3d printer filament catalog',
      vi: 'danh mục sợi in 3D, nhà cung cấp FDM, bán sỉ PLA PETG, 3d printer filament catalog',
      zh: 'PLA丝目录, PETG耗材目录, TPU 85A 95A, 3D打印耗材批发, 1.75mm线盘OEM',
      ko: '3D 프린팅 필라멘트 카탈로그, FDM 공급, PLA PETG 도매, 3d printer filament catalog',
      'pt-BR': 'catálogo filamento PLA PETG, filamento TPU 85A 95A, filamento impressora 3D atacado, carretel 1.75mm OEM',
      es: 'catálogo filamento PLA PETG, filamento TPU 85A 95A, filamento impresora 3D mayoreo, bobina 1.75mm OEM',
      it: 'catalogo filamento PLA PETG, filamento TPU 85A 95A, filamento stampante 3D all’ingrosso, bobina 1.75mm OEM',
      ar: 'كتالوج خيط PLA PETG, خيط TPU 85A 95A, خيوط طابعة ثلاثية الأبعاد بالجملة, بكرة 1.75 مم OEM',
      'zh-TW': 'PLA絲目錄, PETG耗材, TPU 85A 95A, 3D列印耗材批發, 1.75mm線盤OEM',
      de: '3D-Druckfilament Katalog, FDM Lieferant, PLA PETG Großhandel, 3d printer filament catalog',
      fr: 'catalogue filament 3D, fournisseur FDM, PLA PETG grossiste, 3d printer filament catalog',
      hi: '3D फिलामेंट कैटलॉग, FDM आपूर्तिकर्ता, PLA PETG थोक, 3d printer filament catalog',
    },
    blog: {
      en: 'tpu 85a vs 95a, pla vs petg wholesale, pla filament for 3d printer guide, OEM filament stocking tips, petg suppliers checklist',
      th: 'คู่มือเส้นพลาสติก 3D, เคล็ดลับ PLA PETG, บล็อก OEM, 3d printing filament guide',
      ja: '3Dプリントフィラメントガイド, PLA PETGのコツ, OEMブログ, 3d printing filament guide',
      ru: 'TPU 85A vs 95A, PLA vs PETG оптом, гид по PLA пластику, OEM филамент советы',
      id: 'panduan filamen 3D, tips PLA PETG, blog OEM, 3d printing filament guide',
      vi: 'hướng dẫn sợi in 3D, mẹo PLA PETG, blog OEM, 3d printing filament guide',
      zh: 'TPU 85A与95A, PLA vs PETG选型, PLA丝采购指南, OEM备货, PETG供应商清单',
      ko: '3D 프린팅 필라멘트 가이드, PLA PETG 팁, OEM 블로그, 3d printing filament guide',
      'pt-BR': 'TPU 85A vs 95A, PLA vs PETG atacado, guia filamento PLA impressora 3D, dicas OEM',
      es: 'TPU 85A vs 95A, PLA vs PETG mayoreo, guía filamento PLA impresora 3D, consejos OEM',
      it: 'TPU 85A vs 95A, PLA vs PETG all’ingrosso, guida filamento PLA stampante 3D, consigli OEM',
      ar: 'TPU 85A مقابل 95A, PLA مقابل PETG, دليل خيط PLA للطابعة, نصائح OEM',
      'zh-TW': 'TPU 85A與95A, PLA vs PETG選型, PLA絲採購指南, OEM備貨',
      de: '3D-Druckfilament Ratgeber, PLA PETG Tipps, OEM Blog, 3d printing filament guide',
      fr: 'guide filament 3D, conseils PLA PETG, blog OEM, 3d printing filament guide',
      hi: '3D फिलामेंट गाइड, PLA PETG टिप्स, OEM ब्लॉग, 3d printing filament guide',
    },
    directories: {
      en: '3d printer filament B2B directory, alibaba filament manufacturer, made-in-china filament supplier, europages 3d filament, global sources OEM filament',
      zh: '3D打印耗材B2B目录, 阿里国际站耗材工厂, 中国制造网耗材, Europages耗材供应商',
    },
  };

  const CATEGORIES = {
    petg: {
      en: 'petg filament, petg suppliers, wholesale petg filament, petg filament manufacturer china, buy petg filament wholesale, petg oem private label, petg 1.75mm',
      zh: 'PETG供应商, PETG耗材, PETG线材批发, 哑光PETG, 透明PETG, PETG Shiny, PCTG, PETG OEM, 1.75mm PETG',
      ja: 'PETG フィラメント, マットPETG, 透明PETG, PCTG, PETG卸売',
      de: 'PETG Filament, Matt PETG, transparentes PETG, PCTG Großhandel',
      fr: 'filament PETG, PETG mat, PETG transparent, PCTG gros',
      es: 'filamento PETG, proveedores PETG, filamento PETG mayoreo, PETG mate, PETG transparente, PCTG OEM',
      ru: 'PETG пластик, поставщик PETG, филамент PETG оптом, матовый PETG, прозрачный PETG, PCTG',
      ko: 'PETG 필라멘트, 무광 PETG, 투명 PETG, PCTG 도매',
      vi: 'sợi PETG, PETG mờ, PETG trong suốt, PCTG bán sỉ',
      id: 'filamen PETG, matte PETG, PETG transparan, PCTG grosir',
      th: 'เส้น PETG, matte PETG, PETG ใส, PCTG ขายส่ง',
      'pt-BR': 'filamento PETG, fornecedores PETG, filamento PETG atacado, PETG fosco, PETG transparente, PCTG OEM',
      ar: 'خيط PETG, موردو PETG, خيط PETG بالجملة, PETG مطفي, PETG شفاف, PCTG OEM',
      'zh-TW': 'PETG供應商, PETG耗材批發, 啞光PETG, 透明PETG, PCTG OEM',
      hi: 'PETG फिलामेंट, मैट PETG, ट्रांसपेरेंट PETG, PCTG थोक',
    },
    pla: {
      en: 'pla filament, pla filament 3d, 3d printer pla filament, pla 3d printer filament, pla filament for 3d printing, wholesale pla filament, silk pla filament, matte pla filament, pla filament manufacturer china, pla oem private label, pla 1.75mm, guangzhou 3d filament, guangzhou pla filament',
      zh: 'PLA丝, 3D打印PLA耗材, 用于3D打印机的PLA材料, PLA耗材批发, PLA+, 哑光PLA, 丝绸PLA, 木纹PLA, PLA OEM',
      ja: 'PLA フィラメント, PLA+, マットPLA, シルクPLA, 木質PLA, PLA卸売',
      de: 'PLA Filament, PLA+, Matt PLA, Silk PLA, Holz PLA Großhandel',
      fr: 'filament PLA, PLA+, PLA mat, PLA soie, PLA bois gros',
      es: 'filamento pla, filamentos pla, comprar filamento pla, filamento pla mayoreo, PLA+, PLA mate, PLA seda, OEM',
      ru: 'pla пластик, пластик для 3d принтера, pla пластик купить, PLA пластик оптом, PLA+, матовый PLA, silk PLA, OEM',
      ko: 'PLA 필라멘트, PLA+, 무광 PLA, 실크 PLA, 우드 PLA 도매',
      vi: 'sợi PLA, PLA+, PLA mờ, silk PLA, PLA gỗ bán sỉ',
      id: 'filamen PLA, PLA+, matte PLA, silk PLA, PLA wood grosir',
      th: 'เส้น PLA, PLA+, matte PLA, silk PLA, PLA ไม้ ขายส่ง',
      'pt-BR': 'filamento pla, pla filamento, filamento pla 1kg, filamentos pla, filamento impressora 3d pla, filamento pla atacado, PLA+, PLA fosco, PLA silk, OEM',
      ar: 'خيط PLA, خيط PLA للطابعة ثلاثية الأبعاد, خيط PLA بالجملة, PLA+, PLA مطفي, PLA حريري, OEM',
      'zh-TW': 'PLA絲, 3D列印PLA耗材, PLA耗材批發, PLA+, 啞光PLA, 絲綢PLA, OEM',
      hi: 'PLA फिलामेंट, PLA+, मैट PLA, सिल्क PLA, वुड PLA थोक',
    },
    abs: {
      en: 'wholesale abs filament manufacturer, wholesale asa filament manufacturer, abs asa 1.75mm factory china, heat resistant abs oem, outdoor asa wholesale',
      zh: 'ABS耗材, ASA耗材, ABS ASA 1.75mm, 耐热ABS, 户外ASA批发OEM',
      ja: 'ABS フィラメント, ASA フィラメント, ABS ASA 1.75mm, ABS卸売 OEM',
      de: 'ABS Filament, ASA Filament, ABS ASA 1.75mm, ABS Großhandel OEM',
      fr: 'filament ABS, filament ASA, ABS ASA 1.75mm, ABS gros OEM',
      es: 'filamento ABS, filamento ASA, ABS ASA 1.75mm, ABS mayorista OEM',
      ru: 'филамент ABS, филамент ASA, ABS ASA 1.75mm, ABS оптом OEM',
      ko: 'ABS 필라멘트, ASA 필라멘트, ABS ASA 1.75mm, ABS 도매 OEM',
      vi: 'sợi ABS, sợi ASA, ABS ASA 1.75mm, ABS bán sỉ OEM',
      id: 'filamen ABS, filamen ASA, ABS ASA 1.75mm, ABS grosir OEM',
      th: 'เส้น ABS, เส้น ASA, ABS ASA 1.75mm, ABS ขายส่ง OEM',
      'pt-BR': 'filamento ABS, filamento ASA, ABS ASA 1.75mm, ABS atacado OEM',
      ar: 'خيوط ABS, خيوط ASA, ABS ASA 1.75mm, ABS بالجملة OEM',
      'zh-TW': 'ABS耗材, ASA耗材, ABS ASA 1.75mm, ABS批發OEM',
      hi: 'ABS फिलामेंट, ASA फिलामेंट, ABS ASA 1.75mm, ABS थोक OEM',
    },
    flexible: {
      en: 'tpu filament, tpu 3d printer filament, tpu 85a vs 95a, tpu filament 85a vs 95a, flexible filament, wholesale tpu filament, tpu 95a, tpu 85a, flexible filament manufacturer china, oem',
      zh: 'TPU耗材, TPU 85A与95A, TPU 72D 85A 90A 95A 98A, 柔性耗材1.75mm, TPU批发OEM',
      ja: 'TPU フィラメント, TPU 72D 85A 90A 95A 98A, フレキシブルフィラメント卸売',
      de: 'TPU Filament, TPU 72D 85A 90A 95A 98A, flexibles Filament Großhandel',
      fr: 'filament TPU, TPU 72D 85A 90A 95A 98A, filament flexible gros',
      es: 'filamento TPU, TPU 85A vs 95A, filamento TPU mayoreo, TPU 72D 85A 90A 95A 98A, filamento flexible OEM',
      ru: 'филамент TPU, TPU 85A vs 95A, гибкий пластик оптом, TPU 72D 85A 90A 95A 98A OEM',
      ko: 'TPU 필라멘트, TPU 72D 85A 90A 95A 98A, 유연 필라멘트 도매',
      vi: 'sợi TPU, TPU 72D 85A 90A 95A 98A, sợi mềm bán sỉ',
      id: 'filamen TPU, TPU 72D 85A 90A 95A 98A, filamen fleksibel grosir',
      th: 'เส้น TPU, TPU 72D 85A 90A 95A 98A, เส้นยืดหยุ่นขายส่ง',
      'pt-BR': 'filamento TPU, TPU 85A vs 95A, filamento TPU atacado, TPU 72D 85A 90A 95A 98A, filamento flexível OEM',
      ar: 'خيط TPU, TPU 85A مقابل 95A, خيط TPU بالجملة, TPU 72D 85A 90A 95A 98A, خيوط مرنة OEM',
      'zh-TW': 'TPU耗材, TPU 85A與95A, TPU 72D 85A 90A 95A 98A, 柔性耗材批發',
      hi: 'TPU फिलामेंट, TPU 72D 85A 90A 95A 98A, लचीला फिलामेंट थोक',
    },
    engineering: {
      en: 'wholesale carbon fiber filament manufacturer, engineering filament manufacturer china, cf pla petg asa abs oem, gf petg pc petg-esd wholesale',
      zh: '碳纤维耗材, CF PLA PETG ASA ABS, 玻纤PETG, PC耗材, PETG-ESD, 工程耗材批发OEM',
      ja: 'カーボンファイバーフィラメント, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD, エンジニアリング卸売',
      de: 'Carbonfaser Filament, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD Großhandel',
      fr: 'filament carbone, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD gros',
      es: 'filamento fibra de carbono, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD mayorista',
      ru: 'углеволокно филамент, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD оптом',
      ko: '탄소섬유 필라멘트, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD 도매',
      vi: 'sợi carbon, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD bán sỉ',
      id: 'filamen carbon fiber, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD grosir',
      th: 'เส้นคาร์บอนไฟเบอร์, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD ขายส่ง',
      'pt-BR': 'filamento fibra de carbono, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD atacado',
      ar: 'خيوط ألياف الكربون, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD بالجملة',
      'zh-TW': '碳纖維耗材, CF PLA PETG ASA ABS, 玻纖PETG, PC, PETG-ESD批發',
      hi: 'कार्बन फाइबर फिलामेंट, CF PLA PETG ASA ABS, GF PETG, PC, PETG-ESD थोक',
    },
    biomaterial: {
      en: 'wholesale pha filament manufacturer, bio-based filament manufacturer china, biodegradable compostable 3d filament oem, marine degradable filament wholesale',
      zh: 'PHA耗材, PHA 3D打印线材, 生物基耗材, 可降解耗材, 海洋可降解线材, 堆肥耗材批发OEM',
      ja: 'PHA フィラメント, 生分解性フィラメント, バイオベース 3Dプリント, PHA卸売',
      de: 'PHA Filament, biologisch abbaubares Filament, bio-basiertes 3D-Druckfilament, PHA Großhandel',
      fr: 'filament PHA, filament biodégradable, filament bio-sourcé impression 3D, PHA gros',
      es: 'filamento PHA, filamento biodegradable, filamento bio-based impresión 3D, PHA mayorista',
      ru: 'филамент PHA, биоразлагаемый филамент, био-филамент 3D печати, PHA оптом',
      ko: 'PHA 필라멘트, 생분해 필라멘트, 바이오 기반 3D 프린팅, PHA 도매',
      vi: 'sợi PHA, sợi phân hủy sinh học, sợi bio-based in 3D, PHA bán sỉ',
      id: 'filamen PHA, filamen biodegradable, filamen bio-based 3D printing, PHA grosir',
      th: 'เส้น PHA, เส้นย่อยสลายได้, เส้น bio-based 3D printing, PHA ขายส่ง',
      'pt-BR': 'filamento PHA, filamento biodegradável, filamento bio-based impressão 3D, PHA atacado',
      ar: 'خيوط PHA, خيوط قابلة للتحلل, خيوط bio-based طباعة 3D, PHA بالجملة',
      'zh-TW': 'PHA耗材, PHA 3D列印線材, 生物基材, 可降解耗材, 海洋可降解, PHA批發OEM',
      hi: 'PHA फिलामेंट, बायोडिग्रेडेबल फिलामेंट, bio-based 3D printing, PHA थोक',
    },
  };

  /** 各产品页热门搜索关键词（英文为主，覆盖 Google / Alibaba B2B 意图） */
  const PRODUCTS = {
    petg: 'petg filament, petg 3d printer filament, petg filament for 3d printing, petg suppliers, petg oem wholesale, tough petg 1.75mm, guangzhou petg filament',
    'matte-petg': 'matte petg filament, matte petg 1.75mm, low glare petg filament, matte finish petg wholesale, buy matte petg OEM',
    'petg-trans': 'transparent petg filament, clear petg filament, translucent petg, tinted clear petg wholesale, buy transparent petg',
    'petg-shiny': 'shiny petg filament, glossy transparent petg, tinted shiny petg wholesale OEM',
    pctg: 'pctg filament, pctg 1.75mm, tough pctg filament, pctg wholesale OEM',
    pla: 'pla filament, pla filament 3d, 3d printer pla filament, pla filament for 3d printing, easy print pla 1.75mm, wholesale pla filament, pla oem, guangzhou 3d filament, guangzhou pla filament',
    'pla-plus': 'pla plus filament, pla+ filament 1.75mm, tough pla plus wholesale OEM',
    'pla-matte': 'matte pla filament, matte pla 1.75mm, low glare pla wholesale OEM',
    'pla-silk': 'silk pla filament, silk pla, shiny pla filament, metallic silk pla, silk pla wholesale OEM, buy silk pla',
    'pla-wood': 'pla wood filament, woodfill pla, wood pla filament 1.75mm, rosewood pla wholesale OEM',
    abs: 'abs filament, abs filament 1.75mm, abs filament wholesale, heat resistant filament, buy abs filament OEM',
    asa: 'asa filament, asa filament 1.75mm, outdoor filament uv resistant, weather resistant filament wholesale OEM',
    'tpu-95a': 'tpu 95a filament, tpu filament, tpu 85a vs 95a, tpu 3d printer filament, flexible filament 95a, wholesale OEM',
    'tpu-85a': 'tpu 85a filament, tpu filament, tpu 85a vs 95a, soft tpu filament, tpu 3d printer filament, wholesale OEM',
    'tpu-90a': 'tpu 90a filament, flexible filament 90a, tpu 90a wholesale OEM',
    'tpu-98a': 'tpu 98a filament, firm tpu filament, tpu 98a wholesale OEM',
    'tpu-72d': 'tpu 72d filament, semi rigid tpu, tpu 72d wholesale OEM',
    'cf-pla': 'cf pla filament, carbon fiber pla, pla carbon fiber 1.75mm, stiff pla cf wholesale OEM',
    'cf-petg': 'cf petg filament, carbon fiber petg, petg carbon fiber 1.75mm, reinforced petg filament wholesale OEM',
    'cf-asa': 'cf asa filament, carbon fiber asa, outdoor cf asa wholesale OEM',
    'cf-abs': 'cf abs filament, carbon fiber abs, abs cf wholesale OEM',
    'gf-petg': 'gf petg filament, glass fiber petg, fiberglass petg wholesale OEM',
    pc: 'pc filament, polycarbonate filament 1.75mm, high heat pc filament wholesale OEM',
    'petg-esd': 'petg esd filament, esd safe filament, antistatic petg wholesale OEM',
    pha: 'pha filament, pha 3d printing filament 1.75mm, bio-based filament, biodegradable filament, marine degradable filament, compostable 3d filament wholesale OEM',
  };

  const CATEGORY_IMAGE = {
    petg: 'petg filament suppliers wholesale OEM matte transparent shiny pctg 1.75mm',
    pla: 'pla filament for 3d printer wholesale OEM pla-plus matte silk wood 1.75mm',
    abs: 'abs asa filament wholesale heat outdoor uv OEM 1.75mm',
    flexible: 'tpu filament 85a vs 95a wholesale flexible tpu 72d 90a 98a OEM',
    engineering: 'carbon fiber filament cf pla petg asa abs gf petg pc petg-esd wholesale OEM',
    biomaterial: 'pha filament bio-based biodegradable marine compostable 3d printing wholesale OEM',
  };

  const KNOWS_ABOUT = {
    en: [
      '3D printer filament manufacturing',
      'PLA PETG ABS TPU wholesale',
      'OEM private label filament',
      'Carbon fiber engineering filament',
      'Guangzhou 3D filament',
      'B2B filament export China',
      BRAND_PHRASE,
    ],
    th: ['การผลิตเส้นพลาสติก 3D', 'PLA PETG ABS TPU ขายส่ง', 'OEM ฟิแลament', '3d printer filament', BRAND_PHRASE],
    ja: ['3Dプリンターフィラメント製造', 'PLA PETG ABS TPU 卸売', 'OEMフィラメント', '3d printer filament', BRAND_PHRASE],
    ru: ['производство филамента 3D', 'PLA PETG ABS TPU оптом', 'OEM филамент', '3d printer filament', BRAND_PHRASE],
    id: ['manufaktur filamen 3D', 'PLA PETG ABS TPU grosir', 'filamen OEM', '3d printer filament', BRAND_PHRASE],
    vi: ['sản xuất sợi in 3D', 'PLA PETG ABS TPU bán sỉ', 'sợi in OEM', '3d printer filament', BRAND_PHRASE],
    zh: ['3D打印耗材制造', 'PLA PETG ABS TPU批发', 'OEM贴牌耗材', '碳纤维工程耗材', BRAND_PHRASE],
    ko: ['3D 프린터 필라멘트 제조', 'PLA PETG ABS TPU 도매', 'OEM 필라멘트', '3d printer filament', BRAND_PHRASE],
    'pt-BR': ['fabricação filamento 3D', 'PLA PETG ABS TPU atacado', 'filamento OEM', '3d printer filament', BRAND_PHRASE],
    es: ['fabricación filamento 3D', 'PLA PETG ABS TPU mayorista', 'filamento OEM', '3d printer filament', BRAND_PHRASE],
    ar: ['تصنيع خيوط 3D', 'PLA PETG ABS TPU بالجملة', 'خيوط OEM', '3d printer filament', BRAND_PHRASE],
    'zh-TW': ['3D列印耗材製造', 'PLA PETG ABS TPU批發', 'OEM貼牌耗材', '碳纖維工程耗材', BRAND_PHRASE],
    de: ['3D-Druckfilament Herstellung', 'PLA PETG ABS TPU Großhandel', 'OEM Filament', '3d printer filament', BRAND_PHRASE],
    fr: ['fabrication filament 3D', 'PLA PETG ABS TPU grossiste', 'filament OEM', '3d printer filament', BRAND_PHRASE],
    hi: ['3D फिलामेंट निर्माण', 'PLA PETG ABS TPU थोक', 'OEM फिलामेंट', '3d printer filament', BRAND_PHRASE],
  };

  /** 品类页吃采购主词；SKU 页不要再用这套 title */
  const CATEGORY_LANDING = {
    pla: {
      title: 'PLA Filament for 3D Printer | Wholesale 1.75 & 2.85 mm ±0.03 | QSENCE',
      h1: 'PLA Filament for 3D Printers — Wholesale & OEM',
      intro: 'PLA filament for 3D printers from Foshan, next to Guangzhou. A Guangzhou 3D filament search orders FOB Foshan. 1.75 mm, ±0.03 mm. MOQ 50 kg.',
    },
    petg: {
      title: 'PETG Filament Suppliers | Wholesale OEM 1.75 & 2.85 mm ±0.03 | QSENCE',
      h1: 'PETG Filament Suppliers — Wholesale & OEM',
      intro: 'PETG filament suppliers from Foshan, next to Guangzhou. A Guangzhou PETG filament search orders FOB Foshan. 1.75 mm, ±0.03 mm. MOQ 50 kg.',
    },
    abs: {
      title: 'ABS & ASA Filament Wholesale | Heat & Outdoor UV OEM | QSENCE',
      h1: 'Wholesale ABS & ASA Filament',
      intro: 'Heat-resistant ABS and outdoor UV ASA from Foshan, next to Guangzhou. 1.75 mm ±0.03 mm, OEM, MOQ 50 kg. FOB Foshan.',
    },
    flexible: {
      title: 'TPU 85A vs 95A Filament | Wholesale Flexible TPU OEM | QSENCE',
      h1: 'TPU Filament Wholesale — 85A, 95A & More',
      intro: 'Flexible TPU wholesale — TPU 85A vs 95A. Foshan factory next to Guangzhou, 1.75 mm ±0.03 mm, MOQ 50 kg. FOB Foshan.',
    },
    engineering: {
      title: 'Carbon Fiber Filament Wholesale | CF PETG CF PLA OEM | QSENCE',
      h1: 'Engineering & Carbon Fiber Filament Wholesale',
      intro: 'CF PLA, CF PETG, CF ASA and PC from Foshan, next to Guangzhou. MOQ 50 kg. FOB Foshan.',
    },
    biomaterial: {
      title: 'PHA Bio Filament Wholesale | Compostable OEM | QSENCE',
      h1: 'Wholesale PHA Bio Filament',
      intro: 'Bio-based PHA filament from Foshan, next to Guangzhou. 1.75 mm, private label. FOB Foshan.',
    },
  };

  /** SKU 页 title（不含 Manufacturer，避免和品类页抢词） */
  const PRODUCT_PAGE_TITLE = {
    pla: 'PLA Filament 1.75mm Specs | 3D Printer PLA OEM | Foshan',
    'pla-plus': 'PLA+ Filament 1.75mm | Tougher PLA OEM',
    'pla-matte': 'Matte PLA Filament 1.75mm | Low-Glare OEM',
    'pla-silk': 'Silk PLA Filament 1.75mm | Display OEM',
    'pla-wood': 'Wood PLA Filament 1.75mm | Woodfill OEM',
    petg: 'PETG Filament 1.75mm Specs | Tough OEM | Foshan',
    'matte-petg': 'Matte PETG Filament 1.75mm | Low-Glare OEM',
    'petg-trans': 'Transparent PETG Filament | Lighting OEM',
    'petg-shiny': 'Shiny PETG Filament | Gloss Tint OEM',
    pctg: 'PCTG Filament 1.75mm | Chemical-Resistant OEM',
    abs: 'ABS Filament 1.75mm | Heat-Resistant OEM',
    asa: 'ASA Filament 1.75mm | Outdoor UV OEM',
    'tpu-95a': 'TPU 95A vs 85A Filament | Firmer Flex OEM',
    'tpu-85a': 'TPU 85A vs 95A Filament | Softer Damping OEM',
    'tpu-90a': 'TPU 90A Filament | Balanced Flex OEM',
    'tpu-98a': 'TPU 98A Filament | Firm Wear OEM',
    'tpu-72d': 'TPU 72D vs 95A Filament | Semi-Rigid Snap OEM',
    'cf-pla': 'CF PLA Filament | Carbon Fiber Jigs OEM',
    'cf-petg': 'CF PETG Filament | Carbon Fiber Fixtures OEM',
    'cf-asa': 'CF ASA Filament | Outdoor Carbon Fiber OEM',
    'cf-abs': 'CF ABS Filament | Rigid Carbon Fiber OEM',
    'gf-petg': 'GF PETG Filament | Glass Fiber OEM',
    pc: 'PC Filament 1.75mm | High-Heat Polycarbonate OEM',
    'petg-esd': 'PETG-ESD Filament | Electronics Fixtures OEM',
    pha: 'PHA Filament 1.75mm | Bio-Based Compostable OEM',
  };

  function categoryLanding(catId) {
    const id = String(catId || '');
    if (CATEGORY_LANDING[id]) return CATEGORY_LANDING[id];
    const label = id.replace(/-/g, ' ').toUpperCase();
    return {
      title: `Wholesale ${label} Filament Manufacturer | Qianshuo`,
      h1: `Wholesale ${label} Filament Manufacturer`,
      intro: `China source-factory ${label} filament wholesale and OEM. 1.75 mm ±0.03 mm, MOQ 50 kg, FOB Foshan.`,
    };
  }

  const PRODUCT_PAGE_TITLE_ZH = {
    pla: 'PLA丝 1.75mm | 3D打印PLA耗材 OEM',
    petg: 'PETG线材 1.75mm | PETG供应商 OEM',
    'tpu-85a': 'TPU 85A | 与 95A 对比柔性减震 OEM',
    'tpu-95a': 'TPU 95A | 与 85A 对比柔性密封 OEM',
  };

  function productPageTitle(productId, fallbackName, lang) {
    const lk = langKey(lang);
    if ((lk === 'zh' || lk === 'zh-TW') && PRODUCT_PAGE_TITLE_ZH[productId]) {
      return PRODUCT_PAGE_TITLE_ZH[productId];
    }
    return PRODUCT_PAGE_TITLE[productId] || `${fallbackName || productId} 3D Printer Filament | Specs OEM`;
  }

  function langKey(lang) {
    if (lang && CORE[lang]) return lang;
    if (lang === 'zh-TW') return 'zh-TW';
    if (lang && lang.startsWith('zh')) return 'zh';
    if (lang && lang.startsWith('pt')) return 'pt-BR';
    return 'en';
  }

  function pick(map, lang) {
    const lk = langKey(lang);
    return map[lk] || map.en || '';
  }

  function join(...parts) {
    const seen = new Set();
    const out = [];
    parts
      .filter(Boolean)
      .join(', ')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((token) => {
        const key = token.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        out.push(token);
      });
    return out.join(', ');
  }

  /** 保证品牌词始终在末尾，不被截断丢掉 */
  function withBrand(kw, maxLen) {
    const limit = maxLen || 480;
    let base = String(kw || '');
    base = base.replace(/,?\s*(?:QSENCE|Qianshuo) 3D Printer Filament/gi, '').trim();
    base = base.replace(/,?\s*$/, '');
    const brand = BRAND_PHRASE;
    const room = Math.max(40, limit - brand.length - 2);
    if (base.length > room) {
      base = base.slice(0, room).replace(/,\s*[^,]*$/, '').trim();
    }
    return join(base, brand);
  }

  function forPage(page, lang) {
    return withBrand(join(CORE[langKey(lang)], pick(PAGES[page] || {}, lang), BRAND_TAIL));
  }

  function forCategory(catId, lang) {
    const cat = CATEGORIES[catId] || {};
    return withBrand(join(pick(cat, lang), CORE[langKey(lang)], pick(PAGES.products, lang), BRAND_TAIL));
  }

  function forProduct(productId, productName, catId, lang) {
    const prod = PRODUCTS[productId] || `${productName} 3d printer filament ${productName} oem specs`;
    return withBrand(join(prod, productName, CORE[langKey(lang)], BRAND_TAIL));
  }

  function forBlogArticle(title, productId, lang) {
    const prod = productId ? (PRODUCTS[productId] || `${productId} filament`) : '';
    return withBrand(join(title, prod, pick(PAGES.blog, lang), CORE[langKey(lang)], BRAND_TAIL));
  }

  function productImageAlt(productId, productName) {
    const id = String(productId || '');
    if (id.startsWith('cat-')) {
      const catId = id.slice(4);
      const catKw = CATEGORY_IMAGE[catId] || '3d printer filament catalog';
      return `${productName || catId} category — ${catKw}, Foshan factory next to Guangzhou, spool samples, FOB Foshan OEM B2B, ${BRAND_TAIL}`;
    }
    const name = productName || id.replace(/-/g, ' ');
    const kw = PRODUCTS[id] || `${name} 3d printer filament`;
    return `${name} 1.75mm filament spool — ${kw}, Foshan source factory OEM wholesale, ${BRAND_TAIL}`;
  }

  function productImageCaption(productId, productName) {
    const id = String(productId || '');
    const name = productName || id.replace(/-/g, ' ');
    const kw = PRODUCTS[id] || `${name} 3d printer filament`;
    return `${name} — ${kw} | ${BRAND_PHRASE} Foshan China FOB`;
  }

  function blogImageAlt(title, productId) {
    const prod = productId ? (PRODUCTS[productId] || `${productId} filament`) : '3d printer filament guide';
    const head = title || '3D printing filament guide';
    return `${head} — ${prod}, OEM wholesale buying guide Foshan, ${BRAND_TAIL}`;
  }

  function logoAlt() {
    return `Qianshuo logo — 3D printer filament manufacturer PLA PETG ABS TPU carbon fiber wholesale OEM B2B, ${BRAND_TAIL}`;
  }

  function faviconAlt() {
    return `Qianshuo favicon — 3D printer filament brand icon PLA PETG wholesale OEM, ${BRAND_TAIL}`;
  }

  function contactQrAlt(channel) {
    const ch = String(channel || 'contact').replace(/^\w/, (c) => c.toUpperCase());
    return `${ch} QR code — contact ${BRAND_PHRASE} wholesale OEM factory Foshan China, ${BRAND_TAIL}`;
  }

  function colorSwatchAlt(colorName, productName) {
    const color = String(colorName || 'color').trim();
    const prod = productName ? `${productName} ` : '';
    return `${prod}${color} 3D printer filament color swatch — 1.75mm FDM wholesale OEM, ${BRAND_TAIL}`;
  }

  function imageObjectMeta(opts) {
    const o = opts || {};
    return {
      '@type': 'ImageObject',
      contentUrl: o.url,
      url: o.url,
      name: o.name || o.alt,
      description: o.description || o.alt,
      caption: o.caption || o.alt,
      keywords: o.keywords || '',
      creditText: 'Qianshuo',
      copyrightNotice: '© Qianshuo',
      acquireLicensePage: 'https://qs3dprinterfilament.com/#contact',
      creator: { '@type': 'Organization', name: 'Qianshuo' },
    };
  }

  function knowsAbout(lang) {
    return KNOWS_ABOUT[langKey(lang)] || KNOWS_ABOUT.en;
  }

  return {
    forPage,
    forCategory,
    forProduct,
    forBlogArticle,
    categoryLanding,
    productPageTitle,
    productImageAlt,
    productImageCaption,
    blogImageAlt,
    logoAlt,
    faviconAlt,
    contactQrAlt,
    colorSwatchAlt,
    imageObjectMeta,
    knowsAbout,
    withBrand,
    BRAND_PHRASE,
    CORE,
    PAGES,
    CATEGORIES,
    PRODUCTS,
    CATEGORY_LANDING,
    PRODUCT_PAGE_TITLE,
    BRAND_TAIL,
    langKey,
  };
})();
