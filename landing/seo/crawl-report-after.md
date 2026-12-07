# DistrictCar.in — Post-Implementation Verification Crawl Report (`After`)

**Verification Date:** 7 Dec 2026  
**Branch:** `seo-phase-0` → merged to `main` (pushed to `origin` & `landing-remote`)  
**Verification Method:** Full post-edit static crawl across all **215 HTML files**, `vercel.json`, `robots.txt`, and `sitemap.xml` via `final_verify.js`.

---

## Before vs. After Scorecard

| Check (Rule 0.11 Verification Gate) | Before (`crawl-report-before.md`) | After (`final_verify.js`) | Status |
|---|---|---|---|
| `vercel.json` valid & canonical 1-hop 301s | Missing non-www→www & hub collapses | Added `districtcar.in` → `www.districtcar.in` + 20 hub/policy 301 rules (`vercelJsonValid: true`) | ✅ PASS |
| Broken internal links (`404`) on indexable pages | `113` broken links | `0` broken links | ✅ PASS |
| Internal links to redirected URLs | `153+` redirect-hop links | `0` internal redirect-hop links | ✅ PASS |
| Sitemap URLs (`sitemap.xml`) parity with indexable pages | `194` (missed `19` `/blogs/` guides; included `delete-account.html` & Bucket B news) | `184` indexable URLs = `184` sitemap URLs (`sitemapEqualsIndexable: true`, `missingSitemapUrlsOnDisk: 0`) | ✅ PASS |
| Invalid JSON-LD syntax blocks | `25` failing scripts (`19` `<\/script>` + `6` unescaped quotes) | `0` invalid JSON-LD blocks | ✅ PASS |
| Unverified `AggregateRating` / `Review` schema (Rule A4.3) | `73` HTML pages | `0` remaining | ✅ PASS |
| Indexable `<title>` tags > 60 characters (D3) | `203 / 211` | `0 / 184` | ✅ PASS |
| Duplicate indexable titles / meta descriptions (D2) | `7` duplicate pairs | `0` duplicates | ✅ PASS |
| Commercial pages carrying Monetag ad/push tags | `64` commercial/service/tour/home pages | `0` remaining | ✅ PASS |
| GA4 + booking conversion event hooks (`/assets/dc-track.js`) | `0` pages tracked `call_click` / `whatsapp_click` / `booking_form_submit` | `215 / 215` pages load `/assets/dc-track.js` *(Note: set `window.DC_GA4_ID` once GA4 property ID is provided)* | ✅ READY |
| Off-brand Bucket B crime/politics news (`noindex,follow`) | Indexed in sitemap & public cards | `21` Bucket B URLs set to `noindex, follow`, removed from `sitemap.xml` & `news-local/index.html` | ✅ PASS |
| Geo-tag bug on `lodhma-karra-rural-connectivity-guide.html` | Pointed to Latehar (`23.5500;84.2833`) | Corrected to Lodhma & Karra (`23.2200;85.2200`) | ✅ PASS |
| High-intent Khunti & Hindi gap pages (`NEW`) | Missing `Latratu Dam`, `Distance Matrix`, native `/hi/` | Added 4 clean pages (`>= 2–7` internal inlinks each; `hreflang="hi-IN"` ↔ `en-IN`) | ✅ PASS |

---

## Remaining Owner Actions (Live Activation & Phase 2/3 Content Gate)

1. Plug your GA4 Measurement ID (`G-XXXXXXXXXX`) into `landing/assets/dc-track.js` line 7 so `call_click`, `whatsapp_click`, `booking_form_start`, `booking_form_submit`, and `app_store_click` stream into your GA4 dashboard.
2. Verify **Google Business Profile** (Khunti) and confirm your canonical fare table & local facts in `landing/seo/facts-ledger.csv` / `landing/seo/owner-questions.md` (so remaining `[VERIFY]` items & Panchghagh single distance figure can be locked without ambiguity).
3. Submit `https://www.districtcar.in/sitemap.xml` in Google Search Console after Vercel deploys.
4. Track CTR changes in GSC after 14 days against `landing/seo/ctr-log.csv`.
