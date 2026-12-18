# Existing Repository Audit: `bhartihospital.com`

## Overview
The previous workspace contained a Next.js + Prisma application (deployed to `bharti-hospital.pages.dev`) seeded with placeholder articles, dummy journal citations, external Unsplash stock photography, dead `#` social links, and a hardcoded phone number (`+91 92158 48555`). All legacy application files and placeholder content have been removed in preparation for the static Astro + Tailwind CSS v4 rebuild.

## Salvaged Assets & Verified Facts

| Item | Original Location | New Location / Status | Notes |
|---|---|---|---|
| Dr. Sanjay Kalra portrait | `public/dr_sanjay_kalra.jpg` | `raw_images/dr_sanjay_kalra.jpg` | Real consultant portrait (27.9 KB JPEG). |
| Dr. Bharti Kalra portrait (cropped) | `public/dr_bharti_kalra.jpg` | `raw_images/dr_bharti_kalra.jpg` | Real consultant portrait (439 KB PNG saved with `.jpg` extension). |
| Dr. Bharti Kalra portrait (full resolution) | `public/file_00000000c93c82089f6ca817e93ed650.png` | `raw_images/dr_bharti_kalra_original.png` | High-resolution uncropped portrait (2.32 MB PNG) of the same sitting; preserved as master copy. |
| Verified Hospital Address | `src/components/ContactSection.tsx` | Retained for site copy & JSON-LD | `Kunjpura Rd, Saini Colony, Wazir Chand Colony, Sector 12, Karnal, Haryana 132001` |
| Local reference PDF | `Bharti Hospital.pdf` | Retained untouched in workspace root | Reference document (not served on site). |

No verified local hospital building photographs, verified patient articles, or verified visiting/allied staff rosters were present in the previous repository.

## Removed Files & Placeholder Content

| Category | Removed Paths / Items | Reason |
|---|---|---|
| Legacy Next.js application | `src/`, `next.config.mjs`, `next-env.d.ts`, `postcss.config.js`, `tailwind.config.js`, `.next/`, `out/`, `package-lock.json` | Replaced by static Astro + Tailwind CSS v4 architecture. |
| Legacy database & seed files | `prisma/` (`schema.prisma`, `seed.ts`, `seed_doctors.js`), `data/bharti_db.json`, `.env.example`, `SECURITY_UPDATED (1).md` | Contained hardcoded admin hash, dummy inquiries, and seeded placeholder content. |
| External Unsplash stock photos | 11 `images.unsplash.com` URLs in `data/bharti_db.json` and `prisma/seed.ts` | Replaced with zero stock imagery; only real local consultant portraits are used. |
| Unverified / dummy uploads | `public/uploads/14364412-417a-41c8-b683-bd0cba168578.jpg` (stock woman with camera), `public/uploads/347fada3-5815-4a9f-8cf3-c02d01342112.jpeg` (unidentified test upload) | Test CMS uploads unrelated to hospital consultants or facilities. |
| Dummy articles, videos & fake journals | `Journal of Cities`, `Journal of Start`, `Journal of Chemia. Is.co`, placeholder YouTube links (`dQw4w9WgXcQ`), and AI-generated blog posts in `bharti_db.json` / `seed.ts` | Fabricated placeholder records. |
| Phone numbers & dead social links | `+91 92158 48555`, `tel:+919215848555` in `ContactSection.tsx`, `#` links for Privacy, Terms, LinkedIn, Twitter, Facebook in `Footer.tsx` | Removed completely across all templates, footers, and structured data. |
