/**
 * 企业动态 · 公司新闻（展会、工厂、合作）
 * 与「聊3D打印」blog 分开；列表 /about/news ，详情 /about/news/{id}
 */
const NEWS_IMG_V = '20260909mx';

function mexicoExpo2026Gallery(lang) {
  const v = NEWS_IMG_V;
  const c = {
    zh: {
      open: '中国（墨西哥）出口品牌联展开幕式，墨西哥城 Centro Banamex',
      hall: '墨西哥当地时间 9 月 8–10 日，D 馆现场',
      aisle: '墨西哥城展馆通道',
      building: '乾硕赴墨西哥城参展，Centro Banamex',
    },
    'zh-TW': {
      open: '中國（墨西哥）出口品牌聯展開幕式，墨西哥城 Centro Banamex',
      hall: '墨西哥當地時間 9 月 8–10 日，D 館現場',
      aisle: '墨西哥城展館通道',
      building: '乾碩赴墨西哥城參展，Centro Banamex',
    },
    es: {
      open: 'Inauguración de China (Mexico) Export Brand Joint Expo — Centro Banamex, Ciudad de México',
      hall: 'En el piso de la Sala D, 8–10 de septiembre de 2026, hora de México',
      aisle: 'Pasillo del recinto, Centro Banamex',
      building: 'Centro Banamex, Ciudad de México — Qianshuo en la feria',
    },
    ru: {
      open: 'Открытие China (Mexico) Export Brand Joint Expo — Centro Banamex, Мехико',
      hall: 'Зал D, 8–10 сентября 2026, время Мексики',
      aisle: 'Проход выставки, Centro Banamex',
      building: 'Centro Banamex, Мехико — Qianshuo на выставке',
    },
    en: {
      open: 'China (Mexico) Export Brand Joint Expo opening — Centro Banamex, Mexico City',
      hall: 'On the Hall D floor, Mexico time 8–10 September 2026',
      aisle: 'Busy aisle, Centro Banamex',
      building: 'Centro Banamex, Mexico City — Qianshuo came to Mexico for this show',
    },
  }[lang] || {
    open: 'China (Mexico) Export Brand Joint Expo opening — Centro Banamex, Mexico City',
    hall: 'On the Hall D floor, Mexico time 8–10 September 2026',
    aisle: 'Busy aisle, Centro Banamex',
    building: 'Centro Banamex, Mexico City — Qianshuo came to Mexico for this show',
  };
  return `
<div class="news-photo-flow">
  <figure class="news-photo-wide">
    <img src="/assets/news/qianshuo-mexico-export-brand-expo-opening-ceremony-2026.jpg?v=${v}" alt="${c.open} — Qianshuo 3D filament OEM wholesale" title="${c.open}" width="1024" height="767" loading="lazy" decoding="async" />
    <figcaption>${c.open}</figcaption>
  </figure>
  <div class="news-photo-pair">
    <figure>
      <img src="/assets/news/qianshuo-mexico-hall-d-exhibition-aisle-filament-oem-2026.jpg?v=${v}" alt="${c.hall} — 3D filament OEM" title="${c.hall}" width="1024" height="767" loading="lazy" decoding="async" />
      <figcaption>${c.hall}</figcaption>
    </figure>
    <figure>
      <img src="/assets/news/qianshuo-mexico-appliance-electronics-show-aisle-2026.jpg?v=${v}" alt="${c.aisle} — Qianshuo 3D filament OEM" title="${c.aisle}" width="1024" height="767" loading="lazy" decoding="async" />
      <figcaption>${c.aisle}</figcaption>
    </figure>
  </div>
  <figure class="news-photo-right">
    <img src="/assets/news/qianshuo-centro-banamex-mexico-city-exhibition-hall-2026.jpg?v=${v}" alt="${c.building}" title="${c.building}" width="1024" height="767" loading="lazy" decoding="async" />
    <figcaption>${c.building}</figcaption>
  </figure>
</div>`;
}

function mexicoExpoDay3Gallery(lang) {
  const v = '20260911d3';
  const c = {
    zh: {
      aisle: '第三天 D 馆通道：工作室、分销商与 OEM 同场',
      crowd: '三天近百位 3D 线材询盘',
    },
    'zh-TW': {
      aisle: '第三天 D 館通道：工作室、經銷商與 OEM 同場',
      crowd: '三天近百位 3D 線材詢盤',
    },
    es: {
      aisle: 'Pasillo Sala D, día 3 — estudios, distribuidores y OEM en el piso',
      crowd: 'Casi 100 consultas de filamento en tres días',
    },
    ru: {
      aisle: 'Проход зала D, день 3 — студии, дистрибьюторы и OEM на площадке',
      crowd: 'Почти 100 запросов на филамент за три дня',
    },
    en: {
      aisle: 'Hall D aisle, day 3 — studios, distributors and OEM on the floor',
      crowd: 'Nearly 100 filament inquiries in three days',
    },
  }[lang] || {
    aisle: 'Hall D aisle, day 3 — studios, distributors and OEM on the floor',
    crowd: 'Nearly 100 filament inquiries in three days',
  };
  return `
<div class="news-photo-flow">
  <div class="news-photo-pair">
    <figure>
      <img src="/assets/news/qianshuo-mexico-hall-d-filament-oem-aisle-day3-20260911.jpg?v=${v}" alt="${c.aisle} — Qianshuo 3D filament OEM wholesale PLA PETG ABS" title="${c.aisle}" width="1024" height="768" loading="lazy" decoding="async" />
      <figcaption>${c.aisle}</figcaption>
    </figure>
    <figure>
      <img src="/assets/news/qianshuo-mexico-city-expo-crowd-filament-oem-20260911.jpg?v=${v}" alt="${c.crowd} — Centro Banamex Mexico City" title="${c.crowd}" width="1024" height="768" loading="lazy" decoding="async" />
      <figcaption>${c.crowd}</figcaption>
    </figure>
  </div>
</div>`;
}

const NEWS_POSTS = [
{
  "id": "2026-10-16-140th-canton-fair-guangzhou",
  "date": "2026-10-16",
  "image": "assets/news/canton-fair-140-guangzhou-hall-aisle-20261016.jpg?v=20261016cf",
  "extraImages": [
    "assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg",
    "assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg"
  ],
  "imageAlt": {
    "zh": "第140届广交会广州展馆通道，2026年10月16日，指示牌可见4.2馆。我们是来参观的",
    "zh-TW": "第140屆廣交會廣州展館通道，2026年10月16日，指示牌可見4.2館。我們是來參觀的",
    "en": "Crowded aisle at the 140th Canton Fair, Guangzhou, 16 October 2026. A 4.2 hall sign is visible. We were visiting",
    "es": "Pasillo lleno en la 140.ª Feria de Cantón, Guangzhou, 16 de octubre de 2026. Se ve el letrero del pabellón 4.2. Estábamos de visita",
    "ru": "Полный проход на 140-й Кантонской ярмарке, Гуанчжоу, 16 октября 2026. Видна табличка зала 4.2. Мы были на экскурсии",
    "pt-BR": "Corredor cheio na 140.ª Feira de Cantão, Guangzhou, 16 de outubro de 2026. O letreiro do pavilhão 4.2 está visível. Estávamos visitando",
    "ar": "ممر مزدحم في الدورة 140 من معرض كانتون، قوانغتشو، 16 أكتوبر 2026. تظهر لوحة القاعة 4.2. كنا في زيارة"
  },
  "locales": {
    "zh": {
      "title": "第140届广交会70周年：广州现场人很多，线材厂也到了",
      "excerpt": "2026年10月16日我们在广州参观第140届广交会。主办方公布参展企业超过3.2万家。现场要线材可以联系。",
      "paragraphs": [
        "2026年10月16日，佛山市乾硕科技有限公司到广州参观第140届中国进出口商品交易会（广交会）。这一届是广交会70周年。展期2026年10月15日至11月4日，分三期，地点在广州琶洲中国进出口商品交易会展馆（海珠区阅江中路382号）。我们是佛山的3D打印线材厂，这次是参观，没有展位。通道和展馆之间的玻璃连廊人都很多。",
        "企业数和人数用主办方和官方报道的口径，不是我们在门口数的。商务部2026年9月18日说：这一届参展企业超过3.2万家，其中优质企业超过1.1万家（包括专精特新和细分领域领先的企业）；截至当天，境外采购商预登记超过21万人。同一篇把70年的规模写成：从首届9600平方米、1200名采购商，到今天155万平方米、采购商约31万人。新华社2026年10月15日开幕稿写：参展企业超过3万家，预计境外采购商约34万人。这是预计，不是当天的入场计数。李强总理开幕式致辞（外交部英文稿，落款广州，2026年10月14日）说：展出面积从9600平方米到155万平方米，采购商从1200人增加到今年30多万；70年里，采购商来过220多个国家和地区。",
        "广交会现场如果有企业要3D打印线材，可以联系。PLA、PETG、ABS、TPU都可以谈，也可以贴牌。线径1.75毫米，公差±0.03毫米。通常50公斤起，样品1到2卷。工厂在佛山，就在广州旁边。贸易条款是FOB佛山。邮箱 evans@qs3dprinterfilament.com，WhatsApp +852 5307 0568。"
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"俯看展馆，第140届广交会，广州，2026年10月16日\" title=\"俯看展馆，第140届广交会，广州，2026年10月16日\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>俯看展馆，第140届广交会，广州，2026年10月16日</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"展馆之间的玻璃连廊，人很多，第140届广交会，广州\" title=\"展馆之间的玻璃连廊，人很多，第140届广交会，广州\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>展馆之间的玻璃连廊，人很多，第140届广交会，广州</figcaption>\n  </figure>\n  <p>数字出处是主办方和官方报道，不是我们在门口数的： <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    },
    "zh-TW": {
      "title": "第140屆廣交會70週年：廣州現場人很多，線材廠也到了",
      "excerpt": "2026年10月16日我們在廣州參觀第140屆廣交會。主辦方公布參展企業超過3.2萬家。現場要線材可以聯繫。",
      "paragraphs": [
        "2026年10月16日，佛山市乾碩科技有限公司到廣州參觀第140屆中國進出口商品交易會（廣交會）。這一屆是廣交會70週年。展期2026年10月15日至11月4日，分三期，地點在廣州琶洲中國進出口商品交易會展館（海珠區閱江中路382號）。我們是佛山的3D列印線材廠，這次是參觀，沒有展位。通道和展館之間的玻璃連廊人都很多。",
        "企業數和人數用主辦方和官方報導的口徑，不是我們在門口數的。商務部2026年9月18日說：這一屆參展企業超過3.2萬家，其中優質企業超過1.1萬家；截至當天，境外採購商預登記超過21萬人。同一篇把70年的規模寫成：從首屆9600平方米、1200名採購商，到今天155萬平方米、採購商約31萬人。新華社2026年10月15日開幕稿寫：參展企業超過3萬家，預計境外採購商約34萬人。這是預計，不是當天的入場計數。李強總理開幕式致辭說：展出面積從9600平方米到155萬平方米，採購商從1200人增加到今年30多萬；70年裡，採購商來過220多個國家和地區。",
        "廣交會現場如果有企業要3D列印線材，可以聯繫。PLA、PETG、ABS、TPU都可以談，也可以貼牌。線徑1.75毫米，公差±0.03毫米。通常50公斤起，樣品1到2卷。工廠在佛山，就在廣州旁邊。貿易條款是FOB佛山。郵箱 evans@qs3dprinterfilament.com，WhatsApp +852 5307 0568。"
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"俯看展館，第140屆廣交會，廣州，2026年10月16日\" title=\"俯看展館，第140屆廣交會，廣州，2026年10月16日\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>俯看展館，第140屆廣交會，廣州，2026年10月16日</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"展館之間的玻璃連廊，人很多，第140屆廣交會，廣州\" title=\"展館之間的玻璃連廊，人很多，第140屆廣交會，廣州\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>展館之間的玻璃連廊，人很多，第140屆廣交會，廣州</figcaption>\n  </figure>\n  <p>數字出處是主辦方和官方報導，不是我們在門口數的： <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    },
    "en": {
      "title": "140th Canton Fair in Guangzhou: the halls were full on the 70th anniversary",
      "excerpt": "On 16 October 2026 we visited the 140th Canton Fair in Guangzhou. Organizers listed more than 32,000 exhibitors.",
      "paragraphs": [
        "On 16 October 2026, Foshan Qianshuo Technology Co., Ltd. visited the 140th China Import and Export Fair (Canton Fair) in Guangzhou. This session is the fair’s 70th anniversary. It runs from 15 October to 4 November 2026 in three phases, at the China Import and Export Fair Complex in Pazhou, Guangzhou (382 Yuejiang Zhong Road, Haizhu). We make 3D printer filament in Foshan. This trip was a visit. We do not have a booth. The aisles and the glass concourse between the halls were crowded.",
        "The company count and the buyer count below are what the organizer and the official reports published. They are not a headcount we made at the door. On 18 September 2026 the Ministry of Commerce said more than 32,000 companies would exhibit, more than 11,000 of them high-quality enterprises (including specialized producers and companies that lead a specific segment), and more than 210,000 overseas buyers had finished pre-registration by that day. The same briefing described the 70-year scale as growth from 9,600 square meters and 1,200 buyers at the first session to 1.55 million square meters and around 310,000 buyers today. Xinhua’s opening report on 15 October 2026 said more than 30,000 exhibiting companies and about 340,000 overseas buyers expected. Expected, not a door count that day. Premier Li Qiang’s opening speech, published by the Ministry of Foreign Affairs and datelined Guangzhou, 14 October 2026, said the exhibition area grew from 9,600 square meters to 1.55 million, and buyers from 1,200 at the start to more than 300,000 this year. Over 70 years, buyers have come from more than 220 countries and regions.",
        "If a company at the Canton Fair needs 3D printer filament, write to us. PLA, PETG, ABS and TPU are open, including private label. 1.75 mm, ±0.03 mm. The usual start is 50 kg, with samples of 1–2 rolls. The factory is in Foshan, next to Guangzhou. The term is FOB Foshan. Email evans@qs3dprinterfilament.com. WhatsApp +852 5307 0568."
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"Halls from above, 140th Canton Fair, Guangzhou, 16 October 2026\" title=\"Halls from above, 140th Canton Fair, Guangzhou, 16 October 2026\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Halls from above, 140th Canton Fair, Guangzhou, 16 October 2026</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"Glass concourse between the halls, 140th Canton Fair, Guangzhou\" title=\"Glass concourse between the halls, 140th Canton Fair, Guangzhou\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Glass concourse between the halls, 140th Canton Fair, Guangzhou</figcaption>\n  </figure>\n  <p>These figures are the organizer’s and the official reports, not a count we made at the door: <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    },
    "es": {
      "title": "140.ª Feria de Cantón en Guangzhou: los pasillos llenos en el 70.º aniversario",
      "excerpt": "El 16 de octubre de 2026 visitamos la 140.ª Feria de Cantón en Guangzhou. El organizador anunció más de 32.000 expositores.",
      "paragraphs": [
        "El 16 de octubre de 2026, Foshan Qianshuo Technology Co., Ltd. visitó la 140.ª Feria de Importación y Exportación de China (Feria de Cantón) en Guangzhou. Esta edición es el 70.º aniversario. Va del 15 de octubre al 4 de noviembre de 2026 en tres fases, en el complejo de la feria en Pazhou, Guangzhou (calle Yuejiang Zhong 382, Haizhu). Fabricamos filamento para impresora 3D en Foshan. Este viaje fue una visita. No tenemos stand. Los pasillos y la galería de cristal entre pabellones estaban llenos.",
        "El número de empresas y de compradores es el que publicaron el organizador y los reportes oficiales, no un conteo nuestro en la puerta. El 18 de septiembre de 2026 el Ministerio de Comercio dijo que participarían más de 32.000 empresas, más de 11.000 de ellas empresas de calidad, y que más de 210.000 compradores del exterior ya habían completado el prerregistro ese día. El mismo texto describe la escala de 70 años: de 9.600 m² y 1.200 compradores en la primera edición, a 1,55 millones de m² y unos 310.000 compradores hoy. El reportaje de Xinhua del 15 de octubre de 2026 dijo más de 30.000 empresas expositoras y unos 340.000 compradores del exterior previstos. Previstos, no un conteo de entrada ese día. En el discurso de apertura del primer ministro Li Qiang, publicado por el Ministerio de Relaciones Exteriores y fechado en Guangzhou el 14 de octubre de 2026, el área pasó de 9.600 m² a 1,55 millones, y los compradores de 1.200 al inicio a más de 300.000 este año. En 70 años, los compradores han venido de más de 220 países y regiones.",
        "Si una empresa en la Feria de Cantón necesita filamento para impresora 3D, puede escribirnos. PLA, PETG, ABS y TPU, también con marca propia. 1,75 mm, ±0,03 mm. El inicio habitual es 50 kg, con muestras de 1–2 bobinas. La fábrica está en Foshan, al lado de Guangzhou. La condición es FOB Foshan. Correo evans@qs3dprinterfilament.com. WhatsApp +852 5307 0568."
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"Pabellones vistos desde arriba, 140.ª Feria de Cantón, Guangzhou, 16 de octubre de 2026\" title=\"Pabellones vistos desde arriba, 140.ª Feria de Cantón, Guangzhou, 16 de octubre de 2026\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Pabellones vistos desde arriba, 140.ª Feria de Cantón, Guangzhou, 16 de octubre de 2026</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"Pasillo de cristal entre pabellones, 140.ª Feria de Cantón, Guangzhou\" title=\"Pasillo de cristal entre pabellones, 140.ª Feria de Cantón, Guangzhou\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Pasillo de cristal entre pabellones, 140.ª Feria de Cantón, Guangzhou</figcaption>\n  </figure>\n  <p>Estas cifras son del organizador y de los reportes oficiales, no un conteo nuestro en la puerta: <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    },
    "ru": {
      "title": "140-я Кантонская ярмарка в Гуанчжоу: залы полные в 70-ю годовщину",
      "excerpt": "16 октября 2026 года мы были на 140-й Кантонской ярмарке в Гуанчжоу. Организаторы назвали более 32 000 участников.",
      "paragraphs": [
        "16 октября 2026 года мы были на 140-й Кантонской ярмарке в Гуанчжоу. Это 70-летие ярмарки. Она идёт с 15 октября по 4 ноября 2026 года в три фазы, в комплексе Китайской ярмарки импорта и экспорта в Пачжоу, Гуанчжоу (улица Юэцзян Чжун, 382, район Хайчжу). Мы завод филамента для 3D-принтера в Фошане. В этот раз мы приехали смотреть, стенда у нас нет. В проходах и на стеклянной галерее между залами было много людей.",
        "Число компаний и покупателей ниже — это опубликованные цифры организатора и официальных сообщений, не наш подсчёт у входа. 18 сентября 2026 года Министерство коммерции сказало: участвуют более 32 000 компаний, из них более 11 000 — качественные предприятия, и к тому дню предварительную регистрацию завершили более 210 000 зарубежных покупателей. Там же масштаб за 70 лет: от 9 600 квадратных метров и 1 200 покупателей на первой сессии до 1,55 млн квадратных метров и около 310 000 покупателей сегодня. В репортаже Синьхуа 15 октября 2026 года — более 30 000 компаний-экспонентов и около 340 000 зарубежных покупателей ожидается. Это ожидание, не счётчик входа в день открытия. В речи премьера Ли Цяна, опубликованной МИД и датированной Гуанчжоу, 14 октября 2026 года: площадь выросла с 9 600 квадратных метров до 1,55 млн, покупатели — с 1 200 в начале до более чем 300 000 в этом году. За 70 лет покупатели приезжали более чем из 220 стран и регионов.",
        "Если компании на Кантонской ярмарке нужен филамент для 3D-принтера, напишите. PLA, PETG, ABS и TPU, в том числе под своей этикеткой. 1,75 мм, допуск ±0,03 мм. Обычно от 50 кг, образцы 1–2 катушки. Завод в Фошане, рядом с Гуанчжоу. Условие — FOB Фошань. Почта evans@qs3dprinterfilament.com. WhatsApp +852 5307 0568."
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"Залы сверху, 140-я Кантонская ярмарка, Гуанчжоу, 16 октября 2026\" title=\"Залы сверху, 140-я Кантонская ярмарка, Гуанчжоу, 16 октября 2026\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Залы сверху, 140-я Кантонская ярмарка, Гуанчжоу, 16 октября 2026</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"Стеклянная галерея между залами, 140-я Кантонская ярмарка, Гуанчжоу\" title=\"Стеклянная галерея между залами, 140-я Кантонская ярмарка, Гуанчжоу\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Стеклянная галерея между залами, 140-я Кантонская ярмарка, Гуанчжоу</figcaption>\n  </figure>\n  <p>Цифры ниже — у организатора и в официальных сообщениях, это не наш подсчёт у входа: <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    },
    "pt-BR": {
      "title": "140.ª Feira de Cantão em Guangzhou: corredores cheios no 70.º aniversário",
      "excerpt": "Em 16 de outubro de 2026 visitamos a 140.ª Feira de Cantão em Guangzhou. O organizador anunciou mais de 32.000 expositores.",
      "paragraphs": [
        "Em 16 de outubro de 2026, a Foshan Qianshuo Technology Co., Ltd. visitou a 140.ª Feira de Importação e Exportação da China (Feira de Cantão) em Guangzhou. Esta edição é o 70.º aniversário. Vai de 15 de outubro a 4 de novembro de 2026 em três fases, no complexo da feira em Pazhou, Guangzhou (rua Yuejiang Zhong 382, Haizhu). Fabricamos filamento para impressora 3D em Foshan. Esta ida foi uma visita. Não temos estande. Os corredores e a passarela de vidro entre os pavilhões estavam cheios.",
        "O número de empresas e de compradores é o que o organizador e os relatos oficiais publicaram, não uma contagem nossa na porta. Em 18 de setembro de 2026 o Ministério do Comércio disse que participariam mais de 32.000 empresas, mais de 11.000 delas empresas de qualidade, e que mais de 210.000 compradores do exterior já tinham concluído o pré-cadastro naquele dia. O mesmo texto descreve a escala de 70 anos: de 9.600 m² e 1.200 compradores na primeira edição para 1,55 milhão de m² e cerca de 310.000 compradores hoje. A reportagem da Xinhua de 15 de outubro de 2026 falou em mais de 30.000 empresas expositoras e cerca de 340.000 compradores do exterior previstos. Previstos, não a contagem da porta naquele dia. No discurso de abertura do primeiro-ministro Li Qiang, publicado pelo Ministério das Relações Exteriores e datado em Guangzhou, 14 de outubro de 2026, a área passou de 9.600 m² para 1,55 milhão, e os compradores de 1.200 no início para mais de 300.000 neste ano. Em 70 anos, compradores vieram de mais de 220 países e regiões.",
        "Se uma empresa na Feira de Cantão precisa de filamento para impressora 3D, escreva. PLA, PETG, ABS e TPU, inclusive com marca própria. 1,75 mm, ±0,03 mm. O início habitual é 50 kg, com amostras de 1–2 bobinas. A fábrica fica em Foshan, ao lado de Guangzhou. A condição é FOB Foshan. E-mail evans@qs3dprinterfilament.com. WhatsApp +852 5307 0568."
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"Pavilhões vistos de cima, 140.ª Feira de Cantão, Guangzhou, 16 de outubro de 2026\" title=\"Pavilhões vistos de cima, 140.ª Feira de Cantão, Guangzhou, 16 de outubro de 2026\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Pavilhões vistos de cima, 140.ª Feira de Cantão, Guangzhou, 16 de outubro de 2026</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"Passarela de vidro entre os pavilhões, 140.ª Feira de Cantão, Guangzhou\" title=\"Passarela de vidro entre os pavilhões, 140.ª Feira de Cantão, Guangzhou\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>Passarela de vidro entre os pavilhões, 140.ª Feira de Cantão, Guangzhou</figcaption>\n  </figure>\n  <p>Estes números são do organizador e dos relatos oficiais, não uma contagem nossa na porta: <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    },
    "ar": {
      "title": "الدورة 140 من معرض كانتون في قوانغتشو: القاعات ممتلئة في الذكرى السبعين",
      "excerpt": "في 16 أكتوبر 2026 زرنا الدورة 140 من معرض كانتون في قوانغتشو. أعلنت الجهة المنظمة مشاركة أكثر من 32 ألف شركة.",
      "paragraphs": [
        "في 16 أكتوبر 2026 زارت شركة فوشان تشيانشو للتكنولوجيا الدورة 140 من معرض الصين للاستيراد والتصدير (معرض كانتون) في قوانغتشو. هذه الدورة هي الذكرى السبعون للمعرض. يمتد من 15 أكتوبر إلى 4 نوفمبر 2026 على ثلاث مراحل، في مجمع المعرض في باتشو، قوانغتشو (شارع يويجيانغ تشونغ 382، حي هايتشو). نحن مصنع خيوط طابعات ثلاثية الأبعاد في فوشان. هذه الزيارة للمشاهدة، وليس لدينا جناح. الممرات والممر الزجاجي بين القاعات كانت مزدحمة.",
        "عدد الشركات والمشترين أدناه هو ما نشرته الجهة المنظمة والتقارير الرسمية، وليس عدّاً قمنا به عند الباب. في 18 سبتمبر 2026 قالت وزارة التجارة إن أكثر من 32 ألف شركة ستشارك، منها أكثر من 11 ألف شركة عالية الجودة، وإن أكثر من 210 آلاف مشترٍ من الخارج أتمّوا التسجيل المسبق حتى ذلك اليوم. النص نفسه يصف حجم سبعين عاماً: من 9600 متر مربع و1200 مشترٍ في الدورة الأولى إلى 1.55 مليون متر مربع ونحو 310 آلاف مشترٍ اليوم. تقرير شينخوا في 15 أكتوبر 2026 قال إن أكثر من 30 ألف شركة عارضة وإن نحو 340 ألف مشترٍ من الخارج متوقع حضورهم. هذا توقع، وليس عدّ الدخول يوم الافتتاح. في كلمة رئيس مجلس الدولة لي تشيانغ، التي نشرتها وزارة الخارجية ومؤرخة في قوانغتشو في 14 أكتوبر 2026: نمت مساحة العرض من 9600 متر مربع إلى 1.55 مليون، وارتفع المشترون من 1200 في البداية إلى أكثر من 300 ألف هذا العام. على مدى 70 عاماً جاء المشترون من أكثر من 220 دولة ومنطقة.",
        "إذا كانت شركة في معرض كانتون تحتاج خيوط طباعة ثلاثية الأبعاد، يمكنها مراسلتنا. PLA وPETG وABS وTPU، بما في ذلك العلامة الخاصة. 1.75 مم، تفاوت ±0.03 مم. البداية المعتادة 50 كغ، والعينات لفة أو لفتان. المصنع في فوشان، بجانب قوانغتشو. الشرط FOB فوشان. البريد evans@qs3dprinterfilament.com. واتساب +852 5307 0568."
      ],
      "html": "\n<div class=\"news-photo-flow\">\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-halls-overview-20261016.jpg?v=20261016cf\" alt=\"القاعات من الأعلى، الدورة 140 من معرض كانتون، قوانغتشو، 16 أكتوبر 2026\" title=\"القاعات من الأعلى، الدورة 140 من معرض كانتون، قوانغتشو، 16 أكتوبر 2026\" width=\"1024\" height=\"767\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>القاعات من الأعلى، الدورة 140 من معرض كانتون، قوانغتشو، 16 أكتوبر 2026</figcaption>\n  </figure>\n  <figure class=\"news-photo-wide\">\n    <img src=\"/assets/news/canton-fair-140-guangzhou-concourse-20261016.jpg?v=20261016cf\" alt=\"الممر الزجاجي بين القاعات، الدورة 140 من معرض كانتون، قوانغتشو\" title=\"الممر الزجاجي بين القاعات، الدورة 140 من معرض كانتون، قوانغتشو\" width=\"1024\" height=\"768\" loading=\"lazy\" decoding=\"async\" />\n    <figcaption>الممر الزجاجي بين القاعات، الدورة 140 من معرض كانتون، قوانغتشو</figcaption>\n  </figure>\n  <p>هذه الأرقام من الجهة المنظمة والتقارير الرسمية، وليست عدّاً قمنا به عند الباب: <a href=\"https://english.www.gov.cn/news/202609/19/content_WS6aade1f3c6d00ca5f9a0d422.html\" rel=\"noopener noreferrer\">english.gov.cn, 18 Sep 2026</a>; <a href=\"https://english.news.cn/20261015/f0f4237930c44a6fa007fc6187a98ae4/c.html\" rel=\"noopener noreferrer\">Xinhua, 15 Oct 2026</a>; <a href=\"https://www.fmprc.gov.cn/eng./xw/zyxw/202610/t20261015_12040742.html\" rel=\"noopener noreferrer\">MFA, Li Qiang</a>.</p>\n  <p><a href=\"/products\">PLA / PETG / ABS / TPU</a></p>\n</div>"
    }
  }
},
  {
    id: '2026-09-11-mexico-filament-expo-inquiries',
    date: '2026-09-11',
    image: 'assets/news/qianshuo-mexico-filament-expo-day3-sala-d-entrance-20260911.jpg?v=20260911d3',
    extraImages: [
      'assets/news/qianshuo-mexico-hall-d-filament-oem-aisle-day3-20260911.jpg',
      'assets/news/qianshuo-mexico-city-expo-crowd-filament-oem-20260911.jpg',
    ],
    imageAlt: {
      en: 'Qianshuo Mexico filament expo day 3 Sala D entrance Centro Banamex — China Trade Fair Mexico 2026 3D filament OEM wholesale PLA PETG ABS carbon fiber',
      zh: '乾硕墨西哥展会第三天 D 馆入口 Centro Banamex — 2026 中国贸易展 3D 线材 OEM 批发 PLA PETG ABS 碳纤维',
      es: 'Entrada Sala D día 3 Qianshuo en China Trade Fair Mexico 2026 Centro Banamex — filamento 3D OEM PLA PETG ABS fibra de carbono',
      ru: 'Вход в зал D, день 3 выставки Qianshuo в Мехико Centro Banamex 2026 — филамент для 3D-принтера оптом PLA PETG ABS карбон',
    },
    locales: {
      zh: {
        title: '墨西哥展会第三天：三天近百位线材询盘，工作室、分销商与 OEM 齐到',
        excerpt: '墨西哥当地时间展会第三天，乾硕三天接待近百位 3D 线材意向客户。打印工作室、墨西哥分销商、OEM 企业与大量 C 端询盘同时出现，询盘料以 PLA、PETG、ABS、碳纤维为主。',
        paragraphs: [
          '墨西哥当地时间 2026 年 9 月 8–10 日，佛山市乾硕科技有限公司（Qianshuo / QSENCE）参加墨西哥城 Centro Banamex 的 China Trade Fair Mexico 2026。展会第三天收官时，三天累计接待近百位咨询 3D 打印线材的意向客户。',
          '现场询盘分几类：有开打印工作室、要稳定供货的；有想做墨西哥分销商、把线材铺进本地市场的；也有企业直接谈 OEM / 贴牌。同时有不少 C 端客户来问零售。以后如果墨西哥有本地分销商合作，这些 C 端询盘可以交给分销商跟进，工厂继续做批发、贴牌和供货。',
          '咨询最多的料是 PLA、PETG、ABS 和碳纤维。从三天近百人的询盘量看，墨西哥 3D 打印市场仍在快速发展，本地工作室、分销渠道和贴牌需求已经同时出现。乾硕希望与墨西哥当地企业合作，把佛山源头厂的 3D 线材做进墨西哥市场。',
          '展会地点：墨西哥城 Centro Banamex。展会时间：墨西哥当地时间 2026 年 9 月 8–10 日。墨西哥分销 / OEM / 样品：evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpoDay3Gallery('zh'),
      },
      'zh-TW': {
        title: '墨西哥展會第三天：三天近百位線材詢盤，工作室、經銷商與 OEM 齊到',
        excerpt: '墨西哥當地時間展會第三天，乾碩三天接待近百位 3D 線材意向客戶。列印工作室、墨西哥經銷商、OEM 企業與大量 C 端詢盤同時出現，詢盤料以 PLA、PETG、ABS、碳纖維為主。',
        paragraphs: [
          '墨西哥當地時間 2026 年 9 月 8–10 日，佛山市乾碩科技有限公司（Qianshuo / QSENCE）參加墨西哥城 Centro Banamex 的 China Trade Fair Mexico 2026。展會第三天收官時，三天累計接待近百位諮詢 3D 列印線材的意向客戶。',
          '現場詢盤分幾類：有開列印工作室、要穩定供貨的；有想做墨西哥經銷商、把線材鋪進本地市場的；也有企業直接談 OEM / 貼牌。同時有不少 C 端客戶來問零售。以後若墨西哥有本地經銷商合作，這些 C 端詢盤可交給經銷商跟進，工廠繼續做批發、貼牌與供貨。',
          '諮詢最多的料是 PLA、PETG、ABS 和碳纖維。從三天近百人的詢盤量看，墨西哥 3D 列印市場仍在快速發展。乾碩希望與墨西哥當地企業合作，把佛山源頭廠的 3D 線材做進墨西哥市場。',
          '地點：墨西哥城 Centro Banamex。時間：墨西哥當地時間 2026 年 9 月 8–10 日。墨西哥經銷 / OEM / 樣品：evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568',
        ],
        html: mexicoExpoDay3Gallery('zh-TW'),
      },
      en: {
        title: 'Mexico show day 3: nearly 100 filament inquiries from studios, distributors and OEM',
        excerpt: 'On the third day in Mexico City, Qianshuo closed three days with nearly 100 3D filament inquiries — print studios, Mexico distributors, OEM buyers and many end users. PLA, PETG, ABS and carbon fiber led the questions.',
        paragraphs: [
          'Mexico time 8–10 September 2026, Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) exhibited at China Trade Fair Mexico 2026, Centro Banamex, Mexico City. By the third day we had taken nearly 100 inquiries on 3D printer filament.',
          'The floor mixed three B2B tracks: print studios that need a stable supply, companies that want to distribute filament inside Mexico, and factories asking for OEM / private label. Many consumer visitors also came for retail. When we have a Mexico distributor, those C-end leads can go to the local partner; the plant stays on wholesale, label and supply.',
          'The grades asked for most were PLA, PETG, ABS and carbon fiber. Nearly 100 conversations in three days is a signal that Mexico’s 3D printing market is still in a fast-growth phase — studios, distribution and OEM showed up together. Qianshuo wants to work with Mexican companies to put Foshan source-factory filament into this market.',
          'Venue: Centro Banamex, Mexico City. Dates: 8–10 September 2026, Mexico time. Mexico distribution / OEM / samples: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpoDay3Gallery('en'),
      },
      es: {
        title: 'Día 3 en México: casi 100 consultas de filamento de estudios, distribuidores y OEM',
        excerpt: 'Al tercer día en Ciudad de México, Qianshuo cerró tres jornadas con casi 100 consultas de filamento 3D: estudios de impresión, distribuidores en México, OEM y muchos usuarios finales. PLA, PETG, ABS y fibra de carbono lideraron.',
        paragraphs: [
          'Del 8 al 10 de septiembre de 2026, hora de México, Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) participó en China Trade Fair Mexico 2026, Centro Banamex, Ciudad de México. Al tercer día habíamos atendido casi 100 consultas de filamento para impresora 3D.',
          'En el piso se mezclaron tres vías B2B: estudios de impresión que necesitan suministro estable, empresas que quieren distribuir filamento en México, y fábricas que piden OEM / marca privada. También llegaron muchos clientes finales. Cuando haya un distribuidor local, esas pistas C-end pueden pasar al socio; la planta sigue en mayoreo, etiqueta y suministro.',
          'Los grados más pedidos fueron PLA, PETG, ABS y fibra de carbono. Casi 100 conversaciones en tres días indican que el mercado 3D de México sigue en crecimiento rápido. Qianshuo quiere cooperar con empresas mexicanas para llevar el filamento de fábrica de Foshan a este mercado.',
          'Sede: Centro Banamex, Ciudad de México. Fechas: 8–10 de septiembre de 2026, hora de México. Distribución / OEM / muestras: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpoDay3Gallery('es'),
      },
      ru: {
        title: 'Третий день выставки в Мексике: почти 100 запросов на филамент от студий, дистрибьюторов и OEM',
        excerpt: 'К третьему дню в Мехико Qianshuo закрыл три дня почти сотней запросов на пластик для 3D-принтера: студии печати, мексиканские дистрибьюторы, OEM и розничные посетители. Чаще всего спрашивали PLA, PETG, ABS и карбоновый филамент.',
        paragraphs: [
          'По мексиканскому времени 8–10 сентября 2026 компания Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) участвовала в China Trade Fair Mexico 2026 в Centro Banamex, Мехико. К третьему дню мы приняли почти 100 запросов на филамент для 3D-принтера.',
          'На стенде сошлись три B2B-потока: студии печати, которым нужна стабильная поставка; компании, которые хотят дистрибутировать филамент в Мексике; и заводы с запросом на OEM / белую этикетку. Много розничных посетителей тоже спрашивали катушки. Когда появится местный дистрибьютор, C-end заявки можно передать партнёру; завод остаётся на опте, этикетке и поставке.',
          'Чаще всего спрашивали PLA, PETG, ABS и карбоновый филамент. Почти 100 разговоров за три дня — сигнал, что рынок 3D-печати Мексики ещё растёт: студии, канал и OEM пришли вместе. Qianshuo хочет работать с мексиканскими компаниями и поставить филамент с завода в Фошане на этот рынок.',
          'Площадка: Centro Banamex, Мехико. Даты: 8–10 сентября 2026, время Мексики. Дистрибуция / OEM / образцы: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpoDay3Gallery('ru'),
      },
    },
  },
  {
    id: '2026-09-09-mexico-filament-exhibition',
    date: '2026-09-09',
    image: 'assets/news/qianshuo-china-trade-fair-mexico-2026-sala-d-entrance.jpg?v=20260909mx',
    extraImages: [
      'assets/news/qianshuo-mexico-export-brand-expo-opening-ceremony-2026.jpg',
      'assets/news/qianshuo-mexico-hall-d-exhibition-aisle-filament-oem-2026.jpg',
      'assets/news/qianshuo-mexico-appliance-electronics-show-aisle-2026.jpg',
      'assets/news/qianshuo-centro-banamex-mexico-city-exhibition-hall-2026.jpg',
    ],
    imageAlt: {
      en: 'Qianshuo at China Trade Fair Mexico 2026 Hall D entrance, Centro Banamex — 3D filament OEM wholesale PLA PETG ABS ASA TPU',
      zh: '乾硕参加 2026 墨西哥中国贸易展 D 馆入口，墨西哥城 Centro Banamex — 多种 3D 线材 OEM 批发',
      es: 'Qianshuo en la entrada Sala D de China Trade Fair Mexico 2026, Centro Banamex — filamento 3D OEM PLA PETG ABS ASA TPU',
      ru: 'Вход в зал D, China Trade Fair Mexico 2026 Centro Banamex — филамент для 3D-принтера оптом PLA PETG ABS ASA TPU',
    },
    locales: {
      zh: {
        title: '乾硕赴墨西哥参展：现场展出多款 3D 线材',
        excerpt: '墨西哥当地时间 2026 年 9 月 8–10 日，佛山乾硕科技参加墨西哥城中国出口品牌联合展，展出 PLA、PETG、ABS、ASA、TPU 等多种 3D 线材。',
        paragraphs: [
          '佛山市乾硕科技有限公司（Qianshuo / QSENCE）来到墨西哥。墨西哥当地时间 2026 年 9 月 8 日至 10 日，我们参加在墨西哥城 Centro Banamex 举办的 China Trade Fair Mexico 2026（中国（墨西哥）出口品牌联合展），把工厂的 3D 线材带到现场。',
          '本次展出多种 3D 线材，覆盖 PLA、PETG、ABS、ASA、TPU、尼龙与碳纤维等常用品类，面向墨西哥及拉美的经销商、打印农场、服务局与工厂采购。欢迎现场看样、谈批发与贴牌。',
          '展会地点：墨西哥城 Centro Banamex。展会时间：墨西哥当地时间 2026 年 9 月 8–10 日。询价：evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpo2026Gallery('zh'),
      },
      'zh-TW': {
        title: '乾碩赴墨西哥參展：現場展出多款 3D 線材',
        excerpt: '墨西哥當地時間 2026 年 9 月 8–10 日，佛山乾碩科技參加墨西哥城中國出口品牌聯合展，展出 PLA、PETG、ABS、ASA、TPU 等多種 3D 線材。',
        paragraphs: [
          '佛山市乾碩科技有限公司（Qianshuo / QSENCE）來到墨西哥。墨西哥當地時間 2026 年 9 月 8 日至 10 日，我們參加墨西哥城 Centro Banamex 的 China Trade Fair Mexico 2026，把工廠的 3D 線材帶到現場。',
          '本次展出多種 3D 線材：PLA、PETG、ABS、ASA、TPU、尼龍與碳纖維等。歡迎墨西哥與拉美經銷商、列印農場與工廠採購現場看樣。',
          '地點：墨西哥城 Centro Banamex。時間：墨西哥當地時間 2026 年 9 月 8–10 日。詢價：evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568',
        ],
        html: mexicoExpo2026Gallery('zh-TW'),
      },
      en: {
        title: 'Qianshuo in Mexico: on the floor with 3D filament ranges',
        excerpt: 'Mexico time 8–10 September 2026 — Foshan Qianshuo joined China Trade Fair Mexico at Centro Banamex, exhibiting PLA, PETG, ABS, ASA, TPU and other 3D filaments.',
        paragraphs: [
          'Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) is in Mexico. From 8 to 10 September 2026, Mexico time, we are taking part in China Trade Fair Mexico 2026 (China (Mexico) Export Brand Joint Expo) at Centro Banamex, Mexico City — bringing our 3D filament ranges onto the show floor.',
          'On display: multiple 3D filaments, including PLA, PETG, ABS, ASA, TPU, nylon and carbon-fiber grades for distributors, print farms, service bureaus and factory buyers in Mexico and LATAM. Come see samples and talk wholesale or private label.',
          'Venue: Centro Banamex, Mexico City. Dates: 8–10 September 2026, Mexico time. Quote: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpo2026Gallery('en'),
      },
      es: {
        title: 'Qianshuo en México: en la feria con gamas de filamento 3D',
        excerpt: 'Hora de México, 8–10 de septiembre de 2026 — Foshan Qianshuo participa en China Trade Fair Mexico en Centro Banamex, con PLA, PETG, ABS, ASA, TPU y más filamentos 3D.',
        paragraphs: [
          'Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) llegó a México. Del 8 al 10 de septiembre de 2026, hora de México, participamos en China Trade Fair Mexico 2026 (China (Mexico) Export Brand Joint Expo) en Centro Banamex, Ciudad de México, con nuestras gamas de filamento 3D en el recinto.',
          'Exponemos varios tipos de filamento 3D: PLA, PETG, ABS, ASA, TPU, nylon y fibra de carbono, para distribuidores, print farms, bureaus y compras industriales de México y LATAM. Bienvenidos a ver muestras y hablar de mayoreo u OEM.',
          'Sede: Centro Banamex, Ciudad de México. Fechas: 8–10 de septiembre de 2026, hora de México. Cotización: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpo2026Gallery('es'),
      },
      ru: {
        title: 'Qianshuo в Мексике: на стенде с линейкой филамента для 3D-принтера',
        excerpt: 'По мексиканскому времени 8–10 сентября 2026 Foshan Qianshuo участвует в China Trade Fair Mexico в Centro Banamex: PLA, PETG, ABS, ASA, TPU и другие филаменты оптом.',
        paragraphs: [
          'Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) в Мексике. С 8 по 10 сентября 2026, время Мексики, мы участвуем в China Trade Fair Mexico 2026 в Centro Banamex, Мехико — вывозим на стенд линейку филамента с завода в Фошане.',
          'На стенде: PLA, PETG, ABS, ASA, TPU, нейлон и карбоновые марки для дистрибьюторов, ферм печати, сервис-бюро и заводских закупок Мексики и Латинской Америки. Приходите за образцами, оптом и белой этикеткой OEM.',
          'Площадка: Centro Banamex, Мехико. Даты: 8–10 сентября 2026. Цена: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
        html: mexicoExpo2026Gallery('ru'),
      },
    },
  },
  {
    id: '2026-09-04-ctin-mexico-stand-0121',
    date: '2026-09-04',
    image: 'assets/news/qianshuo-ctin-mexico-2026-stand-0121-filament-oem.jpg?v=20260904news',
    imageAlt: {
      en: 'Qianshuo 3D printer filament OEM wholesale at CTIN Mexico 2026 stand D121 — unlabeled spools at Centro Banamex trade booth',
      zh: '乾硕 3D 打印耗材 OEM 批发亮相 CTIN México 2026 展位 D121 — 墨西哥城 Centro Banamex 展台线盘',
      es: 'Filamento 3D Qianshuo OEM mayorista en CTIN México 2026 stand D121 — bobinas sin marca en Centro Banamex',
    },
    locales: {
      zh: {
        title: '乾硕亮相 CTIN México 2026：墨西哥城 Centro Banamex 展位 D121',
        excerpt: '9 月 8–10 日，佛山乾硕科技将参加墨西哥城 Centro Banamex 的 CTIN México 2026（第 11 届工业设备与零部件采购展），展位 D121。欢迎经销商、打印农场与工装工厂现场看线材、颗粒料与 FGF 工业机。',
        paragraphs: [
          '佛山市乾硕科技有限公司（Qianshuo / QSENCE）将参加 CTIN México 2026（第 11 届工业设备与零部件采购对接展）。展会时间：2026 年 9 月 8–10 日；地点：墨西哥城 Centro Banamex；我们的展位：D121。',
          '现场可看三类产品：1）3D 打印线材批发 / OEM（PLA、PETG、ABS、ASA、TPU、尼龙、碳纤维等，1.75 mm ±0.03 mm，典型起订 50 kg）；2）3D 打印 / 挤出用颗粒料（25 kg 袋，适合 FGF 与短单降本）；3）C6-FGF / C6-FGF-MAX 工业颗粒打印机（成型体积最大约 530×530×730 mm，封闭腔，适合大件、工装与小批量）。',
          '欢迎墨西哥及拉美的经销商、打印农场、服务局、工装夹具工厂、高校创客实验室前来展位 D121 看样、谈贴牌与年度采购。展会期间可用 WhatsApp 预约会面。',
          '预约 / 询价：evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · 官网 https://qs3dprinterfilament.com',
        ],
      },
      'zh-TW': {
        title: '乾碩亮相 CTIN México 2026：墨西哥城 Centro Banamex 展位 D121',
        excerpt: '9 月 8–10 日，佛山乾碩科技將參加墨西哥城 Centro Banamex 的 CTIN México 2026，展位 D121。歡迎經銷商、列印農場與工裝工廠現場看線材、顆粒與 FGF 工業機。',
        paragraphs: [
          '佛山市乾碩科技有限公司（Qianshuo / QSENCE）將參加 CTIN México 2026。展會時間：2026 年 9 月 8–10 日；地點：墨西哥城 Centro Banamex；展位：D121。',
          '現場可看線材批發 / OEM、顆粒料，以及 C6-FGF 工業顆粒印表機。歡迎墨西哥與拉美經銷商、列印農場、服務局與工裝工廠前來展位 D121。',
          '預約 / 詢價：evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
      },
      en: {
        title: 'Meet Qianshuo at CTIN México 2026 — Stand D121, Centro Banamex',
        excerpt: 'Foshan Qianshuo exhibits at CTIN México 2026, 8–10 September, Centro Banamex, Mexico City, stand D121. Filament OEM wholesale, pellets and FGF industrial printers on the booth.',
        paragraphs: [
          'Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) will exhibit at CTIN México 2026 (11th Industrial Equipment and Parts Network). Dates: 8–10 September 2026. Venue: Centro Banamex, Mexico City. Our stand: D121.',
          'On the booth you can see three lines: 1) 3D printer filament wholesale / OEM — PLA, PETG, ABS, ASA, TPU, nylon, carbon fiber, 1.75 mm ±0.03 mm, typical MOQ 50 kg, FOB China; 2) pellets for 3D printing / extrusion — 25 kg bags for FGF and short runs; 3) industrial pellet printers C6-FGF / C6-FGF-MAX — build up to about 530×530×730 mm, enclosed chamber, for large parts, fixtures and short production.',
          'Distributors, print farms, service bureaus, jigs-and-fixtures plants and university labs in Mexico and LATAM are welcome at stand D121. Book a meeting on WhatsApp during the show.',
          'Quote / meeting: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
      },
      es: {
        title: 'Qianshuo en CTIN México 2026 — Stand D121, Centro Banamex',
        excerpt: 'Foshan Qianshuo expone en CTIN México 2026, 8–10 de septiembre, Centro Banamex, Ciudad de México, stand D121. Filamento OEM, pellets e impresoras FGF en el stand.',
        paragraphs: [
          'Foshan Qianshuo Technology Co., Ltd. (Qianshuo / QSENCE) participa en CTIN México 2026 (11ª Industrial Equipment and Parts Network). Fechas: 8–10 de septiembre de 2026. Sede: Centro Banamex, Ciudad de México. Nuestro stand: D121.',
          'En el stand verá tres líneas: 1) filamento mayorista / OEM — PLA, PETG, ABS, ASA, TPU, nylon, fibra de carbono, 1.75 mm ±0.03 mm, MOQ típico 50 kg, FOB China; 2) pellets para impresión 3D / extrusión — bolsas de 25 kg para FGF y series cortas; 3) impresoras industriales de pellets C6-FGF / C6-FGF-MAX — volumen hasta unos 530×530×730 mm, cámara cerrada, para piezas grandes, utillaje y series cortas.',
          'Distribuidores, print farms, bureaus, plantas de utillaje y laboratorios universitarios de México y LATAM: les esperamos en el stand D121. Puede agendar reunión por WhatsApp durante la feria.',
          'Cotización / reunión: evans@qs3dprinterfilament.com · WhatsApp +852 5307 0568 · https://qs3dprinterfilament.com',
        ],
      },
    },
  },
];

function getNewsPostsSorted() {
  return [...NEWS_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

function localizeCaptionText(text, lang) {
  const s = String(text || '').trim();
  if (!s) return s;
  const wantZh = lang === 'zh' || lang === 'zh-TW';
  const keepCjk = wantZh || lang === 'ja' || lang === 'ko';
  const hasCjk = /[\u3400-\u9fff]/.test(s);
  if (!hasCjk) return s;
  const idx = s.lastIndexOf(' / ');
  if (idx !== -1) {
    const left = s.slice(0, idx).trim();
    const right = s.slice(idx + 3).trim();
    const rightCjk = /[\u3400-\u9fff]/.test(right);
    const leftCjk = /[\u3400-\u9fff]/.test(left);
    if (wantZh) return (rightCjk ? right : leftCjk ? left : s);
    if (rightCjk && !leftCjk) return left;
    if (leftCjk && !rightCjk) return right;
  }
  if (keepCjk) return s;
  const cjkN = (s.match(/[\u3400-\u9fff]/g) || []).length;
  const latinN = (s.match(/[A-Za-zА-Яа-я]/g) || []).length;
  return cjkN > latinN ? '' : s;
}

function localizeRichHtml(html, lang) {
  if (!html) return html;
  return String(html)
    .replace(/<figcaption>([\s\S]*?)<\/figcaption>/gi, (_, inner) => {
      const t = localizeCaptionText(inner.replace(/<[^>]+>/g, ''), lang);
      return t ? `<figcaption>${t}</figcaption>` : '';
    })
    .replace(/\s(alt|title)="([^"]*)"/gi, (m, attr, val) => {
      const t = localizeCaptionText(val, lang);
      if (!t) return m;
      return ` ${attr}="${t.replace(/"/g, '&quot;')}"`;
    });
}

function getNewsPostById(id) {
  return NEWS_POSTS.find((p) => p.id === id) || null;
}

function getNewsLocale(post, lang) {
  if (!post) return null;
  const l = lang || 'en';
  let loc = null;
  if (post.locales?.[l]) loc = post.locales[l];
  else if (l === 'zh-TW' && post.locales?.zh) loc = post.locales.zh;
  else if (l === 'es' && post.locales?.es) loc = post.locales.es;
  else if (l === 'ru' && post.locales?.ru) loc = post.locales.ru;
  else loc = post.locales?.en || post.locales?.zh || null;
  if (!loc) return null;
  const out = { ...loc };
  if (out.html) out.html = localizeRichHtml(out.html, l);
  return out;
}

function formatNewsDate(dateStr, lang) {
  try {
    const d = new Date(dateStr + 'T00:00:00Z');
    const loc = lang === 'zh' || lang === 'zh-TW' ? 'zh-CN' : lang === 'es' ? 'es-MX' : 'en-US';
    return d.toLocaleDateString(loc, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
  } catch (_) {
    return dateStr;
  }
}
