# Reusable Workflow: Apify Competitor, Keyword & Topical Cluster Research

Use this workflow to discover ranking competitors, keyword gaps, and topical clusters for any website.

## Step 1: Seed Keyword SERP Capture (Apify MCP)
For each core service/product seed keyword:
1. Run `apify--web-search` (`method: "GET"`, `path: "/"`, `query: { query: "<seed keyword>", maxResults: 10 }`).
2. Record:
   - Ranking domains & URLs (distinguish directories like Justdial/Sulekha vs direct studio/brand competitors)
   - Title tags, snippets, and emphasized keywords
   - SERP intent (Commercial, Local Service, Informational, Comparison)

## Step 2: Competitor Page Extraction (Apify MCP)
1. Pick the top 3-5 direct brand competitors ranking on page 1.
2. Use `apify--web-fetch` on their ranking URLs to extract:
   - Heading structure (`H1`, `H2`, `H3`)
   - Service/topic coverage and FAQs
   - Internal linking patterns and trust signals
3. Optionally use `apify/website-content-crawler` (via `fetch-actor-details` -> `call-actor` -> `get-dataset-items`) for deeper multi-page competitor crawls.

## Step 3: Keyword Gap & Topical Clustering (`seo-cluster` & `seo-content-brief`)
1. Load `.agents/skills/seo-cluster/SKILL.md`.
2. Group discovered queries by **SERP overlap** and **search intent** into:
   - **Pillar / Commercial Pages** (high buyer intent)
   - **Supporting Educational / Comparison Clusters** (informational / pre-purchase intent)
3. Flag **Low-Competition Opportunities**: queries where page 1 is dominated by thin directory listings, forums, or generic templates rather than dedicated, high-E-E-A-T pages.
4. Note: Do **not** invent monthly search volumes unless pulled from Google Ads Keyword Planner (`keyword_planner.py`) or DataForSEO. Label SERP-observed opportunities clearly as `Measured (Apify SERP)`.
