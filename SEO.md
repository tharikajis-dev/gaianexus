# GaiaNexus SEO

Technical + on-page SEO implemented on the `redesign/the-mix` branch.
Canonical domain: **https://gaianexus.tech**

## What was done

- **Metadata** (`app/layout.tsx`, `app/seo.ts`, per-route `layout.tsx` for
  `/blog` and `/testimonials`): `metadataBase`, title template
  (`%s | GaiaNexus`), keyword-natural titles/descriptions per route,
  keywords, authors/creator/publisher, canonical URLs, robots directives
  (index/follow, `max-image-preview: large`), OpenGraph (website, en_IN +
  ta/zh/ar alternates) and Twitter `summary_large_image` cards,
  theme-color `#081C14`.
- **Social share image**: `public/og-image.jpg` (1200×630, ~129 KB) —
  composited from the real field/Aman-bottles photo with the tree logo and
  tagline. Apple touch icon + 192/512 manifest icons generated from the logo.
- **Crawl files**: `app/robots.ts` (allow all, disallow `/api/`, sitemap
  URL), `app/sitemap.ts` (home/blog/testimonials with priorities),
  `app/manifest.ts` (name, colors, icons).
- **Structured data** (JSON-LD in the root layout, facts from site copy
  only): `Organization` (logo, email, phones, contact points, slogan),
  `WebSite`, `WebPage`, and an `ItemList` of the 10 Aman products
  (name/category/description/brand — no prices, offers or ratings, since
  the site does not publish them). FAQ schema was intentionally skipped:
  there is no visible FAQ section, and schema must match visible content.
  Adding a visible FAQ section later would unlock FAQ rich results.
- **On-page**: exactly one H1 per route (blog/testimonials promoted from
  H2), logical heading hierarchy, `header`/`main`/`section`/`footer`
  landmarks with aria-labels, descriptive image alt text (decorative
  images marked aria-hidden), internal links in nav/footer, hero image
  `priority` + `sizes="100vw"` for LCP, lazy loading below the fold via
  `next/image`.
- **Note on locales**: language switching (en/ta/zh/ar) is client-side, so
  search engines see English metadata/canonicals. True multilingual SEO
  would need locale routes (e.g. `/ta/...`) with `hreflang` — a future
  project, not a quick fix.

## Post-launch checklist (Tharik, after merging to production)

1. **Google Search Console** — add `gaianexus.tech` as a Domain property,
   verify via DNS TXT (or set `GOOGLE_SITE_VERIFICATION` in Vercel env
   vars and redeploy — the code already supports it), then submit
   `https://gaianexus.tech/sitemap.xml`.
2. **Bing Webmaster Tools** — import from Search Console or verify with
   `BING_SITE_VERIFICATION` env var; submit the same sitemap.
3. **Google Business Profile** — create/claim the GaiaNexus profile with
   the same name, phone numbers and website so local/map searches match
   the site's structured data.
4. **Check sharing** — paste the homepage URL into WhatsApp/LinkedIn/X
   (or Facebook's Sharing Debugger) and confirm the OG image + title show.
5. **Content that earns rankings**: turn each blog card into a real article
   page (own URL, title, headings), add a visible FAQ section (unlocks
   FAQ schema), publish field-result stories with crop/location details,
   and add product detail pages for the Aman range over time.
6. **Backlinks**: partner/distributor pages (e.g. Indigo Aqua), agri
   directories, farmer-community and exhibition listings linking to
   gaianexus.tech with descriptive anchor text.
7. **Monitor**: Search Console coverage + queries monthly; keep titles
   unique per new page; never publish prices/ratings in schema unless
   they are visible on the page.

SEO makes the site findable and shareable; rankings build over weeks as
content and backlinks grow — no instant-position guarantees.
