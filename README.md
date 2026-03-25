# Blogg - Next.js Blogg Platform

En moderne, SEO-optimalisert blogg bygget med Next.js 14+, App Router, Markdown/MDX støtte og affiliate link tracking.

## Funksjoner

- ✅ **Next.js 14+** med App Router
- ✅ **Markdown/MDX** støtte for artikler
- ✅ **SEO-optimalisert** med metadata, Open Graph, Twitter Cards
- ✅ **RSS feed** (`/rss.xml`)
- ✅ **Sitemap** (`/sitemap.xml`)
- ✅ **Affiliate link tracking** komponent
- ✅ **Statisk eksport** - klar for Vercel
- ✅ **Dark mode** støtte
- ✅ **Responsivt design** med Tailwind CSS

## Prosjektstruktur

```
my-app/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout med metadata
│   ├── page.tsx             # Hjemmeside
│   ├── blog/
│   │   ├── page.tsx         # Artikkelliste
│   │   └── [slug]/
│   │       └── page.tsx     # Individuell artikkel
│   ├── rss.xml/
│   │   └── route.ts         # RSS feed
│   └── sitemap.ts           # Sitemap
├── components/
│   ├── ArticleCard.tsx      # Artikkelkort komponent
│   ├── ArticleContent.tsx   # Markdown renderer
│   └── AffiliateLink.tsx    # Affiliate link med tracking
├── content/
│   └── articles/            # Markdown artikkelfiler
├── lib/
│   └── articles.ts          # Artikkel-loading logikk
└── public/                  # Statiske filer
```

## Kom i gang

### 1. Installer avhengigheter

```bash
cd my-app
npm install
```

### 2. Kjør utviklingsserver

```bash
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000) i nettleseren.

### 3. Bygg for produksjon

```bash
npm run build
```

Dette genererer statiske filer i `dist/`-mappen.

## Legge til nye artikler

1. Opprett en ny `.md` eller `.mdx` fil i `content/articles/`
2. Bruk følgende frontmatter format:

```markdown
---
title: "Din Artikkeltittel"
description: "En kort beskrivelse av artikkelen"
date: "2025-03-25"
author: "Ditt Navn"
tags: ["tag1", "tag2", "tag3"]
coverImage: "/images/din-bilde.jpg"  # valgfritt
---

# Din Artikkeltittel

Din artikkelinnhold her...
```

### Støttet Markdown

- Overskrifter (# ## ###)
- Fet og kursiv tekst
- Lister (ordnede og uordnede)
- Lenker
- Bilder
- Kodeblokker
- Sitater
- Horisontale linjer

## Affiliate Links

Bruk `AffiliateLink` komponenten for å spore affiliate klikk:

```tsx
import AffiliateLink from "@/components/AffiliateLink";

<AffiliateLink 
  href="https://example.com/product" 
  trackingId="din-affiliate-id"
>
  Kjøp produktet her
</AffiliateLink>
```

## Deploy til Vercel

### Alternativ 1: Vercel CLI

1. Installer Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

### Alternativ 2: GitHub Integration

1. Push koden til GitHub
2. Gå til [vercel.com](https://vercel.com)
3. Importer prosjektet
4. Konfigurer byggeinnstillinger:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Miljøvariabler

Opprett en `.env.local` fil for lokal utvikling:

```env
NEXT_PUBLIC_SITE_URL=https://dindomain.no
```

I Vercel, legg til under Project Settings → Environment Variables.

## SEO

Bloggen er optimalisert for søkemotorer med:

- Dynamiske metadata per side
- Open Graph tags for sosiale medier
- Twitter Card støtte
- Strukturerte URL-er (`/blog/slug`)
- RSS feed for syndikering
- XML sitemap
- Semantisk HTML

## Tilpasning

### Farger

Rediger `app/globals.css` for å endre fargetemaet.

### Fonter

Fonter konfigureres i `app/layout.tsx`.

### Layout

Header og footer er definert i `app/layout.tsx`.

## Lisens

MIT
