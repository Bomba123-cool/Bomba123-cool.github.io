# Sasha Parchevskyi — Portfolio

Persoonlijk portfolio van **Sasha Parchevskyi**, front-end developer uit Ede.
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
- Contactformulier: maak een gratis key aan op https://web3forms.com en zet die in `.env` als `VITE_WEB3FORMS_KEY` (lokaal) en als repository secret `VITE_WEB3FORMS_KEY` (GitHub Actions).
- Domein: `VITE_SITE_URL` in `.env.production` (gebruikt voor SEO-tags, sitemap en robots.txt).

## Deploy
Elke push naar `main` wordt automatisch gepubliceerd via GitHub Pages (`.github/workflows/deploy.yml`).
