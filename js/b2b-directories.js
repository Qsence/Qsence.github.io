/**
 * B2B 平台店铺链接 · 有真实 URL 后填入 url，留空则回退到平台首页
 * directories.html 与 prerender footer 可引用此配置
 */
const B2B_DIRECTORIES = [
  {
    id: 'alibaba',
    name: 'Alibaba',
    url: '',
    fallback: 'https://www.alibaba.com',
    desc: 'Global B2B marketplace — 3D printer filament OEM & wholesale RFQ',
  },
  {
    id: 'made-in-china',
    name: 'Made-in-China',
    url: 'https://www.made-in-china.com/showroom/qs3dprinterfilament',
    fallback: 'https://www.made-in-china.com/showroom/qs3dprinterfilament',
    desc: 'QSENCE filament showroom — Foshan Qianshuo on Made-in-China',
  },
  {
    id: 'globalsources',
    name: 'Global Sources',
    url: '',
    fallback: 'https://www.globalsources.com',
    desc: 'Verified suppliers — PLA PETG ABS TPU export partners',
  },
  {
    id: 'europages',
    name: 'Europages',
    url: '',
    fallback: 'https://www.europages.co.uk',
    desc: 'European B2B directory — filament manufacturer & distributor matchmaking',
  },
  {
    id: 'thomasnet',
    name: 'Thomasnet',
    url: '',
    fallback: 'https://www.thomasnet.com',
    desc: 'Industrial suppliers (US) — 3D printing materials & plastics',
  },
  {
    id: 'kompass',
    name: 'Kompass',
    url: '',
    fallback: 'https://www.kompass.com',
    desc: 'Worldwide company directory — OEM filament & polymer suppliers',
  },
  {
    id: 'tradekey',
    name: 'TradeKey',
    url: '',
    fallback: 'https://www.tradekey.com',
    desc: 'Import/export leads — wholesale 3D printing filament',
  },
  {
    id: 'exportersindia',
    name: 'ExportersIndia',
    url: '',
    fallback: 'https://www.exportersindia.com',
    desc: 'India-facing B2B — filament importers & distributors',
  },
];

function b2bDirectoryHref(entry) {
  return (entry.url && entry.url.trim()) ? entry.url.trim() : entry.fallback;
}
