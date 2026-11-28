# Sasha Parchevskyi — Portfolio

Persoonlijk portfolio van **Sasha Parchevskyi**, front-end developer uit Barneveld.
Gebouwd met React, Vite en Tailwind CSS.

🌐 **Live:** https://bomba123-cool.github.io

## Lokaal draaien
```bash
npm install
npm run dev
```

## Configuratie
- Teksten: `src/data.js`
- Foto's: `public/profile.jpg`, `public/og-image.jpg` (preview bij delen op social media)
- Contactformulier: Web3Forms-key staat in `.env.production` / `.env.development` als `VITE_WEB3FORMS_KEY` (publiek bedoeld, beheer op https://web3forms.com).
- Domein: `VITE_SITE_URL` in `.env.production` (gebruikt voor SEO-tags, sitemap en robots.txt).

## Deploy
Elke push naar `main` wordt automatisch gepubliceerd via GitHub Pages (`.github/workflows/deploy.yml`).
