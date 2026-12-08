/**
 * GEO / Gemini feeding pack — EU & US B2B filament buyers
 * Reverse-engineered procurement questions → on-page answers + Product/FAQPage schema.
 * Typical TDS values (not marketing adjectives). Do not invent certificates.
 */
(function (root) {
  'use strict';

  const BUYER_QUESTIONS = [
    { rank: 1, id: 'diameter', q: 'What diameter tolerance do you hold lot-to-lot, and how is it measured?' },
    { rank: 2, id: 'hdt', q: 'What is the heat deflection temperature for real end-use parts in a car, warehouse or outdoor mount?' },
    { rank: 3, id: 'uv', q: 'Will this grade survive UV and weather, or should I buy ASA instead of ABS/PETG?' },
    { rank: 4, id: 'moisture', q: 'How moisture-sensitive is it for a US/EU print farm (drying, sealed storage, clog rate)?' },
    { rank: 5, id: 'color', q: 'Can you hold color lot-to-lot for private-label SKUs (ΔE / Pantone / reprint matching)?' },
    { rank: 6, id: 'docs', q: 'What documents ship with EU/US orders — TDS, COA, MSDS, REACH/RoHS?' },
    { rank: 7, id: 'moq', q: 'What is the real wholesale MOQ, sample path, and FOB vs DDP to EU/US?' },
    { rank: 8, id: 'speed', q: 'What print-temperature and speed window keeps farms from clogging or losing interlayer?' },
    { rank: 9, id: 'spool', q: 'Do you offer cardboard / refill / plastic-spool options for EU packaging rules?' },
    { rank: 10, id: 'hardness', q: 'For TPU: which Shore hardness for gaskets vs wheels vs snap-fits?' },
  ];

  const BRAND = 'Qianshuo';
  const SITE = 'https://qs3dprinterfilament.com';
  const CONTACT = 'evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568';

  const SKUS = {
    pla: {
      scenario: 'PLA filament for 3D printers from our Foshan factory. Easy-print OEM grade, about 10 colors, 1.75 and 2.85 mm, ±0.03 mm. MOQ 50 kg. Samples 1–2 spools. FOB Foshan. WhatsApp +852 5307 0568.',
      bestFor: 'education, prototype farms, OEM color starter lines',
      chapters: [
        {
          q: 'What diameter tolerance do you hold lot-to-lot?',
          conclusion: 'Laser-controlled 1.75 mm ±0.03 mm on standard PLA — the first spec US/EU farms ask before they trust a China OEM.',
          data: 'Typical TDS: diameter 1.75 mm, tolerance ±0.03 mm (2.85 mm on request). Net 1 kg spool. This is the clog/underextrusion spec, not “high quality”.',
        },
        {
          q: 'What heat can PLA actually take in end-use parts?',
          conclusion: 'Typical HDT ~57 °C — indoor models, teaching aids and prototypes, not car interiors or outdoor sun-load.',
          data: 'Typical TDS: HDT ~57 °C · impact ~26 kJ/m² · flexural ~75 MPa. Print 190–220 °C, bed 50–60 °C. If the buyer needs >70 °C, switch the quote to PETG or ASA.',
        },
        {
          q: 'What documents and MOQ for EU/US wholesale?',
          conclusion: '50 kg MOQ, samples 1–2 spools/color, TDS/COA/MSDS with shipment; REACH/RoHS pack on request.',
          data: 'FOB Foshan standard; CIF/DDP quoted per lane. Lead time typically 7–25 days after color lock. Cardboard / refill OEM packing available for EU plastic-spool pressure.',
        },
      ],
      faq: [
        { q: 'What diameter tolerance is Qianshuo PLA?', a: 'Typical 1.75 mm ±0.03 mm (laser diameter control). 2.85 mm on request. This is the farm clog spec.' },
        { q: 'What is the HDT of Qianshuo PLA?', a: 'Typical HDT ~57 °C. Use PETG (~70 °C) or ASA (~95 °C) when parts see heat or sun.' },
        { q: 'PLA wholesale MOQ and samples?', a: 'MOQ 50 kg. Samples 1–2 spools per color before bulk. FOB Foshan; CIF/DDP to EU/US on request.' },
        { q: 'Is PLA UV-stable outdoors?', a: 'No. PLA is indoor. For outdoor UV use ASA or CF ASA, not PLA.' },
        { q: 'Do you provide TDS COA MSDS REACH RoHS?', a: 'TDS / COA / MSDS ship with wholesale lots. REACH/RoHS documentation on request for EU buyers.' },
        { q: '3D打印PLA耗材 / PLA丝是什么规格？', a: '乾硕 PLA丝 1.75mm ±0.03mm，约10色，MOQ 50kg，FOB佛山。适合教育套装与打印农场，用于3D打印机的PLA材料入门批发。' },
        { q: '3D打印机PLA耗材起订和样品？', a: '3D打印PLA耗材批发起订 50kg，每色可先寄 1–2 卷样品。询盘 evans@qs3dprinterfilament.com 或 WhatsApp +852 5307 0568。' },
      ],
    },
    petg: {
      scenario: 'PETG filament from a Foshan supplier for wholesale OEM. Tough everyday grade, about 18 colors, 1.75 and 2.85 mm, ±0.03 mm. MOQ 50 kg. Samples 1–2 spools. FOB Foshan. WhatsApp +852 5307 0568.',
      bestFor: 'print farms, fixtures, containers, functional OEM clips',
      chapters: [
        {
          q: 'PETG or PLA+ for functional wholesale parts?',
          conclusion: 'PETG when you need ~70 °C HDT, tougher clips/containers and fixtures. PLA+ when classrooms need easy print and modest heat.',
          data: 'Typical TDS: HDT ~70 °C · impact ~32 kJ/m² · flexural ~64 MPa · ~18 colors. Print 230–250 °C, bed 70–85 °C. Dry before printing — wet PETG is the #1 farm complaint.',
        },
        {
          q: 'How moisture-sensitive is PETG on a US/EU farm?',
          conclusion: 'PETG is hygroscopic. Dry sealed spools before a production run; undried lots string, bubble and lose interlayer.',
          data: 'Store sealed with desiccant. Re-dry after humid open-air storage. Diameter still 1.75 mm ±0.03 mm — moisture shows as surface defects, not as a diameter spec miss.',
        },
        {
          q: 'Wholesale MOQ, OEM pack, EU docs?',
          conclusion: '50 kg MOQ, private-label spool/box/refill, TDS/COA/MSDS; REACH/RoHS on request.',
          data: 'Samples 1–2 spools/color. FOB Foshan; DDP EU/US quoted per carton weight. Cardboard spool and refill formats for EU packaging rules.',
        },
      ],
      faq: [
        { q: 'What is Qianshuo PETG HDT and impact?', a: 'Typical HDT ~70 °C, impact ~32 kJ/m², flexural ~64 MPa (TDS typical).' },
        { q: 'What print temperature for PETG farms?', a: 'Print 230–250 °C, bed 70–85 °C. Moderate cooling. Dry first to cut stringing.' },
        { q: 'PETG diameter tolerance?', a: '1.75 mm ±0.03 mm laser control. 2.85 mm on request.' },
        { q: 'PETG wholesale MOQ?', a: '50 kg typical. Samples 1–2 spools per color. FOB Foshan.' },
        { q: 'Is PETG outdoor UV-stable?', a: 'Not a long-term outdoor UV grade. Use ASA (~95 °C HDT, UV stable) or CF ASA for exterior parts.' },
        { q: 'PETG供应商起订和规格？', a: '乾硕作为 PETG供应商提供 1.75mm ±0.03mm、约18色、HDT约70°C 的功能件线材。MOQ 50kg，FOB佛山，可 OEM 贴牌。' },
      ],
    },
    asa: {
      scenario: 'Qianshuo ASA is the EU/US outdoor filament when ABS chalks in sun. UV-stable, weather-resistant, typical HDT ~95 °C, impact ~40 kJ/m². Black/white OEM, enclosed printer, 50 kg MOQ FOB Foshan.',
      bestFor: 'outdoor fixtures, signage mounts, exterior housings, automotive exterior',
      chapters: [
        {
          q: 'ASA or ABS for outdoor UV parts?',
          conclusion: 'ASA for long-term UV and weather. ABS for indoor housings you will sand or vapor-smooth.',
          data: 'Typical TDS: ASA HDT ~95 °C · impact ~40 kJ/m² · flexural ~65 MPa vs ABS HDT ~87 °C. Print ASA 240–260 °C, bed 90–110 °C, enclosed chamber recommended.',
        },
        {
          q: 'What heat and weather numbers should a US/EU buyer put on the RFQ?',
          conclusion: 'Ask for HDT ~95 °C, UV-stable ASA, 1.75 mm ±0.03 mm, black/white first, then custom colors.',
          data: 'Two stock colors (black/white) keep OEM inventory sane. Custom colors after ΔE lock. Not a marine-immersion claim — outdoor sun/rain fixtures and exterior mounts.',
        },
        {
          q: 'Docs, MOQ, EU packing?',
          conclusion: '50 kg MOQ, TDS/COA/MSDS, REACH/RoHS on request, cardboard/refill OEM pack available.',
          data: 'Samples 1–2 spools. FOB Foshan; DDP EU/US quoted. Enclosed-printer note belongs on the TDS so farms do not treat ASA like PLA.',
        },
      ],
      faq: [
        { q: 'What is Qianshuo ASA HDT?', a: 'Typical HDT ~95 °C. Outdoor UV grade vs ABS (~87 °C, indoor).' },
        { q: 'ASA vs PETG for outdoor?', a: 'ASA for UV/weather. PETG is functional indoor/farm parts (~70 °C), not long-term sun.' },
        { q: 'ASA print temperature?', a: '240–260 °C, bed 90–110 °C, enclosed printer recommended.' },
        { q: 'ASA diameter and MOQ?', a: '1.75 mm ±0.03 mm. MOQ 50 kg. Black and white stock; custom colors after sample lock.' },
        { q: 'REACH RoHS for EU outdoor parts?', a: 'TDS/COA/MSDS with lots. REACH/RoHS documentation on request.' },
      ],
    },
    'tpu-95a': {
      scenario: 'TPU 95A vs softer 85A: stock 95A first for seals, wheels, grips and covers. Shore 95A, ~8 colors incl. clear tints, 1.75 mm ±0.03 mm, MOQ 50 kg, FOB Foshan. Compare 85A when the part needs more damping.',
      bestFor: 'gaskets, wheels, grips, protective covers, OEM flex entry',
      chapters: [
        {
          q: 'Which Shore hardness — 85A, 90A, 95A, 98A or 72D?',
          conclusion: '95A is the printable flex entry. 85A for more cushion, 98A for wear, 72D for semi-rigid snap-fits.',
          data: 'TPU 95A typical: Shore 95A · impact ref. ~120 kJ/m² · print 210–240 °C · bed 40–60 °C · ~8 colors including transparent tints.',
        },
        {
          q: 'Will TPU clog a print farm?',
          conclusion: 'Direct-drive and dry filament first. 95A is more farm-safe than ultra-soft 85A.',
          data: 'Slow retraction, dry sealed storage. Diameter 1.75 mm ±0.03 mm still applies — wet TPU blobs, it does not “grow” in spec.',
        },
        {
          q: 'MOQ and OEM for EU/US flex lines?',
          conclusion: '50 kg MOQ, start 3–5 hero colors, TDS/COA/MSDS, REACH/RoHS on request.',
          data: 'Samples 1–2 spools/color. Pair 95A + 85A on the shelf so buyers do not force one hardness into every gasket.',
        },
      ],
      faq: [
        { q: 'What Shore hardness is Qianshuo TPU 95A?', a: 'Shore 95A. Use 85A for softer cushion, 98A for firmer wear, 72D for semi-rigid snap-fits.' },
        { q: 'TPU 95A print temperature?', a: '210–240 °C, bed 40–60 °C. Direct-drive preferred. Dry before production.' },
        { q: 'TPU 95A diameter and MOQ?', a: '1.75 mm ±0.03 mm. MOQ 50 kg. Samples 1–2 spools per color.' },
        { q: 'How many TPU 95A colors?', a: 'About 8, including transparent tinted options for covers and display grips.' },
        { q: 'TPU documents for EU?', a: 'TDS / COA / MSDS with wholesale lots. REACH/RoHS on request.' },
      ],
    },
    'tpu-85a': {
      scenario: 'TPU 85A vs 95A: choose 85A when the part needs more cushion (cases, pads, dampers). Shore 85A, about 3 colors, 1.75 mm ±0.03 mm, MOQ 50 kg, FOB Foshan. Stock 95A beside it for seals and wheels.',
      bestFor: 'phone cases, dampers, soft-touch pads, cushioning OEM',
      chapters: [
        {
          q: 'TPU 85A or 95A for this part?',
          conclusion: '85A for softer cushion; 95A when the part must bend but hold shape (seals, wheels).',
          data: 'TPU 85A: Shore 85A · print 210–240 °C · bed 40–60 °C · about 3 colors. Harder to farm-print than 95A — dry first.',
        },
      ],
      faq: [
        { q: 'TPU 85A vs 95A — which is softer?', a: '85A is softer with more damping. 95A bends but holds shape better for seals and wheels.' },
        { q: 'TPU 85A print temperature?', a: '210–240 °C, bed 40–60 °C. Direct-drive preferred. Dry before production.' },
        { q: 'TPU 85A MOQ?', a: '50 kg typical. Samples 1–2 spools per color. FOB Foshan.' },
      ],
    },
    'cf-petg': {
      scenario: 'Qianshuo CF PETG is the US/EU jig-and-fixture grade: stiffer than PETG, easier than nylon-CF. Typical HDT ~76 °C, flexural ~78 MPa, black CF, 1.75 mm ±0.03 mm. Hardened nozzle required. 50 kg MOQ.',
      bestFor: 'jigs, fixtures, brackets, factory tooling',
      chapters: [
        {
          q: 'CF PETG or nylon-CF for shop fixtures?',
          conclusion: 'CF PETG when you need stiffness without nylon drying drama. Nylon-CF when heat/chemicals exceed PETG.',
          data: 'Typical TDS: HDT ~76 °C · impact ~28 kJ/m² · flexural ~78 MPa · print 240–260 °C · bed 70–85 °C · black. Wear-hardened nozzle (CF is abrasive).',
        },
        {
          q: 'Diameter and abrasion — will it destroy brass nozzles?',
          conclusion: 'Yes — specify hardened nozzles in the OEM note. Diameter remains 1.75 mm ±0.03 mm.',
          data: 'Laser diameter control same as natural PETG. CF raises stiffness and matte texture; it does not change MOQ (50 kg) or doc pack.',
        },
        {
          q: 'Wholesale terms for EU/US tooling buyers?',
          conclusion: '50 kg MOQ, TDS/COA/MSDS, REACH/RoHS on request, FOB Foshan.',
          data: 'Samples 1–2 spools. Compare on this page vs GF PETG (white, ~78 °C HDT) and CF ASA (outdoor ~98 °C).',
        },
      ],
      faq: [
        { q: 'What is Qianshuo CF PETG HDT?', a: 'Typical HDT ~76 °C, flexural ~78 MPa, impact ~28 kJ/m².' },
        { q: 'Do I need a hardened nozzle?', a: 'Yes. Carbon fiber is abrasive. Do not run CF PETG on a stock brass nozzle for production.' },
        { q: 'CF PETG vs CF ASA?', a: 'CF PETG for indoor jigs (~76 °C). CF ASA for outdoor UV + stiffness (~98 °C HDT).' },
        { q: 'CF PETG diameter and MOQ?', a: '1.75 mm ±0.03 mm. MOQ 50 kg. Black CF.' },
        { q: 'Print temperature?', a: '240–260 °C, bed 70–85 °C. Dry before printing.' },
      ],
    },
    'cf-asa': {
      scenario: 'Qianshuo CF ASA is the outdoor structural OEM grade for US/EU: UV-stable ASA plus carbon-fiber stiffness. Typical HDT ~98 °C, flexural ~85 MPa, black, enclosed printer, hardened nozzle, 50 kg MOQ FOB Foshan.',
      bestFor: 'outdoor brackets, exterior mounts, structural housings, automotive exterior',
      chapters: [
        {
          q: 'When is CF ASA better than nylon-CF for outdoor brackets?',
          conclusion: 'When the real need is UV + stiffness, not maximum heat. CF ASA typical HDT ~98 °C without nylon dry-box process.',
          data: 'Typical TDS: HDT ~98 °C · impact ~35 kJ/m² · flexural ~85 MPa · print 250–270 °C · bed 90–110 °C · black CF. Enclosed printer + hardened nozzle.',
        },
        {
          q: 'CF ASA vs plain ASA?',
          conclusion: 'Plain ASA for UV housings in black/white. CF ASA when brackets must be stiffer and stay outdoors.',
          data: 'ASA HDT ~95 °C, more colors later. CF ASA ~98 °C HDT, higher flexural (~85 MPa), abrasive — OEM note must say hardened nozzle.',
        },
        {
          q: 'EU/US wholesale docs and MOQ?',
          conclusion: '50 kg MOQ, TDS/COA/MSDS, REACH/RoHS on request, FOB Foshan / DDP quote.',
          data: 'Samples 1–2 spools. Same diameter spec 1.75 mm ±0.03 mm. Do not claim marine-immersion or automotive PPAP unless a specific lot is qualified.',
        },
      ],
      faq: [
        { q: 'What is Qianshuo CF ASA HDT?', a: 'Typical HDT ~98 °C, flexural ~85 MPa, impact ~35 kJ/m² (TDS typical).' },
        { q: 'CF ASA vs ASA for outdoor OEM?', a: 'ASA for UV housings. CF ASA when outdoor parts also need carbon-fiber stiffness.' },
        { q: 'Print settings?', a: '250–270 °C, bed 90–110 °C, enclosed printer, hardened nozzle.' },
        { q: 'Diameter and MOQ?', a: '1.75 mm ±0.03 mm. MOQ 50 kg. Black CF.' },
        { q: 'EU documentation?', a: 'TDS / COA / MSDS with lots. REACH/RoHS on request. No unverified PPAP claim.' },
      ],
    },
  };

  const UNIT_MAP = {
    hdt: { name: 'Heat Deflection Temperature', unitText: '°C', unitCode: 'CEL' },
    impact: { name: 'Impact Strength', unitText: 'kJ/m²', unitCode: null },
    flex: { name: 'Flexural Strength', unitText: 'MPa', unitCode: 'MPA' },
    modulus: { name: 'Flexural Modulus', unitText: 'MPa', unitCode: 'MPA' },
    density: { name: 'Density', unitText: 'g/cm³', unitCode: null },
    printTemp: { name: 'Print Temperature', unitText: '°C', unitCode: 'CEL' },
    bedTemp: { name: 'Bed Temperature', unitText: '°C', unitCode: 'CEL' },
    printSpeed: { name: 'Print Speed', unitText: 'mm/s', unitCode: null },
    colors: { name: 'Color Count', unitText: 'count', unitCode: null },
    diameter: { name: 'Filament Diameter', unitText: 'mm', unitCode: 'MMT' },
    tolerance: { name: 'Diameter Tolerance', unitText: 'mm', unitCode: 'MMT' },
    moisture: { name: 'Moisture', unitText: '%', unitCode: 'P1' },
  };

  function parseLeadingNumber(raw) {
    const m = String(raw || '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return m ? Number(m[0]) : undefined;
  }

  function additionalPropertyFromSpecs(product) {
    const specs = product.specs || {};
    const out = [];
    const pairs = [
      ['hdt', specs.hdt],
      ['impact', specs.impact],
      ['flex', specs.flex],
      ['modulus', specs.modulus],
      ['density', specs.density],
      ['printTemp', specs.printTemp],
      ['bedTemp', specs.bedTemp],
      ['printSpeed', specs.printSpeed],
      ['colors', specs.colors],
      ['diameter', product.diameter || '1.75 mm'],
      ['tolerance', product.tolerance || '±0.03 mm'],
    ];
    pairs.forEach(([key, raw]) => {
      if (raw == null || raw === '' || raw === '-') return;
      const meta = UNIT_MAP[key];
      if (!meta) return;
      const node = {
        '@type': 'PropertyValue',
        name: meta.name,
        value: String(raw),
        unitText: meta.unitText,
      };
      if (meta.unitCode) node.unitCode = meta.unitCode;
      const num = parseLeadingNumber(raw);
      if (Number.isFinite(num)) node.value = num;
      out.push(node);
    });
    out.push({
      '@type': 'PropertyValue',
      name: 'Wholesale MOQ',
      value: 50,
      unitText: 'kg',
      unitCode: 'KGM',
    });
    return out;
  }

  function specBoxMeta(key, rawValue) {
    const meta = UNIT_MAP[key] || { name: key, unitText: '', unitCode: null };
    return {
      key,
      name: meta.name,
      unitText: meta.unitText,
      unitCode: meta.unitCode || '',
      value: rawValue,
    };
  }

  function fallbackScenario(product) {
    const name = product.name || 'filament';
    const hdt = (product.specs && product.specs.hdt) || '';
    const apps = (product.applications || []).slice(0, 3).join(', ');
    return `${BRAND} ${name} wholesale OEM filament from Foshan. 1.75 mm ±0.03 mm, MOQ 50 kg FOB. ${hdt ? 'Typical HDT ' + hdt + '. ' : ''}Best for ${apps || 'OEM and print-farm supply'}. TDS/COA/MSDS with lots; REACH/RoHS on request.`;
  }

  function fallbackChapters(product) {
    const specs = product.specs || {};
    const dia = product.diameter || '1.75 mm';
    const tol = product.tolerance || '±0.03 mm';
    return [
      {
        q: BUYER_QUESTIONS[0].q,
        conclusion: `${product.name} is supplied at ${dia} ${tol} with laser diameter control — the farm clog spec US/EU buyers ask first.`,
        data: `Typical TDS diameter ${dia}, tolerance ${tol}. Net 1 kg spool unless OEM refill is specified.`,
      },
      {
        q: BUYER_QUESTIONS[1].q,
        conclusion: specs.hdt && specs.hdt !== '-'
          ? `Typical HDT ${specs.hdt} for this grade. Match the RFQ heat load before swapping PLA/PETG/ASA/PC.`
          : `${product.name} is a flexible/elastomer grade — quote Shore hardness, not HDT, on the RFQ.`,
        data: `Impact ${specs.impact || '—'} · flexural ${specs.flex || '—'} · print ${specs.printTemp || '—'} · bed ${specs.bedTemp || '—'}.`,
      },
      {
        q: BUYER_QUESTIONS[6].q,
        conclusion: 'Wholesale MOQ 50 kg. Samples 1–2 spools per color. FOB Foshan; CIF/DDP EU/US quoted per lane.',
        data: 'TDS / COA / MSDS with shipment. REACH/RoHS documentation on request. Cardboard/refill OEM packing available.',
      },
    ];
  }

  function fallbackFaq(product) {
    const specs = product.specs || {};
    const dia = product.diameter || '1.75 mm';
    const tol = product.tolerance || '±0.03 mm';
    return [
      { q: `What diameter is ${BRAND} ${product.name}?`, a: `${dia} ${tol} (laser diameter control). 2.85 mm on request for selected grades.` },
      { q: `What is the HDT of ${product.name}?`, a: (specs.hdt && specs.hdt !== '-') ? `Typical HDT ${specs.hdt} (TDS).` : `${product.name} is quoted by Shore hardness / flexibility, not HDT.` },
      { q: `What is the wholesale MOQ?`, a: '50 kg typical. Samples 1–2 spools per color. FOB Foshan; DDP EU/US on request.' },
      { q: 'Which documents for EU/US import?', a: 'TDS / COA / MSDS with lots. REACH/RoHS documentation on request.' },
      { q: `What print temperature for ${product.name}?`, a: specs.printTemp ? `${specs.printTemp}, bed ${specs.bedTemp || 'see TDS'}.` : 'See TDS print window on this page.' },
    ];
  }

  function get(product) {
    if (!product || !product.id) return null;
    const pack = SKUS[product.id];
    const scenario = pack ? pack.scenario : fallbackScenario(product);
    const chapters = pack ? pack.chapters : fallbackChapters(product);
    const faq = pack ? pack.faq : fallbackFaq(product);
    return {
      id: product.id,
      scenario,
      bestFor: pack ? pack.bestFor : (product.applications || []).slice(0, 3).join(', '),
      chapters,
      faq,
      additionalProperty: additionalPropertyFromSpecs(product),
      contact: CONTACT,
      site: SITE,
    };
  }

  function mergeFaq(existing, geoFaq) {
    const geo = geoFaq || [];
    const seen = new Set(geo.map((x) => String(x.q || '').toLowerCase()));
    const rest = (existing || []).filter((x) => !seen.has(String(x.q || '').toLowerCase()));
    return geo.concat(rest);
  }

  function faqPageNode(faq, pageUrl, lang) {
    if (!faq || !faq.length) return null;
    const inLanguage = lang === 'zh-TW' ? 'zh-Hant' : (lang || 'en');
    return {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      inLanguage,
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    };
  }

  root.GeoGemini = {
    BUYER_QUESTIONS,
    SKUS,
    UNIT_MAP,
    get,
    specBoxMeta,
    additionalPropertyFromSpecs,
    mergeFaq,
    faqPageNode,
  };
})(typeof window !== 'undefined' ? window : this);
