# HUMAN GATE 0 — Owner Inputs & Approvals Required Before Deploy

**Status:** Phase 0 discovery & technical audit complete on branch `seo-phase-0`. **Zero live pages modified or deployed.**  
Per Hard Rules A4.1–A4.3, Gate 0 (Part D), and Content Gate (Part J), please reply with confirmations on the items below so Phase 0 technical fixes and Phase 1 Khunti CTR upgrades can ship with **100% real, owner-verified facts**.

---

## 1. Technical & Tracking Decisions (Unblocks Phase 0 Deploy)

1. **Canonical Host Confirmation:**  
   - **Recommendation:** Lock `https://www.districtcar.in` as the single canonical host (301 `http://` and apex `districtcar.in` -> `https://www.districtcar.in` in 1 hop), because the GSC export shows the majority of impressions already sit on `www`.  
   - **Your choice:** `[ ] Approve https://www.districtcar.in` / `[ ] Prefer apex https://districtcar.in`

2. **Duplicate Hub Canonical Preferences (Pick 1 URL per section):**
   - **Blog Hub:** Redirect `/blogs.html`, `/blog`, `/blog/index.html` -> `https://www.districtcar.in/blog/` (or keep `/blogs/` separately as a distinctly titled "Offbeat Village & Attraction Guides" sub-hub while keeping all existing `/blogs/...` article URLs unchanged per Rule 0.3).
   - **Services Hub:** Redirect `/services`, `/services/`, `/services/index.html` -> `https://www.districtcar.in/services.html` (or invert to `/services/`).
   - **Tours Hub:** Redirect `/tours/`, `/tours/index.html` (currently has 58 broken links!) -> `https://www.districtcar.in/tours.html`.
   - **News Hub:** Redirect `/news-local`, `/news-local.html`, `/news-local/index.html` -> `https://www.districtcar.in/news-local/`.

3. **GA4 Measurement ID (`G-XXXXXXXXXX`):**
   - Audit confirmed **0 of 211 HTML files** currently have Google Analytics 4 installed.
   - Please share your **GA4 Measurement ID** so we can install it everywhere and wire `call_click`, `whatsapp_click`, `booking_form_start`, `booking_form_submit`, and `app_store_click`.

4. **Monetag Ads on Commercial Booking Pages (`/services/` & `/`):**
   - Currently **208 / 211 pages** include Monetag ad/push tags (`quge5.com` / `5gvci.com`), even on commercial cab-booking pages (`khunti-car-booking.html`, `sadar-hospital-khunti...`, homepage).
   - **Recommendation:** Remove Monetag from `/` homepage and all `/services/*.html` + `/tours/*.html` booking pages immediately to protect mobile conversion & Core Web Vitals (`LCP <= 2.5s`, `INP <= 200ms`). Keep only on informational blogs/news if desired, or remove site-wide. Approve?

5. **Google Business Profile (GBP) & Brand Spelling:**
   - Pick **one** canonical spelling everywhere: `"District Car"` or `"DistrictCar"`? (Current code mostly displays `District Car`, while Master Prompt uses `DistrictCar`.)
   - Confirm exact business address at **Nichey Chowk, Khunti, Jharkhand - 835210**: is it a walk-in storefront office (customers visit physically) or a Service-Area Business (dispatch/drivers come to customer)? (Crucial for GBP verification & `LocalBusiness`/`TaxiService` schema.)
   - Share links to all active official profiles (`Google Business Profile`, `Instagram`, `Facebook`, `YouTube`, `LinkedIn`, `Play Store Customer`, `Play Store Driver`) for `Organization` `sameAs` schema.

---

## 2. Official Khunti Fare & Service Facts (Required by Hard Rule A4.1 & A4.2)

Currently, live pages across `/services/`, `/tours/`, and `/blogs/` show **conflicting prices** and **unverified claims**. Please confirm/correct these exact numbers before we put any fare in `<title>`, `<meta>`, `Offer` schema, or money-page answer boxes:

1. **Per-KM Standard Rates in Khunti** *(site currently mixes ₹10 vs ₹12 for Mini, ₹13 vs ₹14 for Sedan, ₹15 vs ₹18 for SUV)*:
   - Bike Taxi: currently `₹7/km` (daily rental `₹349–₹549`) — **Confirm real rate & whether active right now?**
   - Gramin Auto / E-Rickshaw: currently `₹10/km` (base? min fare?) — **Confirm real rate?**
   - Hatchback / Mini AC (Alto/WagonR): currently `₹10–₹12/km` — **Confirm exact base fare + per-km + minimum fare?**
   - Sedan AC (Dzire/Etios): currently `₹13–₹14/km` — **Confirm exact base fare + per-km?**
   - SUV AC (Ertiga/Bolero/Scorpio): currently `₹15–₹18/km` — **Confirm exact base fare + per-km?**
2. **Self-Drive vs Chauffeur (`services/khunti-car-rental-self-drive-driver.html`):**
   - Do you ACTUALLY offer **self-drive** cars in Khunti, or ONLY **car with driver**? If only chauffeur-driven, we must remove "Self-Drive" claims immediately (Rule A4.1).
3. **Top Khunti Route Packages** *(please supply One-Way, Round-Trip, Waiting Hours Included, Night Charge, Toll/Parking rules)*:
   - **Khunti ↔ Ranchi (Birsa Chowk / Railway Station / Lalpur / RIMS):** site lists `₹699` / `₹799` / `₹899` — `[OWNER INPUT NEEDED]`
   - **Khunti ↔ Ranchi Airport (IXR):** site lists `₹849` vs `₹899` (Hatchback), `₹1,199` (Sedan) — `[OWNER INPUT NEEDED]`
   - **Ranchi ↔ Panchghagh Falls & Khunti ↔ Panchghagh Falls:** site lists `₹1,399`–`₹2,699` — `[OWNER INPUT NEEDED]`
   - **Khunti Local Full-Day Sightseeing (Panchghagh + Amreshwar + Ulihatu + Kalamati):** site lists `₹1,999–₹3,499` — `[OWNER INPUT NEEDED]`
   - **Wedding / Barat Car Packages (Scorpio / Bolero / Ertiga / Sedan):** site lists `₹3,199–₹8,999/day` — `[OWNER INPUT NEEDED]`
   - **35% Round-Trip Return Discount & 30-min Free Waiting / ₹60/hr Wait Fee:** Confirm exact current customer policy.
4. **Honest Medical Transfer Wording (`sadar-hospital-khunti-emergency-patient-cab.html`):**
   - Confirm disclaimer wording: standard cab/SUV for non-critical hospital visits & RIMS/Medanta referrals (not equipped ICU/oxygen ambulance unless true).

---

## 3. Khunti Local Facts & On-Ground Driver Verification (Rule A4.1 & J1.7)

Ask 2–3 trusted Khunti drivers / check official signs for:
1. **Panchghagh Falls:** Confirm **exact driving km from Ranchi (Birsa Chowk)** AND **from Khunti Sadar** (`50` vs `52` vs `55 km` contradicts on site), current **entry ticket price** (`₹10–₹20` vs free?), **parking fee**, and open/close hours.
2. **Panchghagh & Perwaghagh Safety Rules:** Any active monsoon/winter swimming bans, SDRF cable boundaries, or road repair updates on **Torpa–Fatuha** or **NH-20**.
3. **Amreshwar Dham (Angrabari):** Opening/closing darshan timings, Monday/Shravan crowd diversion rules, parking fee.
4. **Kalamati Deer Park (Birsa Mrig Vihar):** Entry ticket price, weekly off day (Monday?), opening hours.
5. **Ulihatu & Dombari Buru (Sail Rakab):** Exact road condition via Arki / Saiko and distance from Khunti town.
6. **Latratu Dam (Karra) & Remix Falls:** Current road access status, boating/parking availability, and any active safety restrictions before writing dedicated guides in Phase 3.
7. **2–3 Real First-Hand Driver Tips** (stopping points, good family veg/non-veg dhabas near Khunti/Torpa, fog timings on Bandgaon/Rania ghats) + **Real Vehicle & Waterfall Photos** (to replace the **36 Unsplash stock-photo pages** and oversized 977 KB JPEGs).

---

## 4. Cleanup Decisions (Phase 0 / Phase 4 Approval)

1. **Fake `AggregateRating` Removal (73 pages):** Approve removing hardcoded `4.8 (1250)` / `4.9 (142)` / `4.9 (1280)` review schema site-wide unless replaced with genuine, verifiable, visible first-party customer reviews?
2. **News Triage Bucket B (`21` crime/arrest/protest/casualty URLs in `news-triage.csv`):** Approve adding `noindex,follow` + removing from `sitemap.xml` immediately, followed by `410` after 30 days?
3. **Cannibalisation Merge Consent:**
   - **Panchghagh (5 pages -> 2):** Keep `blog/panchghagh-falls-khunti-travel-guide.html` (informational owner) + `tours/panchghagh-falls.html` (transactional cab owner), and 301-consolidate overlapping `blogs/ranchi-to-panchghagh...`, `tours/panchghagh-falls-picnic...`? Or merge `services/panchghagh-perwaghagh...` cleanly? Confirm before any 301s!
   - **Patratu (3 pages -> 2):** Merge or strictly split `patratu-valley-day-tour-guide.html` (itinerary) vs `patratu-valley-ranchi-scenic-ghat-road-boating-guide.html` (boating prices/timings) vs `tours/patratu-valley.html` (cab package).
   - **Airport Overlap:** Keep 1 master bidirectional `khunti-to-ranchi-airport-taxi-booking.html` and 301 `ranchi-airport-to-khunti-taxi-pickup-drop.html` into it (since both target IXR ↔ Khunti transfers)?
