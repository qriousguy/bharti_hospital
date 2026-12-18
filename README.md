# Bharti Hospital & BRIDE (`bhartihospital.com`)

Static website built with Astro and Tailwind CSS v4 for Cloudflare Pages.

## Local Development

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Contact Form Setup (Web3Forms)

The static inquiry form on `/contact` submits to `https://api.web3forms.com/submit` using the public environment variable `PUBLIC_WEB3FORMS_KEY`.

1. Create a free access key at [web3forms.com](https://web3forms.com/) tied to the hospital's administrative email address.
2. For local testing, create a `.env` file in the repository root:
   ```env
   PUBLIC_WEB3FORMS_KEY=your-web3forms-access-key
   ```
3. For Cloudflare Pages deployment, add `PUBLIC_WEB3FORMS_KEY` under **Settings > Environment variables** for Production and Preview environments.

## Photo Processing

Consultant portraits in `raw_images/` are cropped and exported to `public/images/*.webp` deterministically with Pillow:

```bash
python scripts/process_photos.py
```

## Cloudflare Pages Deployment

- **Build command:** `npm run build`
- **Build output directory:** `dist`
