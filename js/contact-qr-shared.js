/**
 * 共享联系二维码路径
 */
const CONTACT_QR_VERSION = '20260801wc';

function contactQrSrc(name) {
  return `/assets/contact/${name}-qr.png?v=${CONTACT_QR_VERSION}`;
}

const CONTACT_QR = {
  whatsapp: { src: contactQrSrc('whatsapp'), labelKey: 'contact_qr_wa', defaultLabel: 'WhatsApp' },
  wechat: { src: contactQrSrc('wechat'), labelKey: 'contact_qr_wechat', defaultLabel: 'WeChat' },
  line: { src: contactQrSrc('line'), labelKey: 'contact_qr_line', defaultLabel: 'LINE' },
  zalo: { src: contactQrSrc('zalo'), labelKey: 'contact_qr_zalo', defaultLabel: 'Zalo' },
  tiktok: { src: contactQrSrc('tiktok'), labelKey: 'contact_qr_tiktok', defaultLabel: 'TikTok' },
};
