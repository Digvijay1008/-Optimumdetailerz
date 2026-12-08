# Reusable Workflow: Full SEO Audit (Technical + On-Page + Schema + CWV + GEO/AEO + Local)

Use this workflow on any website project (Next.js, Astro, React, WordPress, or live URL).

## Prerequisites
- `claude-seo` skills in `.agents/skills/seo*`
- `claude-seo` Python runtime: verify with `python .agents/skills/seo/scripts/runtime.py doctor --json`
- Active `apify` MCP server (or `APIFY_API_TOKEN` in `.env` for script-based runs)

## Phase 1: Technical & Indexing Audit
1. **Sitemap & Robots**:
   - Run `python .agents/skills/seo/scripts/runtime.py run sitemap_discovery.py <URL> --json`
   - Inspect `robots.txt` for crawl blocks and AI crawler rules (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).
2. **HTML & Rendering**:
   - Run `python .agents/skills/seo/scripts/runtime.py run render_page.py <URL> --mode auto --json`
   - Run `python .agents/skills/seo/scripts/runtime.py run parse_html.py <URL> --json`
   - Check canonicals, meta title/description lengths, H1/H2 hierarchy, `noindex`, and SSR vs CSR output.
3. **Page Checks & Preloads**:
   - Run `python .agents/skills/seo/scripts/runtime.py run page_checks.py <URL> --json`
   - Check LCP candidate preloads, CLS risks (`width`/`height` or `aspect-ratio` on images), and INP risks.

## Phase 2: Schema, On-Page & GEO/AEO
1. Load `.agents/skills/seo-schema/SKILL.md` to validate existing JSON-LD (`WebSite`, `Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`) against verified business data only.
2. Load `.agents/skills/seo-geo/SKILL.md` and `.agents/skills/seo-agentic/SKILL.md` to evaluate AI search citability (answer-first blocks, entity clarity, `llms.txt` / structured facts).
3. Load `.agents/skills/seo-content/SKILL.md` to audit E-E-A-T signals (real proof, photography, transparent limitations, no fluff).

## Phase 3: Live SERP & Competitor Reality Check (Apify MCP)
1. Call `apify` MCP `apify--web-search` (`method: "GET"`, `path: "/"`, `query: { query: "<target keyword>", maxResults: 10 }`) for primary keywords.
2. Fetch top ranking competitor pages with `apify--web-fetch` (`method: "GET"`, `path: "/"`, `query: { url: "<competitor_url>" }`) to inspect their H1/H2 structure, schema, and content gaps.
3. For local businesses, use `compass/crawler-google-places` via `call-actor` (checking schema with `fetch-actor-details` first) to benchmark Google Maps competitors and review themes.

## Phase 4: Prioritized Action Plan
Output findings bucketed by **Critical -> High -> Medium -> Low**, with:
- Exact file or URL affected
- Evidence source (`Measured` vs `Observed`)
- Concrete implementation fix and verification command
