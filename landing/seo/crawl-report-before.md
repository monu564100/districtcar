# DistrictCar.in — Phase 0 Pre-Deployment Crawl & Technical SEO Audit (`Before` Baseline)

**Audit Date:** 7 Dec 2026  
**GSC Baseline Export:** 7 Dec 2026 (`24,285` impressions | `186` clicks | `0.77%` overall CTR | `0.43%–0.46%` recent weekly CTR | `89%` mobile impressions | `18%` translated results)  
**Branch:** `seo-phase-0` (no production HTML or `vercel.json` files modified yet; paused at **HUMAN GATE 0**)  
**External Keyword Tool Disclosure:** `semrush_mcp` reported `0 API units left`; therefore no third-party search volume/KD estimates are fabricated. All quantitative demand figures below come strictly from the codebase audit and the GSC snapshot in `MASTER_PROMPT.md`.

---

## Executive Summary: Why Impressions Rose 4× While Clicks & Cab Bookings Stalled

1. **Duplicate Hosts, Duplicate Hubs & 113 Broken Internal Links Split Authority (D1, D2)**
   - `landing/vercel.json` contains only **1 redirect** (`/customer` -> Play Store) and **1 rewrite** (`/services` -> `/services.html`), with **no 1-hop 301** forcing `http://` -> `https://` or `districtcar.in` -> `www.districtcar.in`. In GSC, 30 pages appear on both hosts simultaneously.
   - **7 identical hub pairs** share duplicate `<title>` and `<meta name="description">` tags: `blog/index.html` & `blogs.html`, `blogs/index.html`, `services/index.html` & `services.html`, `tours/index.html` & `tours.html`, `news-local/index.html` & `news-local.html`, `privacy-policy/index.html` & `privacy-policy.html`, `delete-account/index.html` & `delete-account.html`, `customer/index.html` & `customer.html`.
   - Copy-pasting hub templates between root and subfolders caused **113 real broken internal links (`404`)**:
     - `news-local.html`: **53 broken links** (e.g. `href="khunti-..."` resolving to `/khunti-....html` instead of `/news-local/...`)
     - `tours/index.html`: **58 broken links** (e.g. `/tours/tours/perwaghagh-falls-khunti.html`, `/tours/blogs.html`, `/tours/blog/...`, `/tours/tours.md`)
     - `blog/index.html`: **1 broken link** (`/blog/blogs.html`)
     - `news-local/index.html`: **1 broken link** (`/districts.html` — file does not exist; only `districts-geo.md` exists)
   - **19 `/blogs/*.html` destination guides** are **missing from `sitemap.xml`**, while `delete-account.html` (which should be `noindex,follow`) IS inside `sitemap.xml` and leaked 70 irrelevant impressions.

2. **Title & Meta Truncation + Missing Answer-First Blocks Crush CTR (D3, D4)**
   - **203 of 211 HTML pages (`96.2%`)** have `<title>` tags longer than 60 characters (many **90–111 chars**!), causing Google to truncate the differentiator or rewrite the snippet.
   - **151 of 211 HTML pages (`71.6%`)** have `<meta name="description">` lengths outside the 110–160 char window (some as short as **37–60 chars**, e.g. `blog/hundru-falls-ranchi-waterfall-guide.html` = `38 chars`, helping explain its **0.08% CTR** on 1,240 impressions).
   - High-impression village guides such as **Lupungutu** (260 GSC impr at pos 5.1–6.4, **0 clicks**), **Palkot**, **Amadubi**, **Bero**, **Itkhori**, and **Paseripat** have **syntax-invalid JSON-LD** (`JSON.parse` fails!) on top of weak metadata.
   - **0 of 211 pages** show a `"Last verified: DD Mon YYYY"` line (Hard Rule A4.1).

3. **Unverified `AggregateRating` Risk, Factual Contradictions & Geo-Tag Bugs (Rule A4.1–A4.3)**
   - **73 of 211 HTML pages** embed hardcoded `AggregateRating` schema (`4.8` / `1250` on homepage; identical `4.9` / `142` across `/services/` & Khunti `/blogs/`; `4.9` / `1280` on `jharkhand-driver-app.html`) without real visible first-party reviews.
   - **Panchghagh Falls contradiction across 5 competing pages**: `52 km` in `blog/panchghagh-falls-khunti-travel-guide.html`, `50 km` in `blogs/ranchi-to-panchghagh-falls-distance-route-taxi-fare.html`, and `55 km` + `isAccessibleForFree: true` (contradicting ₹10–₹20 entry ticket in the blog) in `tours/panchghagh-falls.html`.
   - **Confirmed Geo Meta Bug**: `blog/lodhma-karra-rural-connectivity-guide.html` (which earned **1,051 GSC impressions**) still contains `<meta name="geo.placename" content="Lodh Falls, Latehar, Jharkhand">` and Latehar coordinates (`23.5500;84.2833`) instead of Lodhma/Karra (`Khunti–Ranchi`).

4. **Booking Blindspot, Monetag Overhead & Mobile Heavyweights (D12 & Rule 0.8)**
   - **0 of 211 HTML pages** contain any Google Analytics 4 (`G-XXXXXXXXXX`) tag or `call_click` / `whatsapp_click` / `booking_form_submit` event tracking.
   - **208 of 211 HTML pages** load third-party Monetag scripts (`quge5.com` / `5gvci.com`) — including commercial `/services/` cab booking pages and the homepage — harming mobile INP/UX right when a user is trying to call or tap WhatsApp.
   - **15 image files** in `landing/assets/` are **246 KB to 978 KB** JPEGs (`tour_banner_jharkhand.jpg` = 977 KB, `monsoon_banner.jpg` = 978 KB, `app_logo.jpg` = 538 KB), and **36 pages** hotlink Unsplash stock images. On mobile 4G networks (89% of DistrictCar impressions), unoptimized 500–978 KB assets severely slow LCP.

5. **Off-Brand Crime & Politics in `/news-local/` (D8 & Part H)**
   - Out of **76 news articles** (`+ index.html`), **21** belong to **Bucket B (`noindex,follow` -> `410`)** because they cover murders, PLFI arrests, sand-mafia clashes, fake-medicine raids, political bandhs, or tragic fatalities, while **18** are non-travel farming/civic pieces (**Bucket C**), and **37** are genuine travel/road/waterfall/temple updates (**Bucket A**).

---

## Quantified Crawl Scorecard (`landing/` Codebase vs Master Prompt Rules)

| Audit Dimension | Count / Finding | Status vs Rule | Full Evidence File |
|---|---|---|---|
| Total HTML files on disk | `211` (+ `2` Vercel routes) | Invented variants split equity | [url-inventory.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/url-inventory.csv) |
| Canonical host redirect in `vercel.json` | Missing `non-www -> www` & `http -> https` | 🔴 Critical (D1) | [redirect-map.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/redirect-map.csv) |
| Duplicate hub files with identical `<title>` | `7` pairs (`blog`, `services`, `tours`, `news-local`, policies) | 🔴 Critical (D2) | [url-inventory.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/url-inventory.csv) |
| Broken internal links (`404`) | `113` total (`tours/index.html`: 58, `news-local.html`: 53, others: 2) | 🔴 Critical (0.11) | [url-inventory.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/url-inventory.csv) |
| Orphan HTML files (`0` inlinks) | `4` (`tours/index.html`, `blog/index.html`, `customer.html`, `pamphlet-customer-white.html`) | 🟠 Medium (0.5) | [url-inventory.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/url-inventory.csv) |
| Files on disk missing from `sitemap.xml` | `24` (`19` `/blogs/` guides + `5` utility pages) | 🔴 High (0.4) | [url-inventory.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/url-inventory.csv) |
| `<title>` > 60 characters | `203 / 211` (`96.2%`) | 🔴 High (D3) | [ctr-log.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/ctr-log.csv) |
| `<meta description>` < 110 or > 160 chars | `151 / 211` (`71.6%`) | 🔴 High (D3) | [ctr-log.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/ctr-log.csv) |
| Invalid JSON-LD syntax errors | `6` `/blogs/` guides (incl. Lupungutu & Palkot) | 🔴 High (0.7) | [url-inventory.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/url-inventory.csv) |
| Unverified `AggregateRating` schema | `73 / 211` pages (`4.9/142` & `4.8/1250`) | 🔴 Rule A4.3 Violation | [facts-ledger.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/facts-ledger.csv) |
| `"Last verified"` visible stamp | `0 / 211` pages | 🔴 Rule A4.1 Gap | [facts-ledger.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/facts-ledger.csv) |
| Google Analytics 4 (`G-XXXX`) & CTA events | `0 / 211` pages (`0` call/WA/form events) | 🔴 High (D12) | [owner-questions.md](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/owner-questions.md) |
| Monetag third-party ad/push scripts | `208 / 211` pages (even commercial `/services/`) | 🟠 Mobile UX / Speed Risk | [owner-questions.md](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/owner-questions.md) |
| Khunti-specific pages on disk | `63` pages (with overlap in Panchghagh, Amreshwar, IXR Airport, Karra/Torpa/Murhu) | 🟠 High Opportunity (D6) | [khunti-high-intent-seo-playbook.md](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/khunti-high-intent-seo-playbook.md) |
| News triage (`76` articles) | `37` Keep (A) · `21` Remove `noindex->410` (B) · `18` Merge/Review (C) | 🟠 Part H1 | [news-triage.csv](file:///c:/Users/monu5/OneDrive/Desktop/Ditrict%20car/landing/seo/news-triage.csv) |

---

## Proposed Phase 0 Fix Sequence (Awaiting HUMAN GATE 0 Approval)

1. Confirm canonical host (`https://www.districtcar.in`) & deploy clean 1-hop `vercel.json` 301 rules (host + protocol + duplicate hubs + policy pages).
2. Fix the **113 broken internal links**, update all internal nav/footer links across templates to point directly to final canonical URLs (zero internal redirect hops), and eliminate orphan pages.
3. Add `noindex,follow` to `delete-account.html`, remove it from `sitemap.xml`, and add the **19 missing `/blogs/` village/attraction guides** to `sitemap.xml` cleanly (with real `<lastmod>` dates only).
4. Fix the **6 invalid JSON-LD** files (`Lupungutu`, `Palkot`, `Amadubi`, `Bero`, `Itkhori`, `Paseripat`) and fix the **Lodhma Latehar geo-tag bug**.
5. Strip unverified `AggregateRating` schema across **73 pages** (Rule A4.3), add `<meta name="robots" content="max-image-preview:large">` where missing (7 pages), add `"Disallow: /seo/"` in `robots.txt` so internal CSVs aren't indexed.
6. Remove Monetag scripts from `/` homepage & all commercial `/services/` cab-booking money pages (pending owner approval).
7. Install GA4 + event tracking (`call_click`, `whatsapp_click`, `booking_form_start`, `booking_form_submit`, `app_store_click`) on all templates and record Week-1 baseline.
8. Only AFTER owner verifies exact fares & facts at Human Gate 0: deploy Phase 1 CTR title/meta rewrites (in controlled 5-page batches every 14 days).
