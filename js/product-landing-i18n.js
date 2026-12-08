/**
 * Localize PRODUCT_LANDING structured fields (spec labels, OEM, compare table, generic FAQ).
 * Long English overviews are NOT copied onto non-en pages — ProductI18n uses localized detail instead.
 */
const ProductLandingI18n = (function () {
  'use strict';

  const ROWS = [
    ['Diameter', { th: 'เส้นผ่านศูนย์กลาง', ja: '直径', ru: 'Диаметр', id: 'Diameter', vi: 'Đường kính', ko: '직경', 'pt-BR': 'Diâmetro', es: 'Diámetro', ar: 'القطر', 'zh-TW': '線徑', de: 'Durchmesser', fr: 'Diamètre', hi: 'व्यास' }],
    ['Print temperature', { th: 'อุณหภูมิหัวพิมพ์', ja: '印刷温度', ru: 'Температура печати', id: 'Suhu cetak', vi: 'Nhiệt độ in', ko: '출력 온도', 'pt-BR': 'Temperatura de impressão', es: 'Temperatura de impresión', ar: 'درجة حرارة الطباعة', 'zh-TW': '列印溫度', de: 'Drucktemperatur', fr: 'Température d’impression', hi: 'प्रिंट तापमान' }],
    ['Bed temperature', { th: 'อุณหภูมิฐาน', ja: 'ベッド温度', ru: 'Температура стола', id: 'Suhu bed', vi: 'Nhiệt độ bàn', ko: '베드 온도', 'pt-BR': 'Temperatura da mesa', es: 'Temperatura de cama', ar: 'درجة حرارة السرير', 'zh-TW': '熱床溫度', de: 'Betttemperatur', fr: 'Température du plateau', hi: 'बेड तापमान' }],
    ['HDT', { th: 'HDT', ja: 'HDT', ru: 'HDT', id: 'HDT', vi: 'HDT', ko: 'HDT', 'pt-BR': 'HDT', es: 'HDT', ar: 'HDT', 'zh-TW': 'HDT', de: 'HDT', fr: 'HDT', hi: 'HDT' }],
    ['HDT / Flex', { th: 'HDT / งอ', ja: 'HDT / 曲げ', ru: 'HDT / изгиб', id: 'HDT / lentur', vi: 'HDT / uốn', ko: 'HDT / 굴곡', 'pt-BR': 'HDT / flexão', es: 'HDT / flexión', ar: 'HDT / انحناء', 'zh-TW': 'HDT / 彎曲', de: 'HDT / Biegung', fr: 'HDT / flexion', hi: 'HDT / लचीलापन' }],
    ['Impact / Flex', { th: 'กระแทก / งอ', ja: '衝撃 / 曲げ', ru: 'Удар / изгиб', id: 'Impak / lentur', vi: 'Va đập / uốn', ko: '충격 / 굴곡', 'pt-BR': 'Impacto / flexão', es: 'Impacto / flexión', ar: 'صدمة / انحناء', 'zh-TW': '衝擊 / 彎曲', de: 'Schlag / Biegung', fr: 'Choc / flexion', hi: 'प्रभाव / झुकाव' }],
    ['Impact', { th: 'แรงกระแทก', ja: '衝撃', ru: 'Удар', id: 'Impak', vi: 'Va đập', ko: '충격', 'pt-BR': 'Impacto', es: 'Impacto', ar: 'الصدمة', 'zh-TW': '衝擊', de: 'Schlagzähigkeit', fr: 'Choc', hi: 'प्रभाव' }],
    ['Colors', { th: 'สี', ja: '色数', ru: 'Цвета', id: 'Warna', vi: 'Màu', ko: '색상', 'pt-BR': 'Cores', es: 'Colores', ar: 'الألوان', 'zh-TW': '顏色', de: 'Farben', fr: 'Couleurs', hi: 'रंग' }],
    ['Color', { th: 'สี', ja: '色', ru: 'Цвет', id: 'Warna', vi: 'Màu', ko: '색', 'pt-BR': 'Cor', es: 'Color', ar: 'اللون', 'zh-TW': '顏色', de: 'Farbe', fr: 'Couleur', hi: 'रंग' }],
    ['MOQ / Docs', { th: 'MOQ / เอกสาร', ja: 'MOQ / 書類', ru: 'MOQ / документы', id: 'MOQ / dokumen', vi: 'MOQ / hồ sơ', ko: 'MOQ / 서류', 'pt-BR': 'MOQ / docs', es: 'MOQ / docs', ar: 'MOQ / مستندات', 'zh-TW': 'MOQ / 文件', de: 'MOQ / Docs', fr: 'MOQ / docs', hi: 'MOQ / दस्तावेज़' }],
    ['MOQ', { th: 'MOQ', ja: 'MOQ', ru: 'MOQ', id: 'MOQ', vi: 'MOQ', ko: 'MOQ', 'pt-BR': 'MOQ', es: 'MOQ', ar: 'MOQ', 'zh-TW': 'MOQ', de: 'MOQ', fr: 'MOQ', hi: 'MOQ' }],
    ['Nozzle', { th: 'หัวฉีด', ja: 'ノズル', ru: 'Сопло', id: 'Nozzle', vi: 'Vòi phun', ko: '노즐', 'pt-BR': 'Bico', es: 'Boquilla', ar: 'الفوهة', 'zh-TW': '噴嘴', de: 'Düse', fr: 'Buse', hi: 'नोजल' }],
    ['Hardness', { th: 'ความแข็ง', ja: '硬度', ru: 'Твёрдость', id: 'Kekerasan', vi: 'Độ cứng', ko: '경도', 'pt-BR': 'Dureza', es: 'Dureza', ar: 'الصلادة', 'zh-TW': '硬度', de: 'Härte', fr: 'Dureté', hi: 'कठोरता' }],
    ['Chamber', { th: 'ห้องปิด', ja: 'チャンバー', ru: 'Камера', id: 'Chamber', vi: 'Buồng kín', ko: '챔버', 'pt-BR': 'Câmara', es: 'Cámara', ar: 'الحجرة', 'zh-TW': '封閉腔', de: 'Kammer', fr: 'Chambre', hi: 'चैम्बर' }],
    ['Extruder', { th: 'เอ็กซ์ทรูเดอร์', ja: 'エクストルーダー', ru: 'Экструдер', id: 'Extruder', vi: 'Máy đùn', ko: '익스트루더', 'pt-BR': 'Extrusora', es: 'Extrusor', ar: 'الطارد', 'zh-TW': '擠出機', de: 'Extruder', fr: 'Extrudeuse', hi: 'एक्सट्रूडर' }],
    ['Filler', { th: 'สารเติม', ja: 'フィラー', ru: 'Наполнитель', id: 'Filler', vi: 'Chất độn', ko: '필러', 'pt-BR': 'Carga', es: 'Carga', ar: 'الحشو', 'zh-TW': '填料', de: 'Füllstoff', fr: 'Charge', hi: 'फिलर' }],
    ['Finish', { th: 'ผิวสำเร็จ', ja: '表面仕上げ', ru: 'Отделка', id: 'Finishing', vi: 'Bề mặt', ko: '마감', 'pt-BR': 'Acabamento', es: 'Acabado', ar: 'التشطيب', 'zh-TW': '表面', de: 'Oberfläche', fr: 'Finition', hi: 'फिनिश' }],
    ['Function', { th: 'หน้าที่', ja: '機能', ru: 'Функция', id: 'Fungsi', vi: 'Chức năng', ko: '기능', 'pt-BR': 'Função', es: 'Función', ar: 'الوظيفة', 'zh-TW': '功能', de: 'Funktion', fr: 'Fonction', hi: 'कार्य' }],
    ['Optical', { th: 'แสง/ใส', ja: '光学', ru: 'Оптика', id: 'Optik', vi: 'Quang học', ko: '광학', 'pt-BR': 'Ótico', es: 'Óptico', ar: 'بصري', 'zh-TW': '光學', de: 'Optik', fr: 'Optique', hi: 'ऑप्टिकल' }],
    ['Speed', { th: 'ความเร็ว', ja: '速度', ru: 'Скорость', id: 'Kecepatan', vi: 'Tốc độ', ko: '속도', 'pt-BR': 'Velocidade', es: 'Velocidad', ar: 'السرعة', 'zh-TW': '速度', de: 'Geschwindigkeit', fr: 'Vitesse', hi: 'गति' }],
    ['UV', { th: 'UV', ja: 'UV', ru: 'УФ', id: 'UV', vi: 'UV', ko: 'UV', 'pt-BR': 'UV', es: 'UV', ar: 'UV', 'zh-TW': 'UV', de: 'UV', fr: 'UV', hi: 'UV' }],
    ['on request', { th: 'ตามคำขอ', ja: 'ご相談', ru: 'по запросу', id: 'atas permintaan', vi: 'theo yêu cầu', ko: '요청 시', 'pt-BR': 'sob consulta', es: 'bajo pedido', ar: 'عند الطلب', 'zh-TW': '可詢', de: 'auf Anfrage', fr: 'sur demande', hi: 'अनुरोध पर' }],
    ['Spooled 1 kg with custom label / logo', { th: 'สปูล 1 กก. พร้อมฉลาก/โลโก้ตามสั่ง', ja: '1 kgスプール＋カスタムラベル/ロゴ', ru: 'Катушка 1 кг с этикеткой / логотипом', id: 'Spool 1 kg dengan label/logo kustom', vi: 'Cuộn 1 kg + nhãn/logo tùy chỉnh', ko: '1 kg 스풀 + 맞춤 라벨/로고', 'pt-BR': 'Carretel 1 kg com rótulo/logo', es: 'Bobina 1 kg con etiqueta/logo', ar: 'بكرة 1 كغ مع ملصق/شعار مخصص', 'zh-TW': '帶盤 1 kg + 客製標籤 / Logo', de: '1-kg-Spule mit Etikett/Logo', fr: 'Bobine 1 kg avec étiquette/logo', hi: '1 किग्रा स्पूल + कस्टम लेबल/लोगो' }],
    ['Spool-less, cardboard spool, or refill formats', { th: 'ไม่มีสปูล / สปูลกระดาษ / refill', ja: 'スプールなし / 紙スプール / Refill', ru: 'Без катушки / картон / refill', id: 'Tanpa spool / kardus / refill', vi: 'Không ống / ống giấy / refill', ko: '무스풀 / 종이 스풀 / 리필', 'pt-BR': 'Sem carretel / papelão / refill', es: 'Sin bobina / cartón / refill', ar: 'بدون بكرة / كرتون / refill', 'zh-TW': '無盤 / 紙盤 / Refill', de: 'Spulenlos / Pappe / Refill', fr: 'Sans bobine / carton / refill', hi: 'स्पूल रहित / गत्ता / रिफिल' }],
    ['Retail color box, barcode, and insert card', { th: 'กล่องสีปลีก บาร์โค้ด และการ์ดแทรก', ja: '小売カラー箱・バーコード・説明カード', ru: 'Розничная коробка, штрихкод, вкладыш', id: 'Kotak retail, barcode, dan kartu sisipan', vi: 'Hộp màu bán lẻ, mã vạch, tờ lót', ko: '리테일 컬러박스, 바코드, 삽입 카드', 'pt-BR': 'Caixa colorida, código de barras e cartão', es: 'Caja de color, código de barras e inserto', ar: 'علبة تجزئة وباركود وبطاقة إدراج', 'zh-TW': '零售彩盒、條碼與說明插頁', de: 'Retail-Farbkarton, Barcode, Beileger', fr: 'Boîte couleur, code-barres et carte', hi: 'रिटेल कलर बॉक्स, बारकोड, इंसर्ट' }],
    ['MOQ 50 kg · FOB Foshan · TDS / COA / MSDS', { th: 'MOQ 50 กก. · FOB Foshan · TDS / COA / MSDS', ja: 'MOQ 50 kg · FOB 仏山 · TDS / COA / MSDS', ru: 'MOQ 50 кг · FOB Фошань · TDS / COA / MSDS', id: 'MOQ 50 kg · FOB Foshan · TDS / COA / MSDS', vi: 'MOQ 50 kg · FOB Phật Sơn · TDS / COA / MSDS', ko: 'MOQ 50 kg · FOB 포산 · TDS / COA / MSDS', 'pt-BR': 'MOQ 50 kg · FOB Foshan · TDS / COA / MSDS', es: 'MOQ 50 kg · FOB Foshan · TDS / COA / MSDS', ar: 'MOQ 50 كغ · FOB فوشان · TDS / COA / MSDS', 'zh-TW': 'MOQ 50 kg · FOB 佛山 · TDS / COA / MSDS', de: 'MOQ 50 kg · FOB Foshan · TDS / COA / MSDS', fr: 'MOQ 50 kg · FOB Foshan · TDS / COA / MSDS', hi: 'MOQ 50 kg · FOB Foshan · TDS / COA / MSDS' }],
    ['Printability', { th: 'พิมพ์ง่าย', ja: '印刷しやすさ', ru: 'Печатаемость', id: 'Kemudahan cetak', vi: 'Dễ in', ko: '출력성', 'pt-BR': 'Facilidade de impressão', es: 'Facilidad de impresión', ar: 'سهولة الطباعة', 'zh-TW': '列印難度', de: 'Druckbarkeit', fr: 'Facilité d’impression', hi: 'प्रिंटेबिलिटी' }],
    ['Print difficulty', { th: 'ความยากในการพิมพ์', ja: '印刷難度', ru: 'Сложность печати', id: 'Kesulitan cetak', vi: 'Độ khó in', ko: '출력 난이도', 'pt-BR': 'Dificuldade de impressão', es: 'Dificultad de impresión', ar: 'صعوبة الطباعة', 'zh-TW': '列印難度', de: 'Druckschwierigkeit', fr: 'Difficulté d’impression', hi: 'प्रिंट कठिनाई' }],
    ['Easy', { th: 'ง่าย', ja: '易', ru: 'Легко', id: 'Mudah', vi: 'Dễ', ko: '쉬움', 'pt-BR': 'Fácil', es: 'Fácil', ar: 'سهل', 'zh-TW': '易', de: 'Leicht', fr: 'Facile', hi: 'आसान' }],
    ['Easiest', { th: 'ง่ายสุด', ja: '最も易しい', ru: 'Самое лёгкое', id: 'Paling mudah', vi: 'Dễ nhất', ko: '가장 쉬움', 'pt-BR': 'Mais fácil', es: 'Más fácil', ar: 'الأسهل', 'zh-TW': '最易', de: 'Am einfachsten', fr: 'Le plus facile', hi: 'सबसे आसान' }],
    ['Medium', { th: 'ปานกลาง', ja: '中', ru: 'Средне', id: 'Sedang', vi: 'Trung bình', ko: '보통', 'pt-BR': 'Médio', es: 'Medio', ar: 'متوسط', 'zh-TW': '中', de: 'Mittel', fr: 'Moyen', hi: 'मध्यम' }],
    ['Medium–high', { th: 'ปานกลาง–สูง', ja: '中〜高', ru: 'Средне–высоко', id: 'Sedang–tinggi', vi: 'Trung–cao', ko: '중~고', 'pt-BR': 'Médio–alto', es: 'Medio–alto', ar: 'متوسط–عالٍ', 'zh-TW': '中–高', de: 'Mittel–hoch', fr: 'Moyen–élevé', hi: 'मध्यम–उच्च' }],
    ['Harder', { th: 'ยากกว่า', ja: 'より難しい', ru: 'Сложнее', id: 'Lebih sulit', vi: 'Khó hơn', ko: '더 어려움', 'pt-BR': 'Mais difícil', es: 'Más difícil', ar: 'أصعب', 'zh-TW': '較難', de: 'Schwerer', fr: 'Plus difficile', hi: 'अधिक कठिन' }],
    ['Harder (enclosure)', { th: 'ยากกว่า (ควรมีห้องปิด)', ja: 'より難しい（密閉推奨）', ru: 'Сложнее (камера)', id: 'Lebih sulit (enclosure)', vi: 'Khó hơn (buồng kín)', ko: '더 어려움(밀폐 권장)', 'pt-BR': 'Mais difícil (câmara)', es: 'Más difícil (cámara)', ar: 'أصعب (حجرة مغلقة)', 'zh-TW': '較難（建議封閉腔）', de: 'Schwerer (Gehäuse)', fr: 'Plus difficile (enceinte)', hi: 'अधिक कठिन (एनक्लोजर)' }],
    ['Harder / slower', { th: 'ยากกว่า / ช้ากว่า', ja: 'より難しい / 遅い', ru: 'Сложнее / медленнее', id: 'Lebih sulit / lambat', vi: 'Khó hơn / chậm hơn', ko: '더 어려움 / 느림', 'pt-BR': 'Mais difícil / lento', es: 'Más difícil / lento', ar: 'أصعب / أبطأ', 'zh-TW': '較難 / 較慢', de: 'Schwerer / langsamer', fr: 'Plus difficile / lent', hi: 'अधिक कठिन / धीमा' }],
    ['Hard', { th: 'ยาก', ja: '難', ru: 'Сложно', id: 'Sulit', vi: 'Khó', ko: '어려움', 'pt-BR': 'Difícil', es: 'Difícil', ar: 'صعب', 'zh-TW': '難', de: 'Schwer', fr: 'Difficile', hi: 'कठिन' }],
    ['Hardest', { th: 'ยากสุด', ja: '最も難しい', ru: 'Самое сложное', id: 'Paling sulit', vi: 'Khó nhất', ko: '가장 어려움', 'pt-BR': 'Mais difícil', es: 'Más difícil', ar: 'الأصعب', 'zh-TW': '最難', de: 'Am schwersten', fr: 'Le plus difficile', hi: 'सबसे कठिन' }],
    ['Best for', { th: 'เหมาะสำหรับ', ja: '向いている用途', ru: 'Лучше для', id: 'Terbaik untuk', vi: 'Phù hợp', ko: '적합한 용도', 'pt-BR': 'Melhor para', es: 'Mejor para', ar: 'الأنسب لـ', 'zh-TW': '更適合', de: 'Am besten für', fr: 'Idéal pour', hi: 'सर्वश्रेष्ठ' }],
    ['Best channel', { th: 'ช่องทางที่เหมาะ', ja: 'チャネル定位', ru: 'Канал', id: 'Kanal terbaik', vi: 'Kênh phù hợp', ko: '채널 포지션', 'pt-BR': 'Melhor canal', es: 'Mejor canal', ar: 'أفضل قناة', 'zh-TW': '通路定位', de: 'Bester Kanal', fr: 'Meilleur canal', hi: 'सर्वोत्तम चैनल' }],
    ['This SKU', { th: 'SKU นี้', ja: '本SKU', ru: 'Этот SKU', id: 'SKU ini', vi: 'SKU này', ko: '이 SKU', 'pt-BR': 'Este SKU', es: 'Este SKU', ar: 'هذا الـ SKU', 'zh-TW': '本 SKU', de: 'Dieser SKU', fr: 'Ce SKU', hi: 'यह SKU' }],
    ['When to upgrade', { th: 'เมื่อใดควรอัปเกรด', ja: 'いつ上げるか', ru: 'Когда апгрейдить', id: 'Kapan upgrade', vi: 'Khi nào nâng cấp', ko: '언제 업그레이드', 'pt-BR': 'Quando subir', es: 'Cuándo subir', ar: 'متى للترقية', 'zh-TW': '何時升級', de: 'Wann upgraden', fr: 'Quand monter en gamme', hi: 'कब अपग्रेड' }],
    ['See specs', { th: 'ดูสเปก', ja: '仕様を参照', ru: 'См. спецификации', id: 'Lihat spek', vi: 'Xem thông số', ko: '사양 참고', 'pt-BR': 'Ver specs', es: 'Ver specs', ar: 'انظر المواصفات', 'zh-TW': '見參數表', de: 'Siehe Specs', fr: 'Voir specs', hi: 'स्पेक देखें' }],
    ['See overview', { th: 'ดูภาพรวม', ja: '概要を参照', ru: 'См. обзор', id: 'Lihat ikhtisar', vi: 'Xem tổng quan', ko: '개요 참고', 'pt-BR': 'Ver visão geral', es: 'Ver resumen', ar: 'انظر النظرة العامة', 'zh-TW': '見概述', de: 'Siehe Überblick', fr: 'Voir aperçu', hi: 'अवलोकन देखें' }],
    ['See tips', { th: 'ดูเคล็ดลับ', ja: '印刷のポイントを参照', ru: 'См. советы', id: 'Lihat tips', vi: 'Xem mẹo', ko: '팁 참고', 'pt-BR': 'Ver dicas', es: 'Ver consejos', ar: 'انظر النصائح', 'zh-TW': '見列印建議', de: 'Siehe Tipps', fr: 'Voir conseils', hi: 'टिप्स देखें' }],
    ['Stiffness', { th: 'ความแข็งเกร็ง', ja: '剛性', ru: 'Жёсткость', id: 'Kekakuan', vi: 'Độ cứng', ko: '강성', 'pt-BR': 'Rigidez', es: 'Rigidez', ar: 'الصلابة', 'zh-TW': '剛度', de: 'Steifigkeit', fr: 'Rigidité', hi: 'कठोरता' }],
    ['Higher', { th: 'สูงกว่า', ja: 'より高い', ru: 'Выше', id: 'Lebih tinggi', vi: 'Cao hơn', ko: '더 높음', 'pt-BR': 'Maior', es: 'Mayor', ar: 'أعلى', 'zh-TW': '更高', de: 'Höher', fr: 'Plus élevé', hi: 'अधिक' }],
    ['Baseline', { th: 'ค่าพื้นฐาน', ja: '基準', ru: 'База', id: 'Dasar', vi: 'Mốc cơ sở', ko: '기준', 'pt-BR': 'Linha de base', es: 'Línea base', ar: 'الأساس', 'zh-TW': '基準', de: 'Basis', fr: 'Référence', hi: 'आधार रेखा' }],
    ['Toughness', { th: 'ความเหนียว', ja: '靭性', ru: 'Вязкость', id: 'Ketangguhan', vi: 'Độ dai', ko: '인성', 'pt-BR': 'Tenacidade', es: 'Tenacidad', ar: 'المتانة', 'zh-TW': '韌性', de: 'Zähigkeit', fr: 'Ténacité', hi: 'टफनेस' }],
    ['Heat', { th: 'ความร้อน', ja: '耐熱', ru: 'Тепло', id: 'Panas', vi: 'Nhiệt', ko: '내열', 'pt-BR': 'Calor', es: 'Calor', ar: 'الحرارة', 'zh-TW': '耐熱', de: 'Wärme', fr: 'Chaleur', hi: 'ऊष्मा' }],
    ['Feel', { th: 'สัมผัส', ja: '手感', ru: 'Ощущение', id: 'Rasa', vi: 'Cảm giác', ko: '촉감', 'pt-BR': 'Toque', es: 'Tacto', ar: 'الملمس', 'zh-TW': '手感', de: 'Griff', fr: 'Toucher', hi: 'अनुभव' }],
    ['Yes', { th: 'ใช่', ja: 'はい', ru: 'Да', id: 'Ya', vi: 'Có', ko: '예', 'pt-BR': 'Sim', es: 'Sí', ar: 'نعم', 'zh-TW': '是', de: 'Ja', fr: 'Oui', hi: 'हाँ' }],
    ['No', { th: 'ไม่', ja: 'いいえ', ru: 'Нет', id: 'Tidak', vi: 'Không', ko: '아니오', 'pt-BR': 'Não', es: 'No', ar: 'لا', 'zh-TW': '否', de: 'Nein', fr: 'Non', hi: 'नहीं' }],
    ['Good', { th: 'ดี', ja: '良い', ru: 'Хорошо', id: 'Baik', vi: 'Tốt', ko: '좋음', 'pt-BR': 'Bom', es: 'Bueno', ar: 'جيد', 'zh-TW': '良', de: 'Gut', fr: 'Bon', hi: 'अच्छा' }],
    ['Poor', { th: 'ต่ำ', ja: '弱い', ru: 'Слабо', id: 'Lemah', vi: 'Yếu', ko: '약함', 'pt-BR': 'Fraco', es: 'Débil', ar: 'ضعيف', 'zh-TW': '弱', de: 'Schwach', fr: 'Faible', hi: 'कमज़ोर' }],
    ['High', { th: 'สูง', ja: '高い', ru: 'Высоко', id: 'Tinggi', vi: 'Cao', ko: '높음', 'pt-BR': 'Alto', es: 'Alto', ar: 'عالٍ', 'zh-TW': '高', de: 'Hoch', fr: 'Élevé', hi: 'उच्च' }],
    ['Very high', { th: 'สูงมาก', ja: '非常に高い', ru: 'Очень высоко', id: 'Sangat tinggi', vi: 'Rất cao', ko: '매우 높음', 'pt-BR': 'Muito alto', es: 'Muy alto', ar: 'عالٍ جدًا', 'zh-TW': '很高', de: 'Sehr hoch', fr: 'Très élevé', hi: 'बहुत उच्च' }],
    ['Strong', { th: 'แข็งแรง', ja: '強い', ru: 'Сильно', id: 'Kuat', vi: 'Mạnh', ko: '강함', 'pt-BR': 'Forte', es: 'Fuerte', ar: 'قوي', 'zh-TW': '強', de: 'Stark', fr: 'Fort', hi: 'मजबूत' }],
    ['Functional / display', { th: 'ชิ้นใช้งาน / โชว์', ja: '機能 / 展示', ru: 'Функция / витрина', id: 'Fungsional / display', vi: 'Chức năng / trưng bày', ko: '기능 / 전시', 'pt-BR': 'Funcional / display', es: 'Funcional / display', ar: 'وظيفي / عرض', 'zh-TW': '功能/展示', de: 'Funktion / Display', fr: 'Fonction / display', hi: 'फंक्शनल / डिस्प्ले' }],
    ['Tough PLA parts', { th: 'ชิ้น PLA เหนียว', ja: '増靭PLA部品', ru: 'Прочные PLA-детали', id: 'Suku PLA lebih kuat', vi: 'Chi tiết PLA dai', ko: '강화 PLA 부품', 'pt-BR': 'Peças PLA mais resistentes', es: 'Piezas PLA más tenaces', ar: 'قطع PLA أقوى', 'zh-TW': '增韌 PLA 件', de: 'Zähere PLA-Teile', fr: 'Pièces PLA plus tenaces', hi: 'मजबूत PLA पार्ट्स' }],
    ['Heat housings', { th: 'โครงทนร้อน', ja: '耐熱ハウジング', ru: 'Корпуса под нагрев', id: 'Housing tahan panas', vi: 'Vỏ chịu nhiệt', ko: '내열 하우징', 'pt-BR': 'Carcaças térmicas', es: 'Carcasas térmicas', ar: 'أغلفة حرارية', 'zh-TW': '耐熱外殼', de: 'Wärmegehäuse', fr: 'Boîtiers thermiques', hi: 'हीट हाउसिंग' }],
    ['Education upgrade', { th: 'อัปเกรดการศึกษา', ja: '教育向けアップグレード', ru: 'Апгрейд для образования', id: 'Upgrade edukasi', vi: 'Nâng cấp giáo dục', ko: '교육 업그레이드', 'pt-BR': 'Upgrade educacional', es: 'Mejora educativa', ar: 'ترقية تعليمية', 'zh-TW': '教育升級', de: 'Bildungs-Upgrade', fr: 'Montée éducative', hi: 'शिक्षा अपग्रेड' }],
    ['Functional margin', { th: 'ชิ้นใช้งานทำกำไร', ja: '機能用途の利益', ru: 'Функциональная маржа', id: 'Margin fungsional', vi: 'Biên chức năng', ko: '기능 마진', 'pt-BR': 'Margem funcional', es: 'Margen funcional', ar: 'هامش وظيفي', 'zh-TW': '功能利潤', de: 'Funktionale Marge', fr: 'Marge fonctionnelle', hi: 'फंक्शनल मार्जिन' }],
    ['Jigs / brackets / outdoor', { th: 'จิ๊ก / ขา / กลางแจ้ง', ja: '治具 / ブラケット / 屋外', ru: 'Кондукторы / кронштейны / улица', id: 'Jig / braket / outdoor', vi: 'Jig / giá / ngoài trời', ko: '지그 / 브래킷 / 실외', 'pt-BR': 'Gabaritos / suportes / externo', es: 'Útiles / soportes / exterior', ar: 'مثبتات / حوامل / خارجي', 'zh-TW': '治具 / 支架 / 戶外', de: 'Vorrichtungen / Bügel / Outdoor', fr: 'Montages / supports / extérieur', hi: 'जिग / ब्रैकेट / आउटडोर' }],
    ['Hardened steel recommended', { th: 'แนะนำหัวฉีดเหล็กแข็ง', ja: '硬化鋼ノズル推奨', ru: 'Рекомендуется закалённая сталь', id: 'Disarankan baja keras', vi: 'Khuyên dùng thép cứng', ko: '경화강 노즐 권장', 'pt-BR': 'Aço endurecido recomendado', es: 'Acero templado recomendado', ar: 'يُفضل فولاذ مقسّى', 'zh-TW': '建議硬化鋼噴嘴', de: 'Gehärteter Stahl empfohlen', fr: 'Acier trempé recommandé', hi: 'हार्डेन्ड स्टील अनुशंसित' }],
    ['Brass OK often', { th: 'ทองเหลืองใช้ได้บ่อย', ja: '黄銅でも可な場合が多い', ru: 'Латунь часто ок', id: 'Kuningan sering OK', vi: 'Đồng thau thường ổn', ko: '황동도 종종 가능', 'pt-BR': 'Latão geralmente ok', es: 'Latón a menudo vale', ar: 'النحاس غالباً مناسب', 'zh-TW': '黃銅常可', de: 'Messing oft OK', fr: 'Laiton souvent OK', hi: 'पीतल अक्सर ठीक' }],
    ['Abrasive fillers', { th: 'สารเติมขัดสี', ja: '研磨フィラー', ru: 'Абразивные наполнители', id: 'Filler abrasif', vi: 'Chất độn mài mòn', ko: '연마 필러', 'pt-BR': 'Cargas abrasivas', es: 'Cargas abrasivas', ar: 'حشوات كاشطة', 'zh-TW': '研磨填料', de: 'Schleifende Füllstoffe', fr: 'Charges abrasives', hi: 'अपघर्षक फिलर' }],
    ['Samples 1–2 spools', { th: 'ตัวอย่าง 1–2 สปูล', ja: 'サンプル 1–2 巻', ru: 'Образцы 1–2 катушки', id: 'Sampel 1–2 spool', vi: 'Mẫu 1–2 cuộn', ko: '샘플 1–2 스풀', 'pt-BR': 'Amostras 1–2 carretéis', es: 'Muestras 1–2 bobinas', ar: 'عينات 1–2 بكرة', 'zh-TW': '樣品 1–2 卷', de: 'Muster 1–2 Spulen', fr: 'Échantillons 1–2 bobines', hi: 'नमूने 1–2 स्पूल' }],
    ['Bend + hold shape', { th: 'งอได้และคงรูป', ja: '曲がっても形を保つ', ru: 'Гнётся и держит форму', id: 'Lentur dan jaga bentuk', vi: 'Uốn được, giữ form', ko: '구부러지며 형태 유지', 'pt-BR': 'Flexiona e mantém forma', es: 'Se dobla y mantiene forma', ar: 'ينحني ويحافظ على الشكل', 'zh-TW': '可彎保形', de: 'Biegt und hält Form', fr: 'Pliable et tient la forme', hi: 'मुड़कर आकार रखे' }],
    ['Softer damping', { th: 'นุ่มกว่า ซับแรง', ja: 'より柔らかく減衰', ru: 'Мягче, демпфирует', id: 'Lebih lembut meredam', vi: 'Mềm hơn, giảm chấn', ko: '더 부드럽고 댐핑', 'pt-BR': 'Mais macio, amortece', es: 'Más blando, amortigua', ar: 'أطرى ويمتص الصدمات', 'zh-TW': '更軟減震', de: 'Weicher, dämpft', fr: 'Plus souple, amortit', hi: 'नरम डंपिंग' }],
    ['Easier flex entry', { th: 'เริ่มต้นวัสดุยืดหยุ่นได้ง่าย', ja: 'フレキシブル入門向き', ru: 'Проще как вход в flex', id: 'Entri flex lebih mudah', vi: 'Dễ làm flex nhập môn', ko: '플렉스 입문용', 'pt-BR': 'Entrada flex mais fácil', es: 'Entrada flex más fácil', ar: 'أسهل كمدخل مرن', 'zh-TW': '柔性入門較易', de: 'Einfacherer Flex-Einstieg', fr: 'Entrée flex plus facile', hi: 'आसान फ्लेक्स एंट्री' }],
    ['Base polymer', { th: 'โพลิเมอร์ฐาน', ja: '基料', ru: 'Базовый полимер', id: 'Polimer dasar', vi: 'Polymer nền', ko: '기재 폴리머', 'pt-BR': 'Polímero base', es: 'Polímero base', ar: 'البوليمر الأساسي', 'zh-TW': '基料', de: 'Basispolymer', fr: 'Polymère de base', hi: 'बेस पॉलीमर' }],
    ['This CF/GF/PC', { th: 'CF/GF/PC นี้', ja: '本 CF/GF/PC', ru: 'Этот CF/GF/PC', id: 'CF/GF/PC ini', vi: 'CF/GF/PC này', ko: '이 CF/GF/PC', 'pt-BR': 'Este CF/GF/PC', es: 'Este CF/GF/PC', ar: 'هذا CF/GF/PC', 'zh-TW': '本 CF/GF/PC', de: 'Dieses CF/GF/PC', fr: 'Ce CF/GF/PC', hi: 'यह CF/GF/PC' }],
    ['Engineering grade vs standard', { th: 'เกรดวิศวกรรม vs มาตรฐาน', ja: 'エンジニアリング vs 標準', ru: 'Инженерный vs стандарт', id: 'Engineering vs standar', vi: 'Kỹ thuật vs tiêu chuẩn', ko: '엔지니어링 vs 표준', 'pt-BR': 'Engenharia vs padrão', es: 'Ingeniería vs estándar', ar: 'هندسي مقابل قياسي', 'zh-TW': '工程料 vs 基料', de: 'Engineering vs Standard', fr: 'Grade ingénierie vs standard', hi: 'इंजीनियरिंग बनाम मानक' }],
    ['PLA family pick guide', { th: 'คู่มือเลือกตระกูล PLA', ja: 'PLAシリーズ選定', ru: 'Гид по семейству PLA', id: 'Panduan keluarga PLA', vi: 'Chọn dòng PLA', ko: 'PLA 시리즈 선정', 'pt-BR': 'Guia da família PLA', es: 'Guía familia PLA', ar: 'دليل عائلة PLA', 'zh-TW': 'PLA 系列選型', de: 'PLA-Familienleitfaden', fr: 'Guide famille PLA', hi: 'PLA परिवार गाइड' }],
    ['PETG family vs PLA+', { th: 'ตระกูล PETG vs PLA+', ja: 'PETGシリーズ vs PLA+', ru: 'Семейство PETG vs PLA+', id: 'Keluarga PETG vs PLA+', vi: 'Dòng PETG vs PLA+', ko: 'PETG 시리즈 vs PLA+', 'pt-BR': 'Família PETG vs PLA+', es: 'Familia PETG vs PLA+', ar: 'عائلة PETG مقابل PLA+', 'zh-TW': 'PETG 系列 vs PLA+', de: 'PETG-Familie vs PLA+', fr: 'Famille PETG vs PLA+', hi: 'PETG परिवार बनाम PLA+' }],
    ['PETG vs PLA+ vs ABS', { th: 'PETG vs PLA+ vs ABS', ja: 'PETG vs PLA+ vs ABS', ru: 'PETG vs PLA+ vs ABS', id: 'PETG vs PLA+ vs ABS', vi: 'PETG vs PLA+ vs ABS', ko: 'PETG vs PLA+ vs ABS', 'pt-BR': 'PETG vs PLA+ vs ABS', es: 'PETG vs PLA+ vs ABS', ar: 'PETG vs PLA+ vs ABS', 'zh-TW': 'PETG vs PLA+ vs ABS', de: 'PETG vs PLA+ vs ABS', fr: 'PETG vs PLA+ vs ABS', hi: 'PETG vs PLA+ vs ABS' }],
    ['TPU hardness guide', { th: 'คู่มือความแข็ง TPU', ja: 'TPU硬度ガイド', ru: 'Гид по твёрдости TPU', id: 'Panduan kekerasan TPU', vi: 'Hướng dẫn độ cứng TPU', ko: 'TPU 경도 가이드', 'pt-BR': 'Guia de dureza TPU', es: 'Guía de dureza TPU', ar: 'دليل صلادة TPU', 'zh-TW': 'TPU 硬度選型', de: 'TPU-Härteleitfaden', fr: 'Guide dureté TPU', hi: 'TPU कठोरता गाइड' }],
    ['HDT (typ.)', { th: 'HDT (โดยทั่วไป)', ja: 'HDT（典型）', ru: 'HDT (тип.)', id: 'HDT (tip.)', vi: 'HDT (điển hình)', ko: 'HDT (전형)', 'pt-BR': 'HDT (típ.)', es: 'HDT (típ.)', ar: 'HDT (نمطي)', 'zh-TW': 'HDT（典型）', de: 'HDT (typ.)', fr: 'HDT (typ.)', hi: 'HDT (सामान्य)' }],
    ['Low–mid', { th: 'ต่ำ–กลาง', ja: '低〜中', ru: 'Низко–средне', id: 'Rendah–sedang', vi: 'Thấp–trung', ko: '저~중', 'pt-BR': 'Baixo–médio', es: 'Bajo–medio', ar: 'منخفض–متوسط', 'zh-TW': '低–中', de: 'Niedrig–mittel', fr: 'Faible–moyen', hi: 'कम–मध्यम' }],
    ['High interlayer', { th: 'ชั้นติดดี', ja: '層間が強い', ru: 'Сильный межслой', id: 'Lapisan kuat', vi: 'Liên lớp tốt', ko: '층간 강함', 'pt-BR': 'Intercamada alta', es: 'Intercapa alta', ar: 'ترابط طبقات قوي', 'zh-TW': '層間更強', de: 'Starke Zwischenschicht', fr: 'Intercouche élevée', hi: 'मजबूत इंटरलेयर' }],
    ['Higher than Basic', { th: 'สูงกว่า Basic', ja: 'Basicより高い', ru: 'Выше Basic', id: 'Lebih tinggi dari Basic', vi: 'Cao hơn Basic', ko: 'Basic보다 높음', 'pt-BR': 'Acima do Basic', es: 'Superior a Basic', ar: 'أعلى من Basic', 'zh-TW': '高於 Basic', de: 'Höher als Basic', fr: 'Supérieur au Basic', hi: 'Basic से अधिक' }],
    ['Everyday functional', { th: 'ชิ้นใช้งานประจำวัน', ja: '日常の機能部品', ru: 'Повседневные детали', id: 'Fungsional sehari-hari', vi: 'Chi tiết dùng hằng ngày', ko: '일상 기능 부품', 'pt-BR': 'Funcional do dia a dia', es: 'Funcional diario', ar: 'وظيفي يومي', 'zh-TW': '日常功能件', de: 'Alltägliche Funktionsteile', fr: 'Fonctionnel quotidien', hi: 'रोजमर्रा फंक्शनल' }],
    ['Electronics fixtures', { th: 'จิ๊กอิเล็กทรอนิกส์', ja: '電子治具', ru: 'Оснастка для электроники', id: 'Fixture elektronik', vi: 'Jig điện tử', ko: '전자 지그', 'pt-BR': 'Dispositivos eletrônicos', es: 'Útiles electrónicos', ar: 'مثبتات إلكترونية', 'zh-TW': '電子治具', de: 'Elektronik-Vorrichtungen', fr: 'Montages électronique', hi: 'इलेक्ट्रॉनिक्स फिक्स्चर' }],
    ['Static control', { th: 'ควบคุมไฟฟ้าสถิต', ja: '静電気対策', ru: 'Антистатик', id: 'Kontrol statis', vi: 'Kiểm soát tĩnh điện', ko: '정전기 제어', 'pt-BR': 'Controle estático', es: 'Control estático', ar: 'التحكم بالشحنات', 'zh-TW': '靜電控制', de: 'Statikkontrolle', fr: 'Contrôle statique', hi: 'स्टैटिक नियंत्रण' }],
    ['Same farm profiles + ESD check', { th: 'โปรไฟล์ฟาร์มเดียวกัน + ตรวจ ESD', ja: '同じファーム設定＋ESD確認', ru: 'Те же профили + проверка ESD', id: 'Profil farm sama + cek ESD', vi: 'Cùng profile farm + kiểm ESD', ko: '동일 팜 프로파일 + ESD 확인', 'pt-BR': 'Mesmos perfis + checagem ESD', es: 'Mismos perfiles + chequeo ESD', ar: 'نفس الملفات + فحص ESD', 'zh-TW': '同農場參數 + ESD 驗證', de: 'Gleiche Farm-Profile + ESD-Check', fr: 'Mêmes profils farm + contrôle ESD', hi: 'वही फार्म प्रोफाइल + ESD जांच' }],
    ['Outdoor UV', { th: 'กลางแจ้ง/UV', ja: '屋外UV', ru: 'УФ на улице', id: 'Outdoor UV', vi: 'Ngoài trời UV', ko: '실외 UV', 'pt-BR': 'UV externo', es: 'UV exterior', ar: 'أشعة UV خارجية', 'zh-TW': '戶外 UV', de: 'UV im Außenbereich', fr: 'UV extérieur', hi: 'आउटडोर UV' }],
    ['Outdoor OEM', { th: 'OEM กลางแจ้ง', ja: '屋外OEM', ru: 'Уличный OEM', id: 'OEM outdoor', vi: 'OEM ngoài trời', ko: '실외 OEM', 'pt-BR': 'OEM externo', es: 'OEM exterior', ar: 'OEM خارجي', 'zh-TW': '戶外 OEM', de: 'Outdoor-OEM', fr: 'OEM extérieur', hi: 'आउटडोर OEM' }],
    ['Indoor heat', { th: 'ความร้อนในร่ม', ja: '屋内の熱', ru: 'Тепло в помещении', id: 'Panas indoor', vi: 'Nhiệt trong nhà', ko: '실내 열', 'pt-BR': 'Calor interno', es: 'Calor interior', ar: 'حرارة داخلية', 'zh-TW': '室內熱', de: 'Wärme innen', fr: 'Chaleur intérieure', hi: 'इनडोर ऊष्मा' }],
    ['Fair short-term', { th: 'ระยะสั้นพอใช้', ja: '短期なら可', ru: 'Краткосрочно приемлемо', id: 'Jangka pendek cukup', vi: 'Ngắn hạn tạm được', ko: '단기 가능', 'pt-BR': 'Curto prazo ok', es: 'Corto plazo aceptable', ar: 'مقبول لقصير الأجل', 'zh-TW': '短期尚可', de: 'Kurzfristig akzeptabel', fr: 'Correct en court terme', hi: 'अल्प अवधि ठीक' }],
    ['Short cycles only', { th: 'รอบสั้นเท่านั้น', ja: '短サイクルのみ', ru: 'Только короткие циклы', id: 'Siklus pendek saja', vi: 'Chỉ chu kỳ ngắn', ko: '단기 사이클만', 'pt-BR': 'Só ciclos curtos', es: 'Solo ciclos cortos', ar: 'دورات قصيرة فقط', 'zh-TW': '僅短週期', de: 'Nur kurze Zyklen', fr: 'Cycles courts seulement', hi: 'केवल छोटे चक्र' }],
    ['Plant-based', { th: 'จากพืช', ja: '植物由来', ru: 'Растительное', id: 'Berbasis tanaman', vi: 'Nguồn thực vật', ko: '식물 기반', 'pt-BR': 'De origem vegetal', es: 'De origen vegetal', ar: 'نباتي المصدر', 'zh-TW': '植物基', de: 'Pflanzenbasiert', fr: 'Végétal', hi: 'पौधे आधारित' }],
    ['Fossil polyester', { th: 'โพลีเอสเตอร์ปิโตร', ja: '石油系ポリエステル', ru: 'Нефтяной полиэфир', id: 'Poliester fosil', vi: 'Polyester hóa thạch', ko: '석유계 폴리에스터', 'pt-BR': 'Poliéster fóssil', es: 'Poliéster fósil', ar: 'بوليستر أحفوري', 'zh-TW': '石油基聚酯', de: 'Fossiler Polyester', fr: 'Polyester fossile', hi: 'जीवाश्म पॉलिएस्टर' }],
    ['100% biobased', { th: 'ชีวภาพ 100%', ja: '100%バイオベース', ru: '100% биооснова', id: '100% biobased', vi: '100% gốc sinh học', ko: '100% 바이오베이스', 'pt-BR': '100% biobased', es: '100% de origen biológico', ar: '100% حيوي المصدر', 'zh-TW': '100% 生物基', de: '100 % biobasiert', fr: '100 % biosourcé', hi: '100% बायोबेस्ड' }],
    ['Not biodegradable', { th: 'ไม่ย่อยสลายทางชีวภาพ', ja: '生分解しない', ru: 'Не биоразлагаемый', id: 'Tidak biodegradable', vi: 'Không phân hủy sinh học', ko: '생분해되지 않음', 'pt-BR': 'Não biodegradável', es: 'No biodegradable', ar: 'غير قابل للتحلل الحيوي', 'zh-TW': '不可生物降解', de: 'Nicht biologisch abbaubar', fr: 'Non biodégradable', hi: 'बायोडिग्रेडेबल नहीं' }],
    ['Industrial compost mainly', { th: 'ส่วนใหญ่หมักอุตสาหกรรม', ja: '主に産業コンポスト', ru: 'В основном промкомпост', id: 'Utamanya kompos industri', vi: 'Chủ yếu compost công nghiệp', ko: '주로 산업 퇴비', 'pt-BR': 'Principalmente compostagem industrial', es: 'Sobre todo compostaje industrial', ar: 'سماد صناعي غالباً', 'zh-TW': '主要工業堆肥', de: 'Vor allem Industriekompost', fr: 'Compost industriel surtout', hi: 'मुख्यतः औद्योगिक कंपोस्ट' }],
    ['Marine/soil story', { th: 'เรื่องทะเล/ดิน', ja: '海洋/土壌の主張', ru: 'Нарратив море/почва', id: 'Narasi laut/tanah', vi: 'Câu chuyện biển/đất', ko: '해양/토양 내러티브', 'pt-BR': 'Narrativa mar/solo', es: 'Relato mar/suelo', ar: 'رواية بحر/تربة', 'zh-TW': '海洋/土壤敘事', de: 'Meer-/Boden-Story', fr: 'Récit mer/sol', hi: 'समुद्र/मिट्टी कहानी' }],
    ['Feedstock', { th: 'วัตถุดิบ', ja: '原料', ru: 'Сырьё', id: 'Bahan baku', vi: 'Nguyên liệu', ko: '원료', 'pt-BR': 'Matéria-prima', es: 'Materia prima', ar: 'اللقيم', 'zh-TW': '原料', de: 'Rohstoff', fr: 'Matière première', hi: 'फीडस्टॉक' }],
    ['Channel', { th: 'ช่องทาง', ja: 'チャネル', ru: 'Канал', id: 'Kanal', vi: 'Kênh', ko: '채널', 'pt-BR': 'Canal', es: 'Canal', ar: 'القناة', 'zh-TW': '通路', de: 'Kanal', fr: 'Canal', hi: 'चैनल' }],
    ['Black typical', { th: 'มักเป็นสีดำ', ja: '黒が一般的', ru: 'Обычно чёрный', id: 'Umumnya hitam', vi: 'Thường màu đen', ko: '검정 일반', 'pt-BR': 'Preto típico', es: 'Negro típico', ar: 'أسود عادة', 'zh-TW': '典型黑色', de: 'Typisch schwarz', fr: 'Noir typique', hi: 'आमतौर पर काला' }],
    ['Many colors', { th: 'หลายสี', ja: '多色', ru: 'Много цветов', id: 'Banyak warna', vi: 'Nhiều màu', ko: '다양한 색', 'pt-BR': 'Muitas cores', es: 'Muchos colores', ar: 'ألوان كثيرة', 'zh-TW': '多色', de: 'Viele Farben', fr: 'Nombreuses couleurs', hi: 'कई रंग' }],
    ['Upgraded', { th: 'อัปเกรดแล้ว', ja: 'アップグレード', ru: 'Апгрейд', id: 'Di-upgrade', vi: 'Đã nâng cấp', ko: '업그레이드', 'pt-BR': 'Atualizado', es: 'Mejorado', ar: 'مُرقّى', 'zh-TW': '已升級', de: 'Upgegradet', fr: 'Amélioré', hi: 'अपग्रेडेड' }],
    ['Use when', { th: 'ใช้เมื่อ', ja: '使う場面', ru: 'Когда использовать', id: 'Gunakan saat', vi: 'Dùng khi', ko: '사용할 때', 'pt-BR': 'Use quando', es: 'Usar cuando', ar: 'يُستخدم عندما', 'zh-TW': '適用時機', de: 'Verwenden wenn', fr: 'Utiliser quand', hi: 'जब उपयोग करें' }],
    ['Function over cosmetics', { th: 'ฟังก์ชันสำคัญกว่าผิว', ja: '見た目より機能', ru: 'Функция важнее вида', id: 'Fungsi di atas kosmetik', vi: 'Chức năng hơn thẩm mỹ', ko: '외관보다 기능', 'pt-BR': 'Função acima da cosmética', es: 'Función sobre cosmética', ar: 'الوظيفة أهم من الشكل', 'zh-TW': '功能重於外觀', de: 'Funktion vor Optik', fr: 'Fonction avant cosmétique', hi: 'दिखावट से अधिक कार्य' }],
    ['Best of three', { th: 'ดีที่สุดในสาม', ja: '3者比較の最適', ru: 'Лучший из трёх', id: 'Terbaik dari tiga', vi: 'Tốt nhất trong ba', ko: '셋 중 최선', 'pt-BR': 'Melhor dos três', es: 'El mejor de tres', ar: 'الأفضل من ثلاثة', 'zh-TW': '三者最優', de: 'Beste der drei', fr: 'Meilleur des trois', hi: 'तीन में सर्वश्रेष्ठ' }],
    ['Similar to PETG', { th: 'คล้าย PETG', ja: 'PETGに近い', ru: 'Похоже на PETG', id: 'Mirip PETG', vi: 'Giống PETG', ko: 'PETG와 유사', 'pt-BR': 'Semelhante ao PETG', es: 'Similar a PETG', ar: 'مشابه لـ PETG', 'zh-TW': '近似 PETG', de: 'Ähnlich PETG', fr: 'Similaire au PETG', hi: 'PETG जैसा' }],
    ['ABS vs ASA vs PETG', { th: 'ABS vs ASA vs PETG', ja: 'ABS vs ASA vs PETG', ru: 'ABS vs ASA vs PETG', id: 'ABS vs ASA vs PETG', vi: 'ABS vs ASA vs PETG', ko: 'ABS vs ASA vs PETG', 'pt-BR': 'ABS vs ASA vs PETG', es: 'ABS vs ASA vs PETG', ar: 'ABS vs ASA vs PETG', 'zh-TW': 'ABS vs ASA vs PETG', de: 'ABS vs ASA vs PETG', fr: 'ABS vs ASA vs PETG', hi: 'ABS vs ASA vs PETG' }],
    ['ASA vs ABS vs PETG', { th: 'ASA vs ABS vs PETG', ja: 'ASA vs ABS vs PETG', ru: 'ASA vs ABS vs PETG', id: 'ASA vs ABS vs PETG', vi: 'ASA vs ABS vs PETG', ko: 'ASA vs ABS vs PETG', 'pt-BR': 'ASA vs ABS vs PETG', es: 'ASA vs ABS vs PETG', ar: 'ASA vs ABS vs PETG', 'zh-TW': 'ASA vs ABS vs PETG', de: 'ASA vs ABS vs PETG', fr: 'ASA vs ABS vs PETG', hi: 'ASA vs ABS vs PETG' }],
    ['PC vs ABS vs PETG', { th: 'PC vs ABS vs PETG', ja: 'PC vs ABS vs PETG', ru: 'PC vs ABS vs PETG', id: 'PC vs ABS vs PETG', vi: 'PC vs ABS vs PETG', ko: 'PC vs ABS vs PETG', 'pt-BR': 'PC vs ABS vs PETG', es: 'PC vs ABS vs PETG', ar: 'PC vs ABS vs PETG', 'zh-TW': 'PC vs ABS vs PETG', de: 'PC vs ABS vs PETG', fr: 'PC vs ABS vs PETG', hi: 'PC vs ABS vs PETG' }],
    ['PCTG vs PETG', { th: 'PCTG vs PETG', ja: 'PCTG vs PETG', ru: 'PCTG vs PETG', id: 'PCTG vs PETG', vi: 'PCTG vs PETG', ko: 'PCTG vs PETG', 'pt-BR': 'PCTG vs PETG', es: 'PCTG vs PETG', ar: 'PCTG vs PETG', 'zh-TW': 'PCTG vs PETG', de: 'PCTG vs PETG', fr: 'PCTG vs PETG', hi: 'PCTG vs PETG' }],
    ['PETG-ESD vs PETG', { th: 'PETG-ESD vs PETG', ja: 'PETG-ESD vs PETG', ru: 'PETG-ESD vs PETG', id: 'PETG-ESD vs PETG', vi: 'PETG-ESD vs PETG', ko: 'PETG-ESD vs PETG', 'pt-BR': 'PETG-ESD vs PETG', es: 'PETG-ESD vs PETG', ar: 'PETG-ESD vs PETG', 'zh-TW': 'PETG-ESD vs PETG', de: 'PETG-ESD vs PETG', fr: 'PETG-ESD vs PETG', hi: 'PETG-ESD vs PETG' }],
    ['PHA vs PLA vs PETG', { th: 'PHA vs PLA vs PETG', ja: 'PHA vs PLA vs PETG', ru: 'PHA vs PLA vs PETG', id: 'PHA vs PLA vs PETG', vi: 'PHA vs PLA vs PETG', ko: 'PHA vs PLA vs PETG', 'pt-BR': 'PHA vs PLA vs PETG', es: 'PHA vs PLA vs PETG', ar: 'PHA vs PLA vs PETG', 'zh-TW': 'PHA vs PLA vs PETG', de: 'PHA vs PLA vs PETG', fr: 'PHA vs PLA vs PETG', hi: 'PHA vs PLA vs PETG' }],
    ['PLA vs PLA+ vs PETG', { th: 'PLA vs PLA+ vs PETG', ja: 'PLA vs PLA+ vs PETG', ru: 'PLA vs PLA+ vs PETG', id: 'PLA vs PLA+ vs PETG', vi: 'PLA vs PLA+ vs PETG', ko: 'PLA vs PLA+ vs PETG', 'pt-BR': 'PLA vs PLA+ vs PETG', es: 'PLA vs PLA+ vs PETG', ar: 'PLA vs PLA+ vs PETG', 'zh-TW': 'PLA vs PLA+ vs PETG', de: 'PLA vs PLA+ vs PETG', fr: 'PLA vs PLA+ vs PETG', hi: 'PLA vs PLA+ vs PETG' }],
    ['PLA+ vs PLA vs PETG', { th: 'PLA+ vs PLA vs PETG', ja: 'PLA+ vs PLA vs PETG', ru: 'PLA+ vs PLA vs PETG', id: 'PLA+ vs PLA vs PETG', vi: 'PLA+ vs PLA vs PETG', ko: 'PLA+ vs PLA vs PETG', 'pt-BR': 'PLA+ vs PLA vs PETG', es: 'PLA+ vs PLA vs PETG', ar: 'PLA+ vs PLA vs PETG', 'zh-TW': 'PLA+ vs PLA vs PETG', de: 'PLA+ vs PLA vs PETG', fr: 'PLA+ vs PLA vs PETG', hi: 'PLA+ vs PLA vs PETG' }],
  ];

  const DICT = {};
  ROWS.forEach(([en, loc]) => {
    Object.keys(loc).forEach((lang) => {
      if (!DICT[lang]) DICT[lang] = {};
      DICT[lang][en] = loc[lang];
    });
  });

  const FAQ = {
    th: [
      { q: 'ปริมาณสั่งขั้นต่ำ (MOQ) ของ {name} คือเท่าไร?', a: 'ฟิลาเมนต์โดยทั่วไป 50 กก. ส่งตัวอย่าง 1–2 สปูลต่อสีได้ FOB 佛山 / Foshan; CIF/DDP คิดตามเส้นทาง' },
      { q: 'ทำ OEM / ไพรเวทเลเบิลได้หรือไม่?', a: 'ได้ — มีสปูล / ไม่มีสปูล / กระดาษ / refill พร้อมฉลากและกล่องตามสั่ง' },
      { q: 'มี TDS / COA / MSDS หรือไม่?', a: 'ส่งพร้อมล็อตขายส่ง REACH/RoHS ตามคำขอ' },
    ],
    ja: [
      { q: '{name} の卸売MOQは？', a: 'フィラメントは通常 50 kg。色ごとにサンプル 1–2 巻。FOB 仏山。CIF/DDP はルート別に見積。' },
      { q: 'プライベートラベル（OEM）は可能？', a: 'はい。スプール有/無、紙スプール、Refill、カスタムラベル・箱に対応します。' },
      { q: 'TDS / COA / MSDS は付きますか？', a: '卸売ロットに TDS / COA / MSDS を添付。REACH/RoHS はご依頼に応じて。' },
    ],
    ru: [
      { q: 'Какой оптовый MOQ у {name}?', a: 'Обычно 50 кг. Образцы 1–2 катушки на цвет. FOB Фошань; CIF/DDP по маршруту.' },
      { q: 'Можно ли private label / OEM?', a: 'Да — с катушкой / без / картон / refill, этикетка и коробка под заказ.' },
      { q: 'Есть TDS / COA / MSDS?', a: 'Идут с оптовыми партиями. REACH/RoHS — по запросу.' },
    ],
    id: [
      { q: 'Berapa MOQ grosir {name}?', a: 'Umumnya 50 kg. Sampel 1–2 spool per warna. FOB Foshan; CIF/DDP per rute.' },
      { q: 'Bisa private label / OEM?', a: 'Ya — spool, tanpa spool, kardus, refill, plus label dan dus kustom.' },
      { q: 'Ada TDS / COA / MSDS?', a: 'Dikirim bersama lot grosir. REACH/RoHS atas permintaan.' },
    ],
    vi: [
      { q: 'MOQ sỉ của {name} là bao nhiêu?', a: 'Thường 50 kg. Mẫu 1–2 cuộn/màu. FOB Phật Sơn; CIF/DDP theo tuyến.' },
      { q: 'Có làm OEM / private label không?', a: 'Có — có ống / không ống / ống giấy / refill, nhãn và hộp tùy chỉnh.' },
      { q: 'Có TDS / COA / MSDS không?', a: 'Gửi kèm lô sỉ. REACH/RoHS theo yêu cầu.' },
    ],
    ko: [
      { q: '{name} 도매 MOQ는?', a: '필라멘트는 보통 50 kg. 색상당 샘플 1–2 스풀. FOB 포산. CIF/DDP는 노선별 견적.' },
      { q: '프라이빗 라벨(OEM) 가능한가요?', a: '가능합니다. 스풀/무스풀/종이 스풀/리필, 맞춤 라벨·박스.' },
      { q: 'TDS / COA / MSDS가 제공되나요?', a: '도매 로트와 함께 제공. REACH/RoHS는 요청 시.' },
    ],
    'pt-BR': [
      { q: 'Qual o MOQ atacado de {name}?', a: 'Em geral 50 kg. Amostras 1–2 carretéis por cor. FOB Foshan; CIF/DDP por rota.' },
      { q: 'Há private label / OEM?', a: 'Sim — com carretel, sem, papelão, refill, rótulo e caixa sob medida.' },
      { q: 'Vem TDS / COA / MSDS?', a: 'Sim, com lotes atacado. REACH/RoHS sob pedido.' },
    ],
    es: [
      { q: '¿Cuál es el MOQ mayorista de {name}?', a: 'Normalmente 50 kg. Muestras 1–2 bobinas por color. FOB Foshan; CIF/DDP por ruta.' },
      { q: '¿Hacen private label / OEM?', a: 'Sí — con bobina / sin / cartón / refill, etiqueta y caja a medida.' },
      { q: '¿Incluyen TDS / COA / MSDS?', a: 'Con los lotes mayoristas. REACH/RoHS bajo petición.' },
    ],
    ar: [
      { q: 'ما الحد الأدنى للطلب بالجملة لـ {name}؟', a: 'عادة 50 كغ. عينات 1–2 بكرة لكل لون. FOB فوشان؛ CIF/DDP حسب المسار.' },
      { q: 'هل يتوفر OEM / علامة خاصة؟', a: 'نعم — بكرة / بدون / كرتون / refill مع ملصق وعلبة مخصصة.' },
      { q: 'هل تتوفر TDS / COA / MSDS؟', a: 'تُشحن مع دفعات الجملة. REACH/RoHS عند الطلب.' },
    ],
    'zh-TW': [
      { q: '{name} 批發起訂是多少？', a: '線材通常 50 kg。每色可先寄 1–2 卷樣品。FOB 佛山；CIF/DDP 按航線報價。' },
      { q: '可否做 OEM / 貼牌？', a: '可以 — 帶盤 / 無盤 / 紙盤 / Refill，以及客製標籤與彩盒。' },
      { q: '是否提供 TDS / COA / MSDS？', a: '隨批發貨提供。REACH/RoHS 可按需準備。' },
    ],
    de: [
      { q: 'Wie hoch ist die Großhandels-MOQ von {name}?', a: 'Typisch 50 kg. Muster 1–2 Spulen pro Farbe. FOB Foshan; CIF/DDP je Route.' },
      { q: 'Gibt es Private Label / OEM?', a: 'Ja — mit Spule / ohne / Pappe / Refill, Etikett und Karton nach Wunsch.' },
      { q: 'Gibt es TDS / COA / MSDS?', a: 'Mit Großhandelslosen. REACH/RoHS auf Anfrage.' },
    ],
    fr: [
      { q: 'Quel est le MOQ gros de {name} ?', a: 'En général 50 kg. Échantillons 1–2 bobines par couleur. FOB Foshan ; CIF/DDP selon la voie.' },
      { q: 'Proposez-vous le private label / OEM ?', a: 'Oui — bobine, sans bobine, carton, refill, étiquette et boîte sur mesure.' },
      { q: 'Fournissez-vous TDS / COA / MSDS ?', a: 'Avec les lots gros. REACH/RoHS sur demande.' },
    ],
    hi: [
      { q: '{name} का थोक MOQ कितना है?', a: 'आमतौर पर 50 किग्रा। प्रति रंग 1–2 स्पूल नमूना। FOB Foshan; CIF/DDP रूट अनुसार।' },
      { q: 'क्या OEM / प्राइवेट लेबल मिलता है?', a: 'हाँ — स्पूल / बिना / गत्ता / रिफिल, कस्टम लेबल और बॉक्स।' },
      { q: 'TDS / COA / MSDS मिलते हैं?', a: 'थोक लॉट के साथ। REACH/RoHS अनुरोध पर।' },
    ],
  };

  function tr(lang, s) {
    if (s == null || s === '') return s;
    const d = DICT[lang];
    if (!d) return s;
    if (Object.prototype.hasOwnProperty.call(d, s)) return d[s];
    let out = String(s);
    const keys = Object.keys(d).sort((a, b) => b.length - a.length);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (k.length < 3) continue;
      if (out.indexOf(k) !== -1) out = out.split(k).join(d[k]);
    }
    return out;
  }

  function genericFaq(lang, name) {
    const items = FAQ[lang] || [];
    const n = name || '';
    return items.map((x) => ({
      q: String(x.q).replace(/\{name\}/g, n),
      a: String(x.a).replace(/\{name\}/g, n),
    }));
  }

  function localizePack(pack, lang) {
    if (!pack || lang === 'en' || lang === 'zh') return pack;
    const t = (s) => tr(lang, s);
    const out = {};
    if (pack.specRows) {
      out.specRows = pack.specRows.map((r) => ({ label: t(r.label), value: t(r.value) }));
    }
    if (pack.oemOptions) out.oemOptions = pack.oemOptions.map(t);
    if (pack.compareTable) {
      out.compareTable = {
        title: t(pack.compareTable.title),
        headers: (pack.compareTable.headers || []).map(t),
        rows: (pack.compareTable.rows || []).map((row) => row.map(t)),
      };
    }
    return out;
  }

  return { localizePack, genericFaq, tr };
})();
