# `content/` folder usage guide

This project is **file-based**: everything under `content/` is read at **build time** by `src/lib/content.ts` and `scripts/build-search-index.mjs`. After you change files, run **`npm run build`** (or let CI deploy) so the live site and `public/search-index.json` update.

**Cloudflare Pages CMS** uses the same paths and fields (see `.pages.yml` in the repo root).

---

## Folder overview

| Path | Format | One file = |
|------|--------|------------|
| `content/blogs/` | Markdown (`.md`) | One blog/article |
| `content/doctors/` | JSON (`.json`) | One doctor profile |
| `content/videos/` | JSON (`.json`) | One video / talk |
| `content/research/` | JSON (`.json`) | One research paper entry |
| `content/tags.json` | JSON | Global tag & specialty list (single file) |

**Images / PDFs** referenced in content usually live under `public/` (e.g. `public/uploads/`, `/dr_bharti_kalra.jpg`).

---

## `content/blogs/*.md` (not JSON — included for completeness)

Each article is a `.md` file with **YAML frontmatter** at the top, then markdown body.

### Frontmatter fields

| Field | Required | Used for |
|-------|----------|----------|
| `title` | Yes | Page title, cards, search |
| `slug` | Yes | URL: `/blogs/{slug}/` (should match filename: `{slug}.md`) |
| `date` | Recommended | Sort order, display (ISO date string, e.g. `2025-08-09`) |
| `published` | Optional (default `true`) | If `false`, hidden from lists and search index |
| `excerpt` | Optional | Listings, SEO description |
| `coverImage` | Optional | Card image (URL or `/path` under `public/`) |
| `externalLink` | Optional | If set, card can link off-site (`linkType: external`) |
| `pdfUrl` | Optional | Link to PDF in `/uploads/...` |
| `tags` | Optional | List of strings or comma-separated (see **Tags** below) |
| `author` | Optional | Defaults to `"Bharti Hospital"` if omitted |
| `specialty` | Optional | Defaults from first tag or `"Clinical Insights"` |
| `linkType` | Optional | `article` \| `external` \| `pdf` — auto-derived if omitted |
| `createdAt` | Optional | Fallback for sorting |

Body below `---` is markdown → HTML on the blog detail page.

### Example

```markdown
---
title: "My Article Title"
slug: "my-article-title"
date: "2025-08-09"
published: true
excerpt: "Short summary for listings."
coverImage: "/uploads/my-cover.jpg"
externalLink: ""
pdfUrl: ""
tags:
  - "Hormone Health"
  - "Lifestyle"
---

Article body in markdown...
```

---

## `content/doctors/*.json`

One JSON file per doctor. **Filename** should match **`slug`** (e.g. `dr-bharti-kalra.json`).

Used on: home (founders section), `getDoctorBySlug()` on `/doctors/dr-bharti-kalra/` and `/doctors/dr-sanjay-kalra/`.

### Fields

| Field | Required | Type | Used for |
|-------|----------|------|----------|
| `name` | Yes | string | Display name |
| `slug` | Yes | string | URL slug; falls back to filename without `.json` |
| `designation` | Optional | string | Role/title (also accepts legacy `title`) |
| `specialty` | Optional | string | Tagline/specialty (also accepts legacy `tagline`) |
| `photo` | Optional | string | Path under `public/`, e.g. `/dr_bharti_kalra.jpg` |
| `shortBio` | Optional | string | Short text (also accepts `summary`) |
| `fullBio` | Optional | string | Long bio on profile; defaults to `shortBio` |
| `qualifications` | Optional | string **or** string[] | Degrees; array is joined with newlines in the app |
| `degrees` | Optional | string | Extra display field |
| `experienceYears` | Optional | string | Profile stats (if UI shows them) |
| `publicationsCount` | Optional | string | Profile stats |
| `citationsCount` | Optional | string | Profile stats |
| `booksCount` | Optional | string | Profile stats |
| `positions` | Optional | string **or** string[] | Positions list |
| `concepts` | Optional | string **or** string[] | Key concepts |
| `awards` | Optional | string **or** string[] | Awards |
| `id` | Optional | string | Defaults to filename without extension |

### Sort order

`dr-sanjay-kalra` and `dr-bharti-kalra` are listed first (hard-coded order in `content.ts`); others sort by `name`.

### Example

```json
{
  "name": "Dr. Bharti Kalra",
  "slug": "dr-bharti-kalra",
  "designation": "Head, Department of Obstetrics & Gynaecology",
  "specialty": "Pioneer in Gestational Diabetes & Women's Health",
  "photo": "/dr_bharti_kalra.jpg",
  "shortBio": "Short paragraph for cards.",
  "fullBio": "Longer biography for the profile page.",
  "qualifications": [
    "MD (Obstetrics & Gynaecology) — Example University"
  ]
}
```

### Note on doctor pages

Dedicated routes exist for `dr-bharti-kalra` and `dr-sanjay-kalra` under `src/app/doctors/`. New doctors need both a JSON file **and** a new page route (or a future dynamic `[slug]` page) to be fully linked.

---

## `content/videos/*.json`

One JSON file per video. **Filename** can be anything ending in `.json` (e.g. `vid_1.json`); **`id`** defaults to the filename without extension.

Used on: home **Talks** section, search index, search UI.

### Fields

| Field | Required | Type | Used for |
|-------|----------|------|----------|
| `title` | Yes | string | Card title |
| `url` | Yes* | string | Embed/watch URL (`videoUrl` alias also supported) |
| `videoUrl` | Alias | string | Same as `url` |
| `thumbnail` | Optional | string | Image URL or `/public` path |
| `speaker` | Optional | string | Speaker name |
| `specialty` | Optional | string | Filtering / labels |
| `date` | Optional | string | Sort (newest first); ISO date |
| `tags` | Optional | string[] or string | Tags (comma-split if string) |
| `duration` | Optional | string | Defaults to `"CME Talk"` in UI |
| `id` | Optional | string | Defaults from filename |
| `createdAt` | Optional | string | Sort fallback |

\* At least one of `url` or `videoUrl` should be set.

### Example

```json
{
  "title": "Recent Advances in Hormones",
  "url": "https://www.youtube.com/embed/VIDEO_ID",
  "thumbnail": "https://images.unsplash.com/...",
  "speaker": "Dr. Sanjay Kalra",
  "specialty": "Endocrinology",
  "date": "2024-02-29",
  "tags": ["Hormone Health", "CME & Research"]
}
```

---

## `content/research/*.json`

One JSON file per research highlight. **Filename** → default `id` if `id` is omitted.

Used on: home **Research** section, search.

### Fields

| Field | Required | Type | Used for |
|-------|----------|------|----------|
| `title` | Yes | string | Paper title |
| `authors` | Optional | string | Author line |
| `journal` | Optional | string | Journal name |
| `year` | Optional | number or string | Sort (newest year first) |
| `link` | Optional | string | External URL; defaults to `pdfUrl` or `#` |
| `pdfUrl` | Optional | string | PDF in `/uploads/...` |
| `summary` | Optional | string | Card / detail summary |
| `tags` | Optional | string[] or string | Topics; first tag can set `specialty` |
| `specialty` | Optional | string | Label; defaults to first tag or `"Clinical Research"` |
| `id` | Optional | string | From filename if omitted |
| `createdAt` | Optional | string | Extra metadata |

### Example

```json
{
  "title": "Gestational Diabetes and Long-Term Maternal Risk",
  "authors": "Dr. Bharti Kalra, Dr. Sanjay Kalra",
  "journal": "Journal Name",
  "year": 2021,
  "link": "https://example.com/paper",
  "pdfUrl": "",
  "summary": "Brief description for the site.",
  "tags": ["Gestational Diabetes", "CME & Research"]
}
```

---

## `content/tags.json` (single JSON file)

Defines **specialties** and **tags** used across the site (filters, consistency). Not the same as per-item `tags` arrays on blogs/videos/research — those should **align names** with entries here when possible.

### Structure

The app accepts either shape:

**Preferred (wrapper):**

```json
{
  "tags": [
    { "name": "Endocrinology", "category": "specialty" },
    { "name": "PCOS", "category": "tag" }
  ]
}
```

**Or** a top-level array:

```json
[
  { "name": "Endocrinology", "category": "specialty" }
]
```

### Per-entry fields

| Field | Required | Type | Used for |
|-------|----------|------|----------|
| `name` | Yes | string | Display label (use same spelling on blogs/videos/research `tags`) |
| `category` | Optional | string | `"specialty"` or `"tag"` (also accepts `type`) |
| `id` | Optional | string | Defaults to `tag_1`, `tag_2`, … |
| `color` | Optional | string | UI hint (defaults to `"blue"`) |

Used in: tag helpers via `getTags()`, included in **`public/search-index.json`** for site search.

---

## How `tags` work on blogs, videos, and research

In code, `tags` can be:

- YAML/JSON **array of strings**: `["PCOS", "Lifestyle"]`
- A single **comma-separated string**: `"PCOS, Lifestyle"`

They power filtering on the home page and search. Matching names in `content/tags.json` keeps filters consistent.

---

## Search index (`public/search-index.json`)

On every **`npm run build`**, `scripts/build-search-index.mjs` reads:

- all published blogs from `content/blogs/`
- all `content/videos/*.json`
- all `content/research/*.json`
- `content/tags.json`

and writes **`public/search-index.json`**. The search page and search modal load this file in the browser.

If search results look stale, rebuild and redeploy.

---

## Checklist: add new content

| Action | Steps |
|--------|--------|
| **New blog** | Add `content/blogs/{slug}.md`, set `published: true`, run build |
| **New video** | Add `content/videos/vid_N.json` with `title` + `url` |
| **New research** | Add `content/research/res_N.json` |
| **New tag** | Add entry to `content/tags.json`, use same `name` on items |
| **New doctor** | Add `content/doctors/{slug}.json`; add route under `src/app/doctors/` if needed |
| **New image/PDF** | Put file in `public/uploads/` (or `public/`), reference path in JSON/MD |

---

## Editing without touching Git (client)

Enable **Cloudflare Pages CMS** on the Pages project; collections map to the same paths and fields as in **`.pages.yml`**. Saves commit to the repo and trigger a new build.

---

## Related code (developers)

| File | Role |
|------|------|
| `src/lib/content.ts` | Load and normalize all `content/` data |
| `scripts/build-search-index.mjs` | Build search JSON |
| `.pages.yml` | CMS field definitions |
| `src/app/page.tsx` | Passes content into home UI |