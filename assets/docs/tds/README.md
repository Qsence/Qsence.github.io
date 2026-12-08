# Qianshuo Technical Data Sheets (TDS)

Generated from website product data (`js/products.js` + `js/product-landing.js`).

**Do not treat Blog articles as TDS** — blog “spec tables” are SEO/marketing summaries.

## Location

| Path | Use |
|------|-----|
| `/assets/docs/tds/{id}-tds-en.pdf` | Public download URL |
| Product detail page | “Download TDS (EN)” button |
| Sales email / WhatsApp | Attach from this folder |

## Regenerate

```powershell
$env:Path = "C:\software\node;" + $env:Path
Set-Location -LiteralPath "D:\02乾硕个人文件\3D打印官网"
node _scripts/generate-tds-pdfs.mjs
```

Revision: 2026-08-01 · 25 files
