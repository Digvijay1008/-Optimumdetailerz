# Apify Live SERP & Competitor Research — Mumbai & Maharashtra

**Date**: 2026-11-29
**Tooling**: Apify MCP (`apify--web-search`, `apify--web-fetch`)
**Localization**: `countryCode: "IN"`, `languageCode: "en"`, `location: "Mumbai, Maharashtra, India"` / `"Maharashtra, India"`
**Data Provenance**: Every ranking URL, title, snippet, and page structure below was directly observed via live Apify MCP responses. Monthly search volumes were **not** queried from a volume API and are intentionally omitted (no fabricated estimates).

---

## 1. Live Google.co.in SERP Landscape (Measured via Apify)

### A. `paint protection film mumbai`
| Pos | Domain | Page Type | Key Title / Snippet Signal |
|---|---|---|---|
| 1 | `garwarehitechfilms.com/ppf-in-mumbai` | Brand / Locator Landing Page | Exact-match H1, Mumbai climate section, PPF vs Ceramic table, Myth vs Facts, cost breakdown, FAQs |
| 2 | `3mindia.in` | Brand Product Page | India price range snippet (`INR 20,000 to INR 250,000`) |
| 3 | `instagram.com/thedetailingmafia.mumbai` | Social Profile | Checkmark service list + Chembur/Mumbai pin + phone |
| 4 | `dir.indiamart.com` | B2B Directory | Roll pricing (`₹ 19,000/Roll`) |
| 5 | `detailingdudes.in` | Studio Tag Page | Mentions `210 Microns`, Marol Maroshi Rd, phone |
| 6 | `siddharthenterprise.com` | Wholesaler | Generic definition snippet |
| 7 | `justdial.com` | Directory | `173+ Listings` |
| 8 | `3mcarborivali.com` | Local Franchise Page | Area-targeted Borivali page |

### B. `ceramic coating mumbai`
| Pos | Domain | Page Type | Key Title / Snippet Signal |
|---|---|---|---|
| 1 | `elitecarstudio.in` | Studio Category Archive | Andheri archive page |
| 2 | `justdial.com` | Directory | Auto Ceramic listing |
| 3 | `carvaidya.com` | Aggregator | `"Ceramic Coating & PPF for Cars in Mumbai – Price"` (CTR price hook) |
| 4 | `thedetailinghouse.co.in` | Studio Update Post | Thin `/latest-update/` post (Dahisar East) |
| 5-6 | `justdial.com` | Directories | Seating area / Versova |
| 7 | `carvaidya.com` | Aggregator | Powai Mumbai |
| 8 | `instagram.com` | Social Post | 3M Kharghar Navi Mumbai |
| 9 | `thedetailinghouse.co.in` | Studio Update Post | Thin `/latest-update/` post |

### C. `car detailing mumbai`
- **Dominated by Justdial** (Pos 1, 4, 6, 8) and **CarVaidya** (Pos 7).
- **Direct studio at Pos 2**: `carsxo.in` (`Car Detailing & PPF in Goregaon West, Mumbai | CarsXO`) — Apify fetch showed **zero SSR markdown** (client-rendered SPA), meaning Next.js SSR/static rendering gives Optimum Detailerz a major crawlability & AEO advantage.

### D. `ppf coating price mumbai` & `ceramic coating cost mumbai`
- Ranking studios/brands capture clicks using **explicit price/scope breakdowns** in snippets (`Garware`, `CarzSpa`, `The Detailing Mafia`, `GaadiMech`, `Motor Headz`).
- Aggregators (`Justdial`, `IndiaMART`) show noisy/inconsistent pricing (`₹15,000` roll vs `₹2.30L` full car), creating a strong **trust & transparency gap** for an honest studio explaining *why* cost varies (film grade, micron thickness, prep/correction hours, partial vs full-body).

### E. `ppf vs ceramic coating` (Mumbai-localized)
- **Pos 1 (`motofit2.in`)** is broken (`Application error: a client-side exception has occurred`).
- **Pos 2-8** are non-Mumbai blogs (Bangalore, Noida, Chennai, generic blogs).
- **Opportunity**: Zero Mumbai-authority studio currently owns this high-intent comparison SERP.

### F. `car detailing studio chembur mumbai`
- **Zero dedicated local studio websites** rank in top 7 — only Justdial (Pos 1, 4, 7), GoMechanic (2020 page, Pos 2), Turtle Wax Instagram (Pos 3), Kaam.com (Pos 5), and Detailers.in Mulund listing (Pos 6).

### G. `paint protection film maharashtra`
- Split across IndiaMART (`dir.indiamart.com/mumbai`, `/pune`), Garware (`/nagpur`), Justdial (`/Aurangabad`), Autozville (`/llumar-ppf-pune`), and Ceramic Pro South Mumbai.

---

## 2. Competitor CTR, Structure & AEO Playbook (What Actually Ranks)

1. **Title & Meta CTR Patterns**:
   - Combine **Primary Service + City + Differentiator/Trust Hook** (without spam):
     - e.g. `Paint Protection Film (PPF) in Mumbai | Precision TPU & Edge-Tuck — Optimum Detailerz`
     - e.g. `Ceramic Coating in Mumbai | Paint Prep & SiO₂ Protection — Optimum Detailerz`
   - Avoid vague brand-only titles on commercial pages; match buyer intent (protection, cost factors, PPF vs Ceramic).
2. **AEO / AI Overview-Friendly Page Architecture** (observed in `garwarehitechfilms.com` & `carvaidya.com`):
   - **Direct definition block** near the top ("What is X?" in 2-3 clear sentences).
   - **Comparison Matrix** (`PPF vs Ceramic Coating vs Wax` HTML `<table>` — AI engines extract tables directly).
   - **Local Environmental Context** (Mumbai coastal salt-air humidity, monsoon water-logging, tight urban traffic, tree sap/bird droppings).
   - **Transparent Cost Factors** (vehicle size, partial vs full body, prep/correction stage, film spec — without inventing fake prices).
   - **Buyer FAQs** answering exact "People Also Ask" style questions clearly and truthfully.
3. **Trust & Proof Signals** (observed in `ceramicpro.co.in` & `detailingdudes.in`):
   - Specific technical specs (`195–215 Microns`, `BASF RODIM TPU`, `CRI 95+ inspection`, `5000K lighting`) rather than generic `"best quality"` claims.
   - Real studio deliveries with make/model and verified service tags.
   - Verified Google review count/rating & Chembur studio NAP (once confirmed by owner).

---

## 3. High-Intent Keyword Gaps & Next Actionable Clusters

*(For the upcoming `/blog` cluster phase — do not build until approved)*
1. **`PPF vs Ceramic Coating in Mumbai` (Comparison Intent — High Gap)**: Page 1 currently has a broken #1 result and zero Mumbai studios.
2. **`PPF Cost in Mumbai: Why Quotes Vary from ₹40k to ₹2L+` (Commercial Investigation)**: Captures buyers confused by IndiaMART/Justdial roll prices vs studio full-body TPU installs.
3. **`Monsoon & Coastal Car Paint Protection in Mumbai & Maharashtra` (Local + State Intent)**: Targets Mumbai–Pune Expressway stone chips, coastal humidity, and monsoon water-spotting.
4. **`Matte Paint & Matte PPF Care Guide` (Niche High-Value SUV/Luxury Intent)**: Directly backed by real studio work (MG Majestor, MINI Cooper D matte finishes).
5. **`Is Paint Correction Needed Before Ceramic Coating?` (Pre-Purchase Educational)**: Bridges directly to `/services/ceramic-coating` and `/transparency`.
