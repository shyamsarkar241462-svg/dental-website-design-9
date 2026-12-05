# Master Agency Boilerplate — Client Launch Blueprint

This boilerplate is a lean, zero-bloat, config-driven Next.js App Router template engineered for **95–100 Lighthouse scores** and **Local SEO dominance** across any local service niche (Dentists, Dermatologists, Photographers, Salons, etc.).

---

## Architecture Overview

- **`src/config/site.ts`** — Single Source of Truth for business identity, NAP (Name, Address, Phone), geo-coordinates, opening hours, services, target neighborhoods, FAQs, and review/social trust signals.
- **`src/lib/seo.ts`** — `constructMetadata()` helper generating canonical URLs, OpenGraph, Twitter Cards, and robots directives from `siteConfig`.
- **`src/components/seo/SchemaMarkup.tsx`** — `next-seo` v7 JSON-LD wrappers (`LocalBusinessSchema`, `FAQSchema`, `BreadcrumbSchema`) dynamically typed via `siteConfig.niche`.
- **`src/app/services/[slug]/page.tsx`** — Programmatic service landing pages with `generateStaticParams`, `generateMetadata`, FAQ schema, and pre-selected WhatsApp booking.
- **`src/app/locations/[area]/page.tsx`** — Programmatic hyper-local landing pages targeting `[Service/Niche] in [Area], [City]`.
- **`src/components/agency/`** — Conversion primitives:
  - `SmartWhatsAppForm.tsx` (2-step zero-API WhatsApp lead capture)
  - `BookingEmbed.tsx` (lazy-loaded Cal.com / Calendly wrapper)
  - `OptimizedImage.tsx` (`next/image` wrapper with LCP `isLcp` & `sizes` defaults)
- **`src/app/robots.ts` & `src/app/sitemap.ts`** — Automated crawlability and dynamic XML sitemap generation.

---

## Launching a New Client Site in 5 Minutes

### Step 1: Clone & Install
```bash
npm install
```

### Step 2: Set Environment Variable
Create `.env.local` (or set in Vercel/Netlify):
```env
NEXT_PUBLIC_APP_URL=https://clientdomain.com
```

### Step 3: Swap `src/config/site.ts` Using AI
Copy your client's raw details (Google Business Profile link, services list, pricing, target neighborhoods, phone/WhatsApp) and paste the prompt below into your AI assistant:

> **AI Client Generation Prompt:**
> "Read `src/config/site.ts` and `src/styles/global.css`. Replace `siteConfig` in `src/config/site.ts` with the following client details while keeping all TypeScript types intact:
> - Business Name: [Name]
> - Niche (`BusinessNiche`): ['Dentist' | 'MedicalClinic' | 'LocalBusiness' | 'PhotographyBusiness' | 'BeautySalon']
> - Phone & WhatsApp: [Phone / WhatsApp]
> - Full Address & Lat/Lng: [Address, Pin Code, Coordinates]
> - Opening Hours: [Hours]
> - Services (with slugs, pricing, duration, and 2–3 FAQs each): [List]
> - Target Neighborhoods (with landmarks): [List]
> - Socials & Google Rating/Review Count: [Links & Numbers]
> Also update the Tailwind theme/color tokens in `src/styles/global.css` and `src/app/layout.tsx` (`themeColor`) to match the client's brand palette: [Primary & Accent Colors]. Run `npm run check:types && npm run build` to verify zero errors."

### Step 4: Add Client Brand Assets
Replace the assets in `public/`:
- `public/assets/images/logo.png`
- `public/assets/images/og-cover.png` (1200×630)
- Favicons (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`)

### Step 5: Verify & Deploy
```bash
npm run check:types
npm run build
```
Deploy to Vercel/Cloudflare/Netlify. Test structured data with [Google Rich Results Test](https://search.google.com/test/rich-results).
