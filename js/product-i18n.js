/**
 * Qianshuo · Product i18n
 * Catalog series × languages (en + zh; others fall back to product defaults / en)
 */
const ProductI18n = (function () {
  const COPY = {
    en: {
      petg: {
        tagline: 'Tough · Versatile · Rich colors',
        desc: 'Standard PETG with excellent toughness, interlayer adhesion and a wide color range for everyday functional prints.',
        detail: 'Core PETG for mechanical parts, fixtures, containers and high-volume OEM. Stronger interlayer and higher HDT than PLA+ — dry before printing for best surface.',
        overview: 'Qianshuo PETG is a workhorse functional filament for distributors and OEM brands that need tougher clips, containers and fixtures than PLA can safely deliver. Typical targets: ~70°C HDT, ~32 kJ/m² impact, ~64 MPa flexural strength, ~18 colors, 1.75mm ±0.03mm laser diameter control. Stock PETG when buyers ask for durable everyday engineering parts without jumping to ABS/ASA print complexity.',
        features: ['Tough interlayer', '18 colors', 'OEM ready', '±0.03 mm'],
        applications: ['Functional parts', 'Fixtures & jigs', 'Containers', 'OEM wholesale'],
        specRows: [
          { label: 'Diameter', value: '1.75 mm ±0.03 mm (2.85 mm on request)' },
          { label: 'Net weight', value: '1 kg typical spool' },
          { label: 'HDT', value: '~70 °C' },
          { label: 'Impact strength', value: '~32 kJ/m²' },
          { label: 'Flexural strength', value: '~64 MPa' },
          { label: 'Print temperature', value: '~230–250 °C (tune per printer)' },
          { label: 'Bed temperature', value: '~70–80 °C' },
          { label: 'Drying', value: 'Recommended before print (moisture sensitive)' },
          { label: 'Colors', value: '~18' }
        ],
        printingTips: ['Dry PETG before printing — wet filament causes bubbles, stringing and weak layers.', 'Use moderate cooling; too much fan can hurt interlayer strength.', 'Tune retraction carefully to reduce stringing without under-extrusion.', 'Validate clips and living hinges on your target printer before bulk OEM runs.', 'Store sealed with desiccant; re-dry after long open-air exposure.'],
        faq: [
          { q: 'When should I choose PETG instead of PLA+?', a: 'Choose PETG for higher heat (~70°C HDT), stronger clips/containers and fixtures. Choose PLA+ for easier classroom printing and lower odor when heat demand is modest.' },
          { q: 'What is the wholesale MOQ?', a: 'Typical filament MOQ is 50 kg. Samples 1–2 spools per color; bulk lead time often 7–25 days depending on quantity and OEM packing.' },
          { q: 'Do you support private label?', a: 'Yes — spooled, spool-less and refill formats with custom labels/boxes. Start with 3–5 hero colors to control inventory.' }
        ],
      },
      'matte-petg': { tagline: 'Matte finish · Low glare', desc: 'Matte PETG with a low-glare surface and stable extrusion — ideal for display parts and clean functional shells.', features: ['Matte', 'Low glare', 'Tough'], applications: ['Display models', 'Enclosures', 'Functional shells', 'OEM parts'] },
      'petg-trans': { tagline: 'Clear & tinted · Light transmission', desc: 'Transparent and tinted PETG for lampshades, covers and parts that need light transmission or a glass-like look.', features: ['Transparent', 'Tinted options', 'UV stable'], applications: ['Lampshades', 'Covers', 'Display parts', 'Containers'] },
      'petg-shiny': { tagline: 'Shiny transparent · Vivid tints', desc: 'High-gloss transparent PETG in vivid tinted colors — purple, blue, yellow, orange and pink.', features: ['High gloss', 'Transparent tints', '5 colors'], applications: ['Decorative parts', 'Lighting accents', 'Showpieces', 'Gifts'] },
      pctg: { tagline: 'Tough clear · Chemical resistant', desc: 'PCTG for tough, chemically resistant parts — black, transparent and white.', features: ['Tough', 'Chemical resistant', '3 colors'], applications: ['Enclosures', 'Industrial parts', 'Chemical-resistant parts', 'OEM'] },
      pla: { tagline: 'Easy print · Everyday essential', desc: 'Classic PLA — easy to print, low warping, rich colors for education, prototypes and everyday models.', features: ['Easy print', 'Low warp', '10 colors'], applications: ['Education', 'Prototypes', 'Figurines', 'OEM'] },
      'pla-plus': {
        tagline: 'Tougher PLA · Everyday upgrade',
        desc: 'PLA+ with higher toughness than standard PLA — including fluorescent yellow and fluorescent orange.',
        detail: 'PLA+ improves impact performance while keeping easy PLA printability. Ideal for functional prototypes, education kits and OEM lines that need more durability than Basic PLA.',
        overview: 'Qianshuo PLA+ is the volume “upgrade spool” after PLA Basic: same easy print path, better toughness for clips, teaching aids and consumer housings. Typical targets: ~35 kJ/m² impact, ~72 MPa flexural, ~58°C HDT, ~10 colors including fluorescent yellow/orange, 1.75mm ±0.03mm. Use PLA+ when PETG’s moisture/process cost is unnecessary but Basic PLA feels too brittle.',
        features: ['Tougher than Basic', 'Fluorescent options', '10 colors', 'Easy print'],
        applications: ['Functional prototypes', 'Education kits', 'Consumer parts', 'OEM private label'],
        specRows: [
          { label: 'Diameter', value: '1.75 mm ±0.03 mm (2.85 mm on request)' },
          { label: 'HDT', value: '~58 °C' },
          { label: 'Impact strength', value: '~35 kJ/m²' },
          { label: 'Flexural strength', value: '~72 MPa' },
          { label: 'Print temperature', value: 'PLA range — tune per machine' },
          { label: 'Bed temperature', value: '~50–60 °C' },
          { label: 'Colors', value: '~10 incl. fluorescent yellow/orange' }
        ],
        printingTips: ['Print like PLA; validate fluorescent colors with same-lot samples (temperature sensitive).', 'Use moderate cooling to protect interlayer toughness on functional parts.', 'For snap-fits, test orientation and wall thickness before OEM volume.', 'Keep sealed; dry if spools were stored open in humid climates.'],
        faq: [
          { q: 'Is PLA+ a single global standard?', a: 'No — it is a commercial toughened PLA grade. Compare impact, HDT, diameter tolerance and ΔE, not the name alone.' },
          { q: 'PLA+ or PETG for functional parts?', a: 'PLA+ for easy print and moderate heat; PETG when you need higher HDT and tougher containers/fixtures.' },
          { q: 'Can we private-label fluorescents?', a: 'Yes. Start with 3–5 hero colors, then add fluorescent SKUs for retail differentiation.' }
        ],
      },
      'pla-matte': { tagline: 'Matte finish · Soft look', desc: 'Matte PLA with a soft low-glare surface — white, grey, black, red and yellow.', features: ['Matte', 'Low glare', '5 colors'], applications: ['Consumer products', 'Display models', 'Décor', 'OEM'] },
      'pla-silk': { tagline: 'Silk sheen · Premium display', desc: 'High-gloss silk PLA for vivid display models, décor and color-forward showpieces.', features: ['Silk sheen', '12 colors', 'Display grade'], applications: ['Display models', 'Décor', 'Gifts', 'Marketing samples'] },
      'pla-wood': { tagline: 'Wood look · Natural grain', desc: 'Wood-filled PLA in natural Wood and Rosewood tones.', features: ['Wood fiber', 'Natural tones', 'Decorative'], applications: ['Furniture mockups', 'Décor', 'Architecture', 'Crafts'] },
      abs: { tagline: 'Heat resistant · Durable', desc: 'Classic ABS with strong impact resistance and higher heat performance — black and white.', features: ['Heat resistant', 'Sandable', '2 colors'], applications: ['Housings', 'Automotive-style parts', 'Fixtures', 'Post-process parts'] },
      asa: { tagline: 'Outdoor UV · Weather resistant', desc: 'ASA for long-term outdoor use — UV stable, weather resistant and tough like ABS. Black and white.', features: ['UV stable', 'Outdoor', '2 colors'], applications: ['Outdoor fixtures', 'Signage', 'Exterior housings', 'Automotive exterior'] },
      'tpu-95a': {
        tagline: 'Flexible 95A · Clear options',
        desc: 'Shore 95A TPU with solid and transparent colors for seals, wheels, grips and covers.',
        detail: 'TPU 95A balances flexibility and printability — the recommended first flexible SKU for most OEM and education channels.',
        overview: 'Shore 95A is the practical flexible entry grade: soft enough for seals, wheels and grips, yet printable on more fleets than ultra-soft 85A. Qianshuo TPU 95A offers solid and clear tinted colors (~8). Pair with TPU 85A when customers need more cushioning.',
        features: ['Shore 95A', 'Clear options', '~8 colors', 'OEM flex entry'],
        applications: ['Seals', 'Wheels', 'Grips', 'Protective covers'],
        specRows: [
          { label: 'Hardness', value: 'Shore 95A' },
          { label: 'Diameter', value: '1.75 mm ±0.03 mm' },
          { label: 'Impact (ref.)', value: '~120 kJ/m²' },
          { label: 'Colors', value: '~8 incl. transparent tints' },
          { label: 'Print notes', value: 'Direct-drive preferred; dry before print; low retraction' }
        ],
        printingTips: ['Dry thoroughly — wet TPU strings and under-extrudes.', 'Prefer direct-drive extruders; keep retraction low.', 'Print slower than rigid filaments; calibrate flow on flexible walls.', 'Sign off clear colors on the same lot before bulk.'],
        faq: [
          { q: '95A or 85A first?', a: 'Stock 95A first for printability and seals/wheels. Add 85A for softer cases and dampers.' },
          { q: 'Is TPU hard to print?', a: 'Harder than PLA/PETG. Success depends on drying, extruder type and speed. We recommend validating on your farm printers before OEM volume.' },
          { q: 'Private label available?', a: 'Yes — start with 2–3 colors to control SKU count, then expand clears.' }
        ],
      },
      'tpu-85a': {
        tagline: 'Softer 85A · Shock absorbing',
        desc: 'Softer Shore 85A TPU — black, transparent and grey for cushioning and soft-touch parts.',
        detail: 'TPU 85A is softer than 95A — preferred for phone cases, dampers and parts that need more give. Print slower and dry carefully.',
        overview: 'Shore 85A targets softer cushioning and soft-touch OEM parts. Expect a narrower process window than 95A. Qianshuo offers a focused 3-color set (black / clear / grey) so distributors can add softness without exploding SKUs.',
        features: ['Shore 85A', 'Ultra soft', '3 colors', 'Damping'],
        applications: ['Phone cases', 'Dampers', 'Soft-touch parts', 'Cushioning'],
        specRows: [
          { label: 'Hardness', value: 'Shore 85A' },
          { label: 'Diameter', value: '1.75 mm ±0.03 mm' },
          { label: 'Impact (ref.)', value: '~120 kJ/m²' },
          { label: 'Colors', value: 'Black / Transparent / Grey' },
          { label: 'Print notes', value: 'Slower than 95A; dry; direct-drive strongly preferred' }
        ],
        printingTips: ['Dry longer if needed — softer TPU is less forgiving when wet.', 'Use direct-drive; minimize retraction; slow perimeters.', 'Increase wall thickness for soft parts that must hold screws or clips.', 'Validate compression set on real assemblies before OEM volume.'],
        faq: [
          { q: 'Why is 85A harder to print than 95A?', a: 'Lower hardness buckles more easily in the extruder path. Drying, direct-drive and slower speeds are mandatory for yield.' },
          { q: 'Can 85A replace 95A for seals?', a: 'Not always — many seals need 95A stiffness. Use 85A when cushioning/soft-touch matters more than edge definition.' },
          { q: 'Wholesale packing options?', a: 'Spooled / spool-less / refill with OEM labels. MOQ typically 50 kg.' }
        ],
      },
      'tpu-90a': { tagline: 'Balanced 90A · Versatile flex', desc: 'Shore 90A TPU between soft and firm — black, white, grey, red, blue, yellow, green and transparent.', features: ['90A', 'Versatile', '8 colors'], applications: ['Gaskets', 'Wearables', 'Flexible parts', 'OEM'] },
      'tpu-98a': { tagline: 'Firmer 98A · Wear resistant', desc: 'Firmer Shore 98A TPU with a wide solid color range including skin tone.', features: ['98A', 'Wear resistant', '10 colors'], applications: ['Wheels', 'Belts', 'Durable flex parts', 'OEM'] },
      'tpu-72d': { tagline: 'Semi-rigid 72D · High rebound', desc: 'Semi-rigid Shore 72D TPU — black, white and grey for parts needing flex with structure.', features: ['72D', 'Semi-rigid', '3 colors'], applications: ['Snap-fits', 'Semi-rigid housings', 'High-rebound parts', 'OEM'] },
      'cf-pla': { tagline: 'Carbon fiber PLA · High stiffness', desc: 'Carbon-fiber reinforced PLA in black for stiffer parts with a premium matte CF appearance.', features: ['CF reinforced', 'High stiffness', 'Matte'], applications: ['Drone parts', 'Tools', 'Structural prototypes', 'Jigs'] },
      'cf-petg': { tagline: 'Carbon fiber PETG · Stiff & tough', desc: 'Carbon-fiber reinforced PETG in black for stiffer, more dimensionally stable functional parts.', features: ['CF reinforced', 'Stiff', 'Matte texture'], applications: ['Jigs & fixtures', 'Brackets', 'Functional end-use', 'Tooling'] },
      'cf-asa': { tagline: 'Carbon fiber ASA · Outdoor stiff', desc: 'Carbon-fiber reinforced ASA in black — UV-stable outdoor parts with higher stiffness.', features: ['CF + UV', 'Outdoor', 'Stiff'], applications: ['Outdoor brackets', 'Exterior mounts', 'Structural housings', 'Automotive exterior'] },
      'cf-abs': { tagline: 'Carbon fiber ABS · Rigid housings', desc: 'Carbon-fiber reinforced ABS in black for rigid, dimensionally stable engineering parts.', features: ['CF reinforced', 'Rigid', 'Engineering'], applications: ['Jigs', 'Fixtures', 'Mechanical housings', 'Tooling'] },
      'gf-petg': { tagline: 'Glass fiber PETG · Stable white', desc: 'Glass-fiber reinforced PETG in white for stiff, dimensionally stable functional parts.', features: ['GF reinforced', 'White', 'Dimensionally stable'], applications: ['Fixtures', 'Brackets', 'Industrial parts', 'OEM'] },
      pc: { tagline: 'Polycarbonate · High heat', desc: 'PC filament for high-heat, high-impact engineering parts — black and white.', features: ['High heat', 'High impact', '2 colors'], applications: ['High-heat parts', 'Industrial housings', 'Impact parts', 'Engineering'] },
      'petg-esd': { tagline: 'ESD safe · Electronics', desc: 'ESD-safe PETG in black for electronics fixtures and static-sensitive environments.', features: ['ESD safe', 'Electronics', 'Black'], applications: ['PCB fixtures', 'Electronics trays', 'ESD tooling', 'OEM'] },
      pha: {
        tagline: 'Bio-based · Marine degradable · High speed',
        desc: '100% bio-based PHA filament — marine, soil and compost degradable, food-contact capable, 200–300 mm/s with fast crystallization and zero microplastic concern.',
        detail: 'Qianshuo PHA is a polyhydroxyalkanoate filament produced from microbial fermentation. It delivers excellent water/oxygen barrier performance, zero microplastic concern, and certified biodegradability in soil, freshwater, marine, industrial and home compost environments.',
        overview: 'Polyhydroxyalkanoate (PHA) is a natural polymer synthesized through microbial fermentation from renewable carbon sources. Unlike conventional plastics, PHA fully biodegrades in marine, soil, freshwater and compost environments without leaving microplastic residue. Qianshuo PHA 3D printing filament is engineered for FDM/FFF printers — supporting 200–300 mm/s high-speed output with fast crystallization, minimal stringing, and a rich palette spanning Natural, Silk metallic, Candy/Jade translucent, and Biomass-speckled series infused with coffee grounds, tea residue and orange peel.',
        eco: [
          '100% bio-based — derived from microbial fermentation, not petroleum',
          'Biodegrades in marine, soil, freshwater, industrial & home compost — zero microplastic',
          'Food-contact capable — meets FDA, EFSA & CFSA compliance pathways',
          'Superior barrier — WVTR ~4 g/m²·24h and OTR ~6 ml/m²·24h (10× better than PLA)',
          'Up to 90% lower production emissions vs traditional plastics',
          'Certifications: TÜV OK biodegradable SOIL / WATER / MARINE, DIN compost, BPI, USDA Biobased'
        ],
        features: ['100% bio-based', 'Marine degradable', 'Food-contact capable', 'High-speed print', 'Zero microplastic', 'Excellent barrier'],
        applications: [
          'Sustainable prototypes & eco-brand OEM',
          'Eco décor, art & educational models',
          'Packaging mockups & food-contact concepts',
          'Fashion pieces & home artwork',
          'Medical implant prototypes & biocompatible research'
        ],
        colorSeries: [
          { name: 'Natural Series', colors: ['原色', '白色', '黑色'] },
          { name: 'Silk Series', colors: ['丝绸黄', '丝绸白', '丝绸银', '丝绸红'] },
          { name: 'Candy / Jade Series', colors: ['玉石蓝', '玉石绿', '玉石黄', '玉石白', '玉石黑', '玉石色', '玉石红', '玉石粉'] },
          { name: 'Biomass Series', colors: ['咖啡渣', '茶渣', '橘皮渣'] }
        ],
        specRows: [
          { label: 'Diameter', value: '1.75 mm ±0.05 mm' },
          { label: 'Net weight', value: '1 kg (1.5 kg with spool)' },
          { label: 'Density', value: '1.24 g/cm³' },
          { label: 'Print temperature', value: '200–210 °C' },
          { label: 'Bed temperature', value: '20–45 °C (Cool Plate) / 50–70 °C (Textured PEI)' },
          { label: 'Print speed', value: '200–300 mm/s (optimal 50–100 mm/s)' },
          { label: 'Max volumetric speed', value: '15–22 mm³/s' },
          { label: 'Drying', value: '65 °C, 4–8 h' },
          { label: 'Heat deflection (HDT)', value: '>85 °C' },
          { label: 'Tensile strength', value: '16–19 MPa' },
          { label: 'Impact strength', value: '5–15 kJ/m²' },
          { label: 'Flexural strength', value: '18–23 MPa' },
          { label: 'Flexural modulus', value: '700–1100 MPa' },
          { label: 'Elongation at break', value: '>50%' },
          { label: 'Flow ratio', value: '1.016–1.026' },
          { label: 'K factor', value: '0.015–0.035' },
          { label: 'Retraction', value: '0.8–1.0 mm' },
          { label: 'Part cooling fan', value: '100%' }
        ],
        printingTips: [
          'Dry at 65 °C for 4–8 h before printing — PHA is moisture-sensitive like PETG.',
          'Use 0.4 mm or larger nozzle; compatible with Bambu, Creality and common FDM printers.',
          'Cool Plate / SuperTack: 20–45 °C; Textured PEI: 50–70 °C (avoid enclosed PEI printing).',
          'Brim width 5–10 mm recommended; support Z distance 0.25 mm, XY gap 0.5 mm.',
          'Fast crystallization enables 200–300 mm/s; for best surface quality use 50–100 mm/s.',
          'Keep part cooling fan at 100%; auxiliary fan at 0%.',
          'Batch variance is normal for bio-fermented materials — tune flow ratio (1.016–1.026) and K factor (0.015–0.035) per roll.'
        ],
      },
    },
    zh: {
      petg: {
        tagline: '高韧性 · 多色可选',
        desc: '标准 PETG，韧性好、层间粘接强，色彩丰富，适合日常功能件。',
        detail: '核心 PETG，适合机械件、治具、容器与大批量 OEM。层间与耐热通常优于 PLA+——打印前建议烘干。',
        overview: 'QSENCE PETG 是经销商与 OEM 的「功能走量」线材：需要比 PLA 更可靠的卡扣、容器与治具时优先备货。典型指标约 HDT 70°C、冲击 32 kJ/m²、弯曲 64 MPa，约 18 色，1.75mm ±0.03mm 激光测径。不必一上来就上 ABS/ASA 工艺难度时，用 PETG 覆盖大多数日常工程件。',
        features: ['层间强韧', '约18色', 'OEM', '±0.03 mm'],
        applications: ['功能件', '治具夹具', '容器', '批发OEM'],
        specRows: [
          { label: '线径', value: '1.75 mm ±0.03 mm（可询 2.85 mm）' },
          { label: '净重', value: '常见 1 kg/卷' },
          { label: 'HDT', value: '约 70 °C' },
          { label: '冲击强度', value: '约 32 kJ/m²' },
          { label: '弯曲强度', value: '约 64 MPa' },
          { label: '打印温度', value: '约 230–250 °C（按机型微调）' },
          { label: '热床温度', value: '约 70–80 °C' },
          { label: '烘干', value: '建议打印前烘干（易吸潮）' },
          { label: '色数', value: '约 18' }
        ],
        printingTips: ['PETG 打印前务必烘干——受潮会导致气泡、拉丝与层间变弱。', '冷却适中：风扇过大可能损伤层间强度。', '仔细调节回抽，减少拉丝同时避免欠挤出。', 'OEM 大货前，在目标机型上验证卡扣与活铰链。', '密封+干燥剂存放；长时间敞开放置后请复烘。'],
        faq: [
          { q: '什么时候选 PETG 而不是 PLA+？', a: '需要更高耐热（约 70°C HDT）、更强卡扣/容器/治具时选 PETG；耐热要求不高、更看重易打印与低气味时选 PLA+。' },
          { q: '批发起订量是多少？', a: '线材通常 50kg 起订。样品 1–2 卷/色；大货交期常见 7–25 天，视数量与 OEM 包装而定。' },
          { q: '是否支持贴牌？', a: '支持带盘/无盘/Refill 与彩盒标签定制。建议先锁定 3–5 个主销色控制库存。' }
        ],
      },
      'matte-petg': { tagline: '哑光质感 · 低反光', desc: '哑光 PETG，低反光表面与稳定挤出，适合展示件与干净功能外壳。', features: ['哑光', '低反光', '高韧性'], applications: ['展示模型', '外壳', '功能件', 'OEM'] },
      'petg-trans': { tagline: '透明/着色 · 透光', desc: '透明与着色透明 PETG，适合灯罩、罩壳等需要透光或玻璃感的零件。', features: ['透明', '着色透明', 'UV稳定'], applications: ['灯罩', '罩壳', '展示件', '容器'] },
      'petg-shiny': { tagline: '高光透明 · 鲜艳着色', desc: '高光泽透明 PETG，紫/蓝/黄/橙/粉等着色透明色。', features: ['高光', '透明着色', '5色'], applications: ['装饰件', '灯饰点缀', '展品', '礼品'] },
      pctg: { tagline: '高韧透明 · 耐化学', desc: 'PCTG，韧性与耐化学性更好，黑/透明/白三色。', features: ['高韧', '耐化学', '3色'], applications: ['外壳', '工业件', '耐化学件', 'OEM'] },
      pla: { tagline: '易打印 · 日常首选', desc: '经典 PLA，易打印、低翘曲、色彩丰富，适合教育、原型与日常模型。', features: ['易打印', '低翘曲', '10色'], applications: ['教育', '原型', '手办', 'OEM'] },
      'pla-plus': {
        tagline: '更韧 PLA · 日常升级',
        desc: 'PLA+ 韧性高于标准 PLA，含荧光黄/荧光橙。',
        detail: 'PLA+ 在保持易打印的同时提升抗冲击，适合功能原型、教育套件与需要比 Basic 更耐用的 OEM 线。',
        overview: 'Qianshuo PLA+ 是 PLA Basic 之后的「走量升级卷」：打印习惯不变，韧性更好，适合卡扣、教具与消费外壳。典型约冲击 35 kJ/m²、弯曲 72 MPa、HDT 58°C，约 10 色含荧光黄/橙，1.75mm ±0.03mm。当还不需要 PETG 的烘干与工艺成本、但 Basic 又偏脆时，优先 PLA+。',
        features: ['比 Basic 更韧', '荧光色', '约10色', '易打印'],
        applications: ['功能原型', '教育套件', '消费件', 'OEM 贴牌'],
        specRows: [
          { label: '线径', value: '1.75 mm ±0.03 mm（可询 2.85 mm）' },
          { label: 'HDT', value: '约 58 °C' },
          { label: '冲击强度', value: '约 35 kJ/m²' },
          { label: '弯曲强度', value: '约 72 MPa' },
          { label: '打印温度', value: 'PLA 常见区间，按机型微调' },
          { label: '热床温度', value: '约 50–60 °C' },
          { label: '色数', value: '约 10（含荧光黄/橙）' }
        ],
        printingTips: ['按 PLA 习惯打印；荧光色对温度敏感，须同批签样。', '功能件冷却适中，保护层间韧性。', '卡扣件先验证方向与壁厚再放大货。', '密封存放；潮湿地区敞开口后建议复烘。'],
        faq: [
          { q: 'PLA+ 是统一国际牌号吗？', a: '不是，属于改性增韧 PLA 的商业命名。采购应对比冲击、HDT、线径公差与色差，而不是只看名字。' },
          { q: '功能件选 PLA+ 还是 PETG？', a: '要易打印、耐热要求一般选 PLA+；要更高 HDT、容器/治具更韧选 PETG。' },
          { q: '荧光色能贴牌吗？', a: '可以。建议先做 3–5 个主销色，再加荧光色做零售差异化。' }
        ],
      },
      'pla-matte': { tagline: '哑光质感 · 柔和外观', desc: '哑光 PLA，白/灰/黑/红/黄，低反光表面。', features: ['哑光', '低反光', '5色'], applications: ['消费品', '展示模型', '装饰', 'OEM'] },
      'pla-silk': { tagline: '丝绸光泽 · 展示级', desc: '高光泽丝绸 PLA，金属色与奶油色系，适合展示与装饰。', features: ['丝绸光泽', '12色', '展示级'], applications: ['展示模型', '装饰', '礼品', '样品'] },
      'pla-wood': { tagline: '木质感 · 自然纹理', desc: '木粉填充 PLA，木质与红木两色。', features: ['木纤维', '自然色', '装饰'], applications: ['家具样机', '装饰', '建筑', '文创'] },
      abs: { tagline: '耐热 · 高耐久', desc: '经典 ABS，抗冲击、耐热更高，黑白两色。', features: ['耐热', '可打磨', '2色'], applications: ['外壳', '汽配风格件', '治具', '后处理件'] },
      asa: { tagline: '户外抗 UV · 耐候', desc: 'ASA 适合长期户外使用，抗 UV、耐候，黑白两色。', features: ['UV稳定', '户外', '2色'], applications: ['户外件', '标识安装', '外壳体', '汽配外饰'] },
      'tpu-95a': {
        tagline: '柔性 95A · 透明可选',
        desc: '邵氏 95A TPU，实色与透明色，适合密封、轮子、握把与保护套。',
        detail: '95A 在柔性与可打印性之间更均衡，适合作为大多数 OEM/教育渠道的柔性线首发 SKU。',
        overview: '邵氏 95A 是实用的柔性入门硬度：足够软做密封、轮子与握把，又比超软 85A 更好打。Qianshuo TPU 95A 约 8 色（含透明着色）。客户需要更强减震时再配 85A。',
        features: ['邵氏 95A', '透明可选', '约8色', '柔性入门'],
        applications: ['密封件', '轮子', '握把', '保护套'],
        specRows: [
          { label: '硬度', value: '邵氏 95A' },
          { label: '线径', value: '1.75 mm ±0.03 mm' },
          { label: '冲击（参考）', value: '约 120 kJ/m²' },
          { label: '色数', value: '约 8（含透明着色）' },
          { label: '打印提示', value: '建议直接驱动；烘干；低回抽' }
        ],
        printingTips: ['务必烘干——受潮 TPU 易拉丝、欠挤出。', '优先直接驱动挤出机；回抽尽量低。', '速度慢于刚性料；在柔性壁上校准流量。', '透明色须同批签样再放大货。'],
        faq: [
          { q: '先备 95A 还是 85A？', a: '先备 95A（更好打，密封/轮子）；需要更软壳与减震再加 85A。' },
          { q: 'TPU 难打吗？', a: '比 PLA/PETG 难。成功取决于烘干、挤出机类型与速度。大货前请在农场机验证。' },
          { q: '可以贴牌吗？', a: '可以。建议先 2–3 色控制 SKU，再扩展透明色。' }
        ],
      },
      'tpu-85a': {
        tagline: '更软 85A · 减震',
        desc: '更软的邵氏 85A TPU，黑/透明/灰三色。',
        detail: '85A 比 95A 更软，适合手机壳、减震与软触感件。打印需更慢、更严格烘干。',
        overview: '邵氏 85A 面向更强减震与软触感 OEM。工艺窗口比 95A 窄。Qianshuo 提供黑/透明/灰三色，便于经销商在不爆炸 SKU 的前提下补「更软」需求。',
        features: ['邵氏 85A', '超软', '3色', '减震'],
        applications: ['手机壳', '减震件', '软触感件', '缓冲'],
        specRows: [
          { label: '硬度', value: '邵氏 85A' },
          { label: '线径', value: '1.75 mm ±0.03 mm' },
          { label: '冲击（参考）', value: '约 120 kJ/m²' },
          { label: '色数', value: '黑 / 透明 / 灰' },
          { label: '打印提示', value: '比 95A 更慢；烘干；强烈建议直接驱动' }
        ],
        printingTips: ['必要时延长烘干——更软 TPU 受潮更不宽容。', '使用直接驱动；尽量降低回抽；外墙放慢。', '需拧螺丝/卡扣的软件适当加厚壁。', '大货前用真实装配验证压缩永久变形。'],
        faq: [
          { q: '为什么 85A 比 95A 更难打？', a: '硬度更低，在挤出路径更容易弯折打滑。烘干、直接驱动与慢速是良率关键。' },
          { q: '85A 能代替 95A 做密封吗？', a: '不一定。很多密封需要 95A 的挺度。更看重减震/软触感时再用 85A。' },
          { q: '批发包装有哪些？', a: '带盘/无盘/Refill + OEM 标签，MOQ 通常 50kg。' }
        ],
      },
      'tpu-90a': { tagline: '均衡 90A · 通用柔性', desc: '邵氏 90A TPU，软硬适中，多色含透明。', features: ['90A', '通用', '8色'], applications: ['密封圈', '穿戴件', '柔性件', 'OEM'] },
      'tpu-98a': { tagline: '偏硬 98A · 耐磨', desc: '偏硬邵氏 98A TPU，色系丰富含肤色。', features: ['98A', '耐磨', '10色'], applications: ['轮子', '皮带', '耐用柔性件', 'OEM'] },
      'tpu-72d': { tagline: '半硬 72D · 高回弹', desc: '半硬邵氏 72D TPU，黑/白/灰，兼具柔性与结构感。', features: ['72D', '半硬', '3色'], applications: ['卡扣', '半硬外壳', '高回弹件', 'OEM'] },
      'cf-pla': { tagline: '碳纤 PLA · 高刚度', desc: '碳纤维增强 PLA，黑色，哑光碳纤质感。', features: ['CF增强', '高刚度', '哑光'], applications: ['航模件', '工具', '结构原型', '治具'] },
      'cf-petg': { tagline: '碳纤 PETG · 刚韧兼备', desc: '碳纤增强 PETG，黑色，刚度与尺寸稳定性更好。', features: ['CF增强', '高刚度', '磨砂'], applications: ['治具', '支架', '终端功能件', '工装'] },
      'cf-asa': { tagline: '碳纤 ASA · 户外刚性', desc: '碳纤增强 ASA，黑色，抗 UV 且刚度更高。', features: ['CF+UV', '户外', '高刚度'], applications: ['户外支架', '外饰安装', '结构外壳', '汽配外饰'] },
      'cf-abs': { tagline: '碳纤 ABS · 刚性外壳', desc: '碳纤增强 ABS，黑色，刚性与尺寸稳定性更好。', features: ['CF增强', '高刚性', '工程级'], applications: ['治具', '夹具', '机械外壳', '工装'] },
      'gf-petg': { tagline: '玻纤 PETG · 稳定白色', desc: '玻纤增强 PETG，白色，刚度高、尺寸稳定。', features: ['GF增强', '白色', '尺寸稳定'], applications: ['治具', '支架', '工业件', 'OEM'] },
      pc: { tagline: '聚碳酸酯 · 高耐热', desc: 'PC 耗材，高耐热、高冲击，黑白两色。', features: ['高耐热', '高冲击', '2色'], applications: ['耐热件', '工业外壳', '抗冲击件', '工程'] },
      'petg-esd': { tagline: '防静电 · 电子应用', desc: '防静电 PETG，黑色，适合电子治具与静电敏感环境。', features: ['防静电', '电子', '黑色'], applications: ['PCB治具', '电子托盘', 'ESD工装', 'OEM'] },
      pha: {
        tagline: '生物基 · 海洋可降解 · 高速打印',
        desc: '100% 生物基 PHA 线材——海洋/土壤/堆肥可降解，支持食品接触级应用，200–300 mm/s 高速打印，结晶快、零微塑料。',
        detail: 'Qianshuo PHA 是以微生物发酵法制备的聚羟基脂肪酸酯线材，具有优异的水氧阻隔性能、零微塑料担忧，并通过土壤、淡水、海洋、工业及家庭堆肥环境降解认证。',
        overview: '聚羟基脂肪酸酯（PHA）是由微生物发酵可再生碳源合成的天然高分子。与传统塑料不同，PHA 可在海洋、土壤、淡水及堆肥环境中完全生物降解，不产生微塑料残留。Qianshuo PHA 3D 打印线材专为 FDM/FFF 打印机优化——支持 200–300 mm/s 高速输出，结晶快、拉丝少，提供原色、丝绸金属、玉石糖果半透明及咖啡渣/茶渣/橘皮渣生物质斑点四大色系。',
        eco: [
          '100% 生物基——微生物发酵制备，非石油来源',
          '海洋/土壤/淡水/工业及家庭堆肥可降解——零微塑料',
          '食品接触级潜力——符合 FDA、EFSA、CFSA 合规路径',
          '优异阻隔性——水汽透过率约 4 g/m²·24h，氧气透过率约 6 ml/m²·24h（约为 PLA 的 1/10）',
          '生产过程碳排放较传统塑料降低约 90%',
          '认证：TÜV OK 土壤/淡水/海洋降解、DIN 堆肥、BPI、USDA 生物基等'
        ],
        features: ['100% 生物基', '海洋可降解', '食品接触级', '高速打印', '零微塑料', '优异阻隔'],
        applications: [
          '可持续原型与绿色 OEM 品牌线',
          '环保装饰、艺术与教育模型',
          '包装样机与食品接触概念件',
          '时尚配饰与家居艺术品',
          '医疗植入原型与生物相容性研究'
        ],
        colorSeries: [
          { name: '原色系列', colors: ['原色', '白色', '黑色'] },
          { name: '丝绸系列', colors: ['丝绸黄', '丝绸白', '丝绸银', '丝绸红'] },
          { name: '玉石系列', colors: ['玉石蓝', '玉石绿', '玉石黄', '玉石白', '玉石黑', '玉石色', '玉石红', '玉石粉'] },
          { name: '生物质系列', colors: ['咖啡渣', '茶渣', '橘皮渣'] }
        ],
        specRows: [
          { label: '线径', value: '1.75 mm ±0.05 mm' },
          { label: '净重', value: '1 kg（含盘 1.5 kg）' },
          { label: '密度', value: '1.24 g/cm³' },
          { label: '打印温度', value: '200–210 °C' },
          { label: '热床温度', value: '20–45 °C（光面冷板）/ 50–70 °C（纹理 PEI）' },
          { label: '打印速度', value: '200–300 mm/s（最佳 50–100 mm/s）' },
          { label: '最大体积流量', value: '15–22 mm³/s' },
          { label: '烘干条件', value: '65 °C，4–8 小时' },
          { label: '热变形温度 (HDT)', value: '>85 °C' },
          { label: '拉伸强度', value: '16–19 MPa' },
          { label: '冲击强度', value: '5–15 kJ/m²' },
          { label: '弯曲强度', value: '18–23 MPa' },
          { label: '弯曲模量', value: '700–1100 MPa' },
          { label: '断裂伸长率', value: '>50%' },
          { label: '流量比例', value: '1.016–1.026' },
          { label: 'K 值', value: '0.015–0.035' },
          { label: '回抽距离', value: '0.8–1.0 mm' },
          { label: '模型冷却风扇', value: '100%' }
        ],
        printingTips: [
          '打印前 65 °C 烘干 4–8 小时——PHA 与 PETG 类似，对湿度敏感。',
          '建议使用 0.4 mm 及以上喷嘴；兼容拓竹、创想及常见 FDM 打印机。',
          '光面冷板/SuperTack：20–45 °C；纹理 PEI：50–70 °C（封闭腔体不建议用纹理 PEI）。',
          '建议 Brim 宽度 5–10 mm；支撑 Z 距离 0.25 mm，XY 间隙 0.5 mm。',
          '快速结晶支持 200–300 mm/s 高速；追求表面质量建议 50–100 mm/s。',
          '模型冷却风扇保持 100%；辅助风扇 0%。',
          '生物发酵材料批次间存在正常差异——请按每卷微调流量比（1.016–1.026）与 K 值（0.015–0.035）。'
        ],
      },
    },
  };

  const COLOR_MAP = {
    '白色': 'White', '浅灰': 'Light Grey', '黄色': 'Yellow', '黑色': 'Black', '深灰': 'Dark Grey',
    '红色': 'Red', '蓝色': 'Blue', '绿色': 'Green', '紫色': 'Purple', '橙色': 'Orange',
    '军绿色': 'Army Green', '肤色': 'Skin', '粉色': 'Pink', '浅绿': 'Light Green', '草绿': 'Grass Green',
    '青绿': 'Turquoise', '天蓝': 'Sky Blue', '深蓝': 'Dark Blue', '蔚蓝': 'Azure', '藏青': 'Navy Blue',
    '金色': 'Gold', '银色': 'Silver', '透明': 'Transparent', '透明红': 'Transparent Red', '透明蓝': 'Transparent Blue',
    '透明藏青': 'Clear Navy', '透明金': 'Clear Gold', '透明绿': 'Transparent Green',
    '透明黄': 'Transparent Yellow', '透明橙': 'Transparent Orange', '透明粉': 'Transparent Pink', '透明紫': 'Transparent Purple',
    '铜色': 'Copper', '咖啡色': 'Coffee', '青色': 'Cyan', '薄荷绿': 'Mint', '灰色': 'Grey',
    '深绿': 'Dark Green', '青柠绿': 'Lime Green', '白木': 'White Wood', '浅木': 'Light Wood',
    '深木': 'Dark Wood', '红木': 'Rosewood', '黄木': 'Yellow Wood', '棕色': 'Brown', '卡其': 'Khaki',
    '深木色': 'Dark Wood Tone', '原木色': 'Natural Wood Tone', '木质': 'Wood',
    '浅紫': 'Light Purple', '浅蓝': 'Light Blue', '糖果粉': 'Candy Pink',
    '荧光黄': 'Fluorescent Yellow', '荧光橙': 'Fluorescent Orange', '荧光绿': 'Fluorescent Green',
    '亮金': 'Bright Gold', '奶油粉': 'Cream Pink', '奶油蓝': 'Cream Blue', '奶油绿': 'Cream Green', '奶油紫': 'Cream Purple',
    '原色': 'Natural', '咖啡渣': 'Coffee Ground', '茶渣': 'Tea Residue', '橘皮渣': 'Orange Peel',
    '玉石蓝': 'Candy Blue', '玉石绿': 'Candy Green', '玉石黄': 'Candy Yellow', '玉石白': 'Candy White',
    '玉石黑': 'Candy Black', '玉石色': 'Jade', '玉石红': 'Candy Red', '玉石粉': 'Candy Pink',
    '丝绸黄': 'Silk Gold', '丝绸白': 'Silk White', '丝绸银': 'Silk Silver', '丝绸红': 'Silk Red',
  };

  const COLOR_OVERRIDES = {
    ja: { '黑色': 'ブラック', '白色': 'ホワイト', '红色': 'レッド', '蓝色': 'ブルー', '绿色': 'グリーン', '黄色': 'イエロー', '灰色': 'グレー', '透明': '透明' },
    ko: { '黑色': '블랙', '白色': '화이트', '红色': '레드', '蓝色': '블루', '绿色': '그린', '黄色': '옐로', '灰色': '그레이', '透明': '투명' },
    de: { '黑色': 'Schwarz', '白色': 'Weiß', '红色': 'Rot', '蓝色': 'Blau', '绿色': 'Grün', '黄色': 'Gelb', '灰色': 'Grau', '透明': 'Transparent' },
    fr: { '黑色': 'Noir', '白色': 'Blanc', '红色': 'Rouge', '蓝色': 'Bleu', '绿色': 'Vert', '黄色': 'Jaune', '灰色': 'Gris', '透明': 'Transparent' },
    es: { '黑色': 'Negro', '白色': 'Blanco', '红色': 'Rojo', '蓝色': 'Azul', '绿色': 'Verde', '黄色': 'Amarillo', '灰色': 'Gris', '透明': 'Transparente' },
  };

  const DEFAULT_LANG = 'en';

  function clampDesc(s, min, max) {
    if (!s) return '';
    if (s.length <= max) return s;
    const cut = s.slice(0, max - 1).replace(/\s+\S*$/, '');
    return (cut.length >= min ? cut : s.slice(0, max - 3)) + '…';
  }

  function getCopy(lang) {
    const ext = (typeof PRODUCT_I18N_LOCALES !== 'undefined' && PRODUCT_I18N_LOCALES[lang]) || {};
    const base = COPY[lang] || COPY[DEFAULT_LANG] || {};
    if (lang === 'en' || lang === 'zh') return base;
    if (!Object.keys(ext).length) return base;
    return ext;
  }

  function localizeProduct(product, lang) {
    if (!product) return product;
    const enLoc = getCopy(DEFAULT_LANG)[product.id];
    const loc = getCopy(lang)[product.id] || enLoc;
    if (!loc) return { ...product };
    const locIsEnFallback = !!(lang && lang !== 'en' && loc === enLoc);
    const merged = { ...product };
    if (loc.name && !locIsEnFallback) merged.name = loc.name;
    if (loc.tagline && !locIsEnFallback) merged.tagline = loc.tagline;
    if (loc.desc && !locIsEnFallback) merged.desc = loc.desc;
    if (loc.detail && !locIsEnFallback) merged.detail = loc.detail;
    else if (loc.desc && !locIsEnFallback) merged.detail = loc.desc;
    if (loc.features && !locIsEnFallback) merged.features = loc.features.slice();
    if (loc.applications && !locIsEnFallback) merged.applications = loc.applications.slice();
    if (loc.overview && !locIsEnFallback) merged.overview = loc.overview;
    if (loc.eco && !locIsEnFallback) merged.eco = loc.eco.slice();
    if (loc.colorSeries && !locIsEnFallback) merged.colorSeries = loc.colorSeries.map((s) => ({ ...s, colors: s.colors.slice() }));
    if (loc.specRows && !locIsEnFallback) merged.specRows = loc.specRows.slice();
    if (loc.printingTips && !locIsEnFallback) merged.printingTips = loc.printingTips.slice();
    if (loc.faq && !locIsEnFallback) merged.faq = loc.faq.map((x) => ({ q: x.q, a: x.a }));

    // Landing packs: zh uses Chinese pack; en uses English; other langs translate
    // structured fields only — never overlay English overview/FAQ/apps onto localized copy.
    const landRoot = typeof PRODUCT_LANDING !== 'undefined' ? PRODUCT_LANDING : null;
    const isZh = lang === 'zh' || lang === 'zh-TW';
    const isEn = !lang || lang === 'en';
    const rawLand = landRoot && (
      isZh
        ? (landRoot.zh && landRoot.zh[product.id])
        : (landRoot.en && landRoot.en[product.id])
    );
    let land = rawLand || null;
    if (land && !isEn && !isZh && typeof ProductLandingI18n !== 'undefined' && ProductLandingI18n.localizePack) {
      land = ProductLandingI18n.localizePack(land, lang);
    } else if (land && !isEn && !isZh) {
      land = null;
    }
    if (land) {
      if ((isEn || isZh) && land.overview) merged.overview = land.overview;
      if ((isEn || isZh) && land.detail) merged.detail = land.detail;
      if (land.applications && !(loc.applications && loc.applications.length)) {
        merged.applications = land.applications.slice();
      }
      if (land.specRows) merged.specRows = land.specRows.map((r) => ({ label: r.label, value: r.value }));
      if ((isEn || isZh) && land.printingTips) merged.printingTips = land.printingTips.slice();
      if ((isEn || isZh) && land.faq) merged.faq = land.faq.map((x) => ({ q: x.q, a: x.a }));
      if (land.oemOptions) merged.oemOptions = land.oemOptions.slice();
      if (land.compareTable) {
        merged.compareTable = {
          title: land.compareTable.title,
          headers: land.compareTable.headers.slice(),
          rows: land.compareTable.rows.map((row) => row.slice()),
        };
      }
    }
    if (!isEn && !isZh) {
      if (!merged.overview) merged.overview = merged.detail || merged.desc;
      if ((!merged.faq || !merged.faq.length) && typeof ProductLandingI18n !== 'undefined' && ProductLandingI18n.genericFaq) {
        merged.faq = ProductLandingI18n.genericFaq(lang, merged.name);
      }
    }
    if (isZh && land && land.overview && (locIsEnFallback || !merged.detail)) {
      merged.detail = land.overview;
      if (locIsEnFallback) merged.desc = land.overview;
    }
    return merged;
  }

  function translateColorName(name, lang) {
    if (!name) return name;
    const trimmed = String(name).trim();
    if (lang === 'zh' || lang === 'zh-TW') return trimmed;
    const overrides = COLOR_OVERRIDES[lang];
    if (overrides && overrides[trimmed]) return overrides[trimmed];
    return COLOR_MAP[trimmed] || trimmed;
  }

  function getProductMeta(id, lang) {
    const loc = getCopy(lang)[id] || getCopy(DEFAULT_LANG)[id] || {};
    const fallbackName = (typeof PRODUCTS !== 'undefined' && PRODUCTS.find((p) => p.id === id))?.name || id;
    const title = loc.name || fallbackName;
    const raw = loc.desc || loc.tagline || title;
    const description = clampDesc(raw, 50, 160);
    return { title, description };
  }

  return { COPY, localizeProduct, translateColorName, getProductMeta };
})();
