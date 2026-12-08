---
description: Strict evidence and secret-hygiene rules for all SEO audits, keyword research, and Apify scraping.
---

# SEO Data Integrity & Security Rules

1. **Zero Fabrication**:
   - NEVER invent keyword search volumes, CPCs, keyword difficulty scores, rankings, domain authority, or backlink counts.
   - When search volume is not available from a verified API (Google Ads Keyword Planner / DataForSEO), state `"Volume: Unverified (not measured)"` and use SERP competition signals + intent instead.
   - Clearly tag every metric with its source:
     - `Measured (Apify SERP)`
     - `Measured (PageSpeed / CrUX)`
     - `Measured (Site Crawl / HTML)`
     - `Estimated (Qualitative)`

2. **Secret & `.env` Hygiene**:
   - NEVER hardcode `APIFY_API_TOKEN`, Google API keys, or any credentials in skills, scripts, markdown, or commits.
   - NEVER print, log, or echo `.env` contents or token values in terminal output or chat responses.
   - Always verify `.env` is listed in `.gitignore`.
