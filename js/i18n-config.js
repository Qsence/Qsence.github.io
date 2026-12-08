/**
 * Qianshuo · 语言配置（含可收录 es / it）
 */
const LANGUAGES = [
  { code: 'en',    label: 'English',              native: 'English',              flag: '🇺🇸', dir: 'ltr' },
  { code: 'th',    label: 'Thai',                 native: 'ไทย',                  flag: '🇹🇭', dir: 'ltr' },
  { code: 'ja',    label: 'Japanese',             native: '日本語',               flag: '🇯🇵', dir: 'ltr' },
  { code: 'ru',    label: 'Russian',              native: 'Русский',              flag: '🇷🇺', dir: 'ltr' },
  { code: 'id',    label: 'Indonesian',           native: 'Bahasa Indonesia',     flag: '🇮🇩', dir: 'ltr' },
  { code: 'vi',    label: 'Vietnamese',           native: 'Tiếng Việt',           flag: '🇻🇳', dir: 'ltr' },
  { code: 'zh',    label: 'Chinese',              native: '简体中文',             flag: '🇨🇳', dir: 'ltr' },
  { code: 'ko',    label: 'Korean',               native: '한국어',               flag: '🇰🇷', dir: 'ltr' },
  { code: 'pt-BR', label: 'Portuguese (Brazil)',  native: 'Português (Brasil)',   flag: '🇧🇷', dir: 'ltr' },
  { code: 'es',    label: 'Spanish',              native: 'Español',              flag: '🇪🇸', dir: 'ltr' },
  { code: 'it',    label: 'Italian',              native: 'Italiano',             flag: '🇮🇹', dir: 'ltr' },
  { code: 'ar',    label: 'Arabic',               native: 'العربية',              flag: '🇸🇦', dir: 'rtl' },
  { code: 'zh-TW', label: 'Traditional Chinese',  native: '繁體中文',             flag: '🇹🇼', dir: 'ltr' },
  { code: 'de',    label: 'German',               native: 'Deutsch',              flag: '🇩🇪', dir: 'ltr' },
  { code: 'fr',    label: 'French',               native: 'Français',             flag: '🇫🇷', dir: 'ltr' },
  { code: 'hi',    label: 'Hindi',                native: 'हिन्दी',               flag: '🇮🇳', dir: 'ltr' },
];

const DEFAULT_LANG = 'en';
/** Google Analytics 4 Measurement ID — 留空则不加载 */
const SITE_GA4_ID = 'G-D0GZPVTYLP';
/** Yandex Metrica 计数器 ID（纯数字）。留空则不加载。在 metrica.yandex.ru 创建后填入 */
const SITE_METRICA_ID = '112303745';
const LANG_STORAGE_KEY = 'qs-lang';
/** 用户在下拉框手动选过语言时写入，之后不再被国家/浏览器自动覆盖 */
const LANG_MANUAL_KEY = 'qs-lang-manual';

/**
 * ISO 国家/地区码 → 站点语言（按当地常用语）
 * 未列出的国家默认英文，再回退浏览器语言
 */
const COUNTRY_LANG = {
  TH: 'th',
  JP: 'ja',
  RU: 'ru', BY: 'ru', KZ: 'ru',
  ID: 'id',
  VN: 'vi',
  CN: 'zh',
  KR: 'ko',
  BR: 'pt-BR',
  PT: 'pt-BR',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  IT: 'it', SM: 'it', VA: 'it',
  SA: 'ar', AE: 'ar', EG: 'ar', IQ: 'ar', JO: 'ar', KW: 'ar', QA: 'ar',
  BH: 'ar', OM: 'ar', LB: 'ar', MA: 'ar', DZ: 'ar', TN: 'ar', YE: 'ar',
  TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  DE: 'de', AT: 'de', LI: 'de',
  FR: 'fr', MC: 'fr',
  IN: 'hi',
  US: 'en', GB: 'en', AU: 'en', NZ: 'en', IE: 'en', CA: 'en',
  SG: 'en', MY: 'en', PH: 'en', ZA: 'en', NG: 'en', KE: 'en',
  NL: 'en', BE: 'fr', CH: 'de', SE: 'en', NO: 'en', DK: 'en', FI: 'en',
  PL: 'en', CZ: 'en', RO: 'en', HU: 'en', TR: 'en', IL: 'en',
};
