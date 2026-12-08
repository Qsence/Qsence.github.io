/**
 * Qianshuo · Product printing precautions i18n
 * Extends product-utils.js PRODUCT_PRECAUTIONS.en for: th, ja, ru, id, vi, ko, pt-BR, es, ar, zh-TW, de, fr, hi
 */
const PRODUCT_PRECAUTIONS_I18N = {
  th: {
    petg: [
      'แนะนำเก็บในที่แห้ง; PETG ดูดความชื้น — ควรอบแห้งใหม่หากสัมผัสความชื้น',
      'การยึดเกาะเตียงปานกลาง; ชิ้นเรียบขนาดใหญ่ใช้กาวแท่งหรือแผ่น PEI',
      'ระบายอากาศดี; หลีกเลี่ยงอุณหภูมิหัวพิมพ์สูงเกินไปเพื่อลด stringing',
    ],
    pla: [
      'เก็บฟิลาเมนต์ให้แห้ง; PLA ดูดความชื้นและอาจเกิดเสียงป๊อปหรือชั้นอ่อนแอ',
      'ไม่เหมาะกับความร้อนสูงหรือรับน้ำหนักกลางแจ้งระยะยาว — HDT โดยทั่วไป ~55–60°C',
      'ใช้พัดลมระบายความร้อนชิ้นงานเพียงพอ; overhang ใหญ่อาจต้องใช้ support',
    ],
    abs: [
      'พิมพ์ในพื้นที่ระบายอากาศดี; ABS อาจมีกลิ่นระหว่างพิมพ์',
      'แนะนำห้องพิมพ์แบบปิดเพื่อลด warping และ cracking',
      'หลีกเลี่ยงลมรบกวน; ชิ้นเรียบใหญ่ใช้ brim หรือ raft หากจำเป็น',
    ],
    flexible: [
      'พิมพ์ช้า (20–40 mm/s) แนะนำ direct drive สำหรับ TPU',
      'เก็บฟิลาเมนต์ให้แห้ง; วัสดุยืดหยุ่นไวต่อความชื้น',
      'ปิด retraction หรือใช้ retraction น้อยที่สุดเพื่อหลีกเลี่ยงการอุดตัน',
    ],
    engineering: [
      'มีความ abrasive — ใช้หัวพิมพ์ hardened สำหรับเกรดเสริม CF/GF',
      'แนะนำเครื่องพิมพ์แบบปิดสำหรับ PC และวัสดุ engineering อุณหภูมิสูง',
      'ปฏิบัติตาม TDS เรื่องการอบแห้งและอุณหภูมิเพื่อการยึดเกาะระหว่างชั้นที่ดีที่สุด',
    ],
  },
  ja: {
    petg: [
      '乾燥保管を推奨；PETG は吸湿性があるため、湿気にさらした場合は再乾燥してください。',
      'ベッド接着は中程度；大きなフラット部品には固体のりまたは PEI シートを使用。',
      '換気を確保し、ノズル温度を上げすぎないことで stringing を抑えます。',
    ],
    pla: [
      'フィラメントは乾燥保管；PLA は吸湿し、ポッピングや層間強度低下の原因になります。',
      '高温環境や長期の屋外荷重には不向き — HDT は通常 ~55–60°C。',
      '十分なパーツ冷却を使用；大きなオーバーハングにはサポートが必要な場合があります。',
    ],
    abs: [
      '換気の良い場所で印刷；ABS は印刷中に臭気を発生することがあります。',
      'ワーピング・クラック低減のため、密閉チャンバーでの印刷を推奨。',
      '気流を避け、大きなフラット部品には必要に応じて brim または raft を使用。',
    ],
    flexible: [
      '低速印刷 (20–40 mm/s)；TPU にはダイレクトドライブを推奨。',
      'フィラメントは乾燥保管；フレキシブル材料は湿気に敏感です。',
      '詰まり防止のため retraction を無効化するか最小限に設定。',
    ],
    engineering: [
      '摩耗性が高い — CF/GF 強化グレードには hardened ノズルを使用。',
      'PC など高温 engineering 材料には密閉式プリンターを推奨。',
      'TDS の乾燥条件・温度設定に従い、層間接着を最適化してください。',
    ],
  },
  ru: {
    petg: [
      'Рекомендуется сухое хранение; PETG гигроскопичен — повторно просушите при контакте с влагой.',
      'Умеренная адгезия к столу; для крупных плоских деталей используйте клей-карандаш или PEI.',
      'Обеспечьте вентиляцию; избегайте избыточной температуры сопла для снижения stringing.',
    ],
    pla: [
      'Храните филамент сухим; PLA впитывает влагу, что может вызвать хлопки или слабые слои.',
      'Не для высоких температур или длительной нагрузки на улице — HDT обычно ~55–60°C.',
      'Используйте достаточное охлаждение детали; крупные свесы могут потребовать supports.',
    ],
    abs: [
      'Печатайте в хорошо проветриваемом помещении; ABS может выделять запах при печати.',
      'Рекомендуется закрытая камера для снижения warping и cracking.',
      'Избегайте сквозняков; для крупных плоских деталей при необходимости используйте brim или raft.',
    ],
    flexible: [
      'Печатайте медленно (20–40 mm/s); для TPU предпочтителен direct drive.',
      'Храните филамент сухим; гибкие материалы чувствительны к влаге.',
      'Отключите retraction или используйте минимальный retraction во избежание засоров.',
    ],
    engineering: [
      'Абразивный материал — используйте hardened сопло для CF/GF армированных марок.',
      'Рекомендуется закрытый принтер для PC и высокотемпературных engineering материалов.',
      'Следуйте TDS по сушке и температуре для оптимальной межслойной адгезии.',
    ],
  },
  id: {
    petg: [
      'Simpan di tempat kering; PETG higroskopis — keringkan ulang jika terpapar kelembapan.',
      'Adhesi bed sedang; gunakan lem stick atau PEI untuk bagian datar besar.',
      'Ventilasi baik; hindari suhu nozzle berlebihan untuk mengurangi stringing.',
    ],
    pla: [
      'Jaga filament tetap kering; PLA menyerap kelembapan dan dapat menyebabkan popping atau lapisan lemah.',
      'Tidak untuk beban panas tinggi atau outdoor jangka panjang — HDT biasanya ~55–60°C.',
      'Gunakan pendinginan part yang memadai; overhang besar mungkin perlu supports.',
    ],
    abs: [
      'Cetak di area berventilasi baik; ABS dapat mengeluarkan bau saat mencetak.',
      'Ruang tertutup direkomendasikan untuk mengurangi warping dan cracking.',
      'Hindari arus udara; gunakan brim atau raft pada bagian datar besar jika diperlukan.',
    ],
    flexible: [
      'Cetak lambat (20–40 mm/s) dengan direct drive lebih disarankan untuk TPU.',
      'Jaga filament tetap kering; material fleksibel sensitif terhadap kelembapan.',
      'Nonaktifkan retraction atau gunakan retraction minimal untuk menghindari jam.',
    ],
    engineering: [
      'Abrasive — gunakan nozzle hardened untuk grade diperkuat CF/GF.',
      'Printer tertutup direkomendasikan untuk PC dan material engineering suhu tinggi.',
      'Ikuti TDS untuk pengeringan dan pengaturan suhu agar adhesi antar lapisan optimal.',
    ],
  },
  vi: {
    petg: [
      'Nên bảo quản khô; PETG hút ẩm — sấy lại nếu tiếp xúc độ ẩm.',
      'Độ bám bàn vừa phải; dùng keo dán hoặc tấm PEI cho chi tiết phẳng lớn.',
      'Thông gió tốt; tránh nhiệt độ nozzle quá cao để giảm stringing.',
    ],
    pla: [
      'Giữ filament khô; PLA hút ẩm và có thể gây tiếng nổ hoặc lớp yếu.',
      'Không phù hợp tải trọng nhiệt cao hoặc ngoài trời lâu dài — HDT thường ~55–60°C.',
      'Dùng làm mát part đủ; overhang lớn có thể cần supports.',
    ],
    abs: [
      'In ở khu vực thông gió tốt; ABS có thể phát mùi khi in.',
      'Khuyến nghị buồng kín để giảm warping và cracking.',
      'Tránh gió lùa; dùng brim hoặc raft cho chi tiết phẳng lớn nếu cần.',
    ],
    flexible: [
      'In chậm (20–40 mm/s), ưu tiên direct drive cho TPU.',
      'Giữ filament khô; vật liệu linh hoạt nhạy cảm với độ ẩm.',
      'Tắt retraction hoặc dùng retraction tối thiểu để tránh kẹt.',
    ],
    engineering: [
      'Abrasive — dùng nozzle hardened cho grade gia cố CF/GF.',
      'Khuyến nghị máy in kín cho PC và vật liệu engineering nhiệt cao.',
      'Tuân thủ TDS về sấy khô và nhiệt độ để đạt độ bám lớp tốt nhất.',
    ],
  },
  ko: {
    petg: [
      '건조 보관 권장; PETG는 흡습성 — 습기에 노출되면 재건조하세요.',
      '베드 접착력 보통; 대형 평면 부품에는 고체 접착제 또는 PEI 시트 사용.',
      '환기를 확보하고, stringing 감소를 위해 노zzle 온도를 과도하게 높이지 마세요.',
    ],
    pla: [
      '필라멘트를 건조하게 보관; PLA는 수분을 흡수해 popping 또는 층 결합 약화를 유발할 수 있습니다.',
      '고온 또는 장기 실외 하중에는 부적합 — HDT 일반적으로 ~55–60°C.',
      '충분한 part cooling 사용; 큰 overhang은 supports가 필요할 수 있습니다.',
    ],
    abs: [
      '환기가 잘 되는 공간에서 출력; ABS는 출력 중 냄새가 날 수 있습니다.',
      'warping 및 cracking 감소를 위해 밀폐 챔버 출력 권장.',
      '기류를 피하고, 대형 평면 부품에는 필요 시 brim 또는 raft 사용.',
    ],
    flexible: [
      '저속 출력 (20–40 mm/s); TPU에는 direct drive 권장.',
      '필라멘트를 건조하게 보관; flexible 소재는 습기에 민감합니다.',
      '막힘 방지를 위해 retraction 비활성화 또는 최소화.',
    ],
    engineering: [
      'abrasive — CF/GF 보강 grade에는 hardened nozzle 사용.',
      'PC 및 고온 engineering 소재에는 밀폐형 프린터 권장.',
      'TDS의 건조 및 온도 설정을 따라 최적의 층간 접착을 확보하세요.',
    ],
  },
  'pt-BR': {
    petg: [
      'Armazenamento seco recomendado; PETG é higroscópico — re-seque se exposto à umidade.',
      'Adesão moderada à mesa; use bastão de cola ou PEI para peças planas grandes.',
      'Boa ventilação; evite temperatura excessiva do bico para reduzir stringing.',
    ],
    pla: [
      'Mantenha o filamento seco; PLA absorve umidade e pode causar estalos ou camadas fracas.',
      'Não indicado para alta temperatura ou carga externa prolongada — HDT tipicamente ~55–60°C.',
      'Use resfriamento adequado da peça; grandes overhangs podem precisar de supports.',
    ],
    abs: [
      'Imprima em área bem ventilada; ABS pode emitir odores durante a impressão.',
      'Câmara fechada recomendada para reduzir warping e cracking.',
      'Evite correntes de ar; use brim ou raft em peças planas grandes se necessário.',
    ],
    flexible: [
      'Imprima lentamente (20–40 mm/s) com direct drive preferido para TPU.',
      'Mantenha o filamento seco; materiais flexíveis são sensíveis à umidade.',
      'Desative retraction ou use retraction mínima para evitar entupimentos.',
    ],
    engineering: [
      'Abrasivo — use bico hardened para graus reforçados CF/GF.',
      'Impressora fechada recomendada para PC e materiais engineering de alta temperatura.',
      'Siga o TDS para secagem e temperatura visando melhor adesão entre camadas.',
    ],
  },
  es: {
    petg: [
      'Almacenamiento seco recomendado; PETG es higroscópico — reseque si se expone a humedad.',
      'Adhesión moderada a la cama; use barra de pegamento o PEI para piezas planas grandes.',
      'Buena ventilación; evite temperatura excesiva del nozzle para reducir stringing.',
    ],
    pla: [
      'Mantenga el filamento seco; PLA absorbe humedad y puede causar popping o capas débiles.',
      'No apto para altas temperaturas o carga exterior prolongada — HDT típicamente ~55–60°C.',
      'Use enfriamiento de pieza adecuado; overhangs grandes pueden requerir supports.',
    ],
    abs: [
      'Imprima en área bien ventilada; ABS puede emitir olores durante la impresión.',
      'Cámara cerrada recomendada para reducir warping y cracking.',
      'Evite corrientes de aire; use brim o raft en piezas planas grandes si es necesario.',
    ],
    flexible: [
      'Imprima lentamente (20–40 mm/s) con direct drive preferido para TPU.',
      'Mantenga el filamento seco; materiales flexibles son sensibles a la humedad.',
      'Desactive retraction o use retraction mínima para evitar atascos.',
    ],
    engineering: [
      'Abrasivo — use nozzle hardened para grados reforzados CF/GF.',
      'Impresora cerrada recomendada para PC y materiales engineering de alta temperatura.',
      'Siga el TDS para secado y temperatura con mejor adhesión entre capas.',
    ],
  },
  ar: {
    petg: [
      'يُنصح بالتخزين الجاف؛ PETG مادة لامسة للرطوبة — أعد التجفيف عند التعرض للرطوبة.',
      'التصاق متوسط بالسرير؛ استخدم غراء stick أو PEI للقطع المسطحة الكبيرة.',
      'تهوية جيدة؛ تجنب درجة حرارة nozzle المفرطة لتقليل stringing.',
    ],
    pla: [
      'احفظ filament جافًا؛ PLA يمتص الرطوبة وقد يسبب popping أو طبقات ضعيفة.',
      'غير مناسب للحرارة العالية أو الحمل الخارجي طويل الأمد — HDT عادة ~55–60°C.',
      'استخدم تبريد part كافٍ؛ قد تتطلب overhangs الكبيرة supports.',
    ],
    abs: [
      'اطبع في منطقة جيدة التهوية؛ ABS قد ينبعث منه روائح أثناء الطباعة.',
      'يُنصح بغرفة مغلقة لتقليل warping و cracking.',
      'تجنب التيارات الهوائية؛ استخدم brim أو raft للقطع المسطحة الكبيرة عند الحاجة.',
    ],
    flexible: [
      'اطبع ببطء (20–40 mm/s) مع تفضيل direct drive لـ TPU.',
      'احفظ filament جافًا؛ المواد المرنة حساسة للرطوبة.',
      'عطّل retraction أو استخدم retraction minimal لتجنب الانسداد.',
    ],
    engineering: [
      'مادة abrasive — استخدم nozzle hardened لدرجات CF/GF المعززة.',
      'يُنصح بطابعة مغلقة لـ PC ومواد engineering عالية الحرارة.',
      'اتبع TDS للتجفيف وإعدادات الحرارة لأفضل التصاق بين الطبقات.',
    ],
  },
  'zh-TW': {
    petg: [
      '建議乾燥保存；PETG 易吸潮，受潮後需重新烘乾。',
      '底床附著力適中，大平面件可使用固體膠或 PEI 板。',
      '保持通風，避免噴嘴溫度過高導致拉絲。',
    ],
    pla: [
      '保持乾燥存放；PLA 吸潮後易出現氣泡、層間結合弱。',
      '不適合長期高溫或戶外承重（熱變形約 55–60°C）。',
      '確保冷卻；大懸垂結構建議加支撐。',
    ],
    abs: [
      '請在通風環境列印；ABS 列印時可能產生氣味。',
      '建議使用封閉腔體，減少翹曲與開裂。',
      '避免直吹風；大平面可加 brim 或 raft。',
    ],
    flexible: [
      'TPU 建議低速列印（20–40 mm/s），直驅擠出更穩定。',
      '保持乾燥；柔性材料對濕度敏感。',
      '減少回抽或關閉回抽，避免堵頭。',
    ],
    engineering: [
      '碳纖/玻纖類磨損噴嘴，建議使用硬化鋼噴嘴。',
      'PC 等工程料建議封閉印表機並按 TDS 烘乾。',
      '按 TDS 溫度與速度設定，確保層間結合。',
    ],
  },
  de: {
    petg: [
      'Trockene Lagerung empfohlen; PETG ist hygroskopisch — bei Feuchtigkeitsexposition nachtrocknen.',
      'Mäßige Betthaftung; Klebestift oder PEI für große flache Teile verwenden.',
      'Gute Belüftung; übermäßige Nozzle-Temperatur vermeiden, um Stringing zu reduzieren.',
    ],
    pla: [
      'Filament trocken lagern; PLA nimmt Feuchtigkeit auf und kann Popping oder schwache Schichten verursachen.',
      'Nicht für hohe Temperaturen oder dauerhafte Außenlast — HDT typischerweise ~55–60°C.',
      'Ausreichende Part-Cooling nutzen; große Overhangs benötigen ggf. Supports.',
    ],
    abs: [
      'In gut belüfteter Umgebung drucken; ABS kann beim Drucken Gerüche abgeben.',
      'Geschlossene Kammer empfohlen, um Warping und Cracking zu reduzieren.',
      'Zugluft vermeiden; bei großen flachen Teilen ggf. Brim oder Raft verwenden.',
    ],
    flexible: [
      'Langsam drucken (20–40 mm/s); Direct Drive für TPU bevorzugt.',
      'Filament trocken lagern; flexible Materialien sind feuchtigkeitsempfindlich.',
      'Retraction deaktivieren oder minimal halten, um Verstopfungen zu vermeiden.',
    ],
    engineering: [
      'Abrasiv — Hardened-Nozzle für CF/GF-verstärkte Grade verwenden.',
      'Geschlossener Drucker empfohlen für PC und hochtemperaturfähige Engineering-Materialien.',
      'TDS-Trocknung und Temperaturvorgaben für optimale Schichtadhesion befolgen.',
    ],
  },
  fr: {
    petg: [
      'Stockage sec recommandé ; PETG est hygroscopique — reséchez en cas d\'exposition à l\'humidité.',
      'Adhérence au plateau modérée ; utilisez de la colle stick ou du PEI pour les grandes pièces plates.',
      'Bonne ventilation ; évitez une température de nozzle excessive pour réduire le stringing.',
    ],
    pla: [
      'Conservez le filament au sec ; PLA absorbe l\'humidité et peut provoquer du popping ou des couches faibles.',
      'Non adapté aux charges à haute chaleur ou en extérieur prolongé — HDT typiquement ~55–60°C.',
      'Utilisez un refroidissement de pièce adéquat ; les grands overhangs peuvent nécessiter des supports.',
    ],
    abs: [
      'Imprimez dans un espace bien ventilé ; ABS peut émettre des odeurs pendant l\'impression.',
      'Chambre fermée recommandée pour réduire le warping et le cracking.',
      'Évitez les courants d\'air ; utilisez un brim ou raft sur les grandes pièces plates si nécessaire.',
    ],
    flexible: [
      'Imprimez lentement (20–40 mm/s) avec direct drive de préférence pour TPU.',
      'Conservez le filament au sec ; les matériaux flexibles sont sensibles à l\'humidité.',
      'Désactivez le retraction ou utilisez un retraction minimal pour éviter les bourrages.',
    ],
    engineering: [
      'Abrasif — utilisez une nozzle hardened pour les grades renforcés CF/GF.',
      'Imprimante fermée recommandée pour PC et matériaux engineering haute température.',
      'Suivez le TDS pour le séchage et les réglages de température afin d\'optimiser l\'adhésion inter-couches.',
    ],
  },
  hi: {
    petg: [
      'सूखा भंडारण अनुशंसित; PETG hygroscopic है — नमी से संपर्क होने पर पुनः सुखाएँ।',
      'मध्यम bed adhesion; बड़े सपाट parts के लिए glue stick या PEI उपयोग करें।',
      'अच्छा ventilation; stringing कम करने के लिए अत्यधिक nozzle तापमान से बचें।',
    ],
    pla: [
      'Filament को सूखा रखें; PLA नमी सोखता है और popping या कमज़ोर layers का कारण बन सकता है।',
      'उच्च ताप या दीर्घकालिक outdoor load के लिए उपयुक्त नहीं — HDT आमतौर पर ~55–60°C।',
      'पर्याप्त part cooling उपयोग करें; बड़े overhangs के लिए supports की आवश्यकता हो सकती है।',
    ],
    abs: [
      'अच्छी ventilation वाले क्षेत्र में प्रिंट करें; ABS प्रिंटिंग के दौरान गंध उत्पन्न कर सकता है।',
      'warping और cracking कम करने के लिए enclosed chamber अनुशंसित।',
      'हवा के झोंके से बचें; आवश्यकता होने पर बड़े सपाट parts पर brim या raft उपयोग करें।',
    ],
    flexible: [
      'धीरे प्रिंट करें (20–40 mm/s); TPU के लिए direct drive पसंदीदा।',
      'Filament को सूखा रखें; flexible सामग्री नमी के प्रति संवेदनशील है।',
      'jam से बचने के लिए retraction बंद करें या minimal retraction उपयोग करें।',
    ],
    engineering: [
      'Abrasive — CF/GF reinforced grades के लिए hardened nozzle उपयोग करें।',
      'PC और high-temp engineering materials के लिए enclosed printer अनुशंसित।',
      'सर्वोत्तम layer adhesion के लिए TDS drying और temperature settings का पालन करें।',
    ],
  },
};
