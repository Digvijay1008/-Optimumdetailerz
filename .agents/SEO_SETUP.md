# SEO & Apify Intelligence Setup (Antigravity)

This project is configured with **AgriciDaniel/claude-seo (v2.6.3)** adapted for **Antigravity**, paired with **Apify MCP** for live SERP, competitor, and local SEO intelligence.

## What Is Installed

### 1. Project-Level SEO Skills (`.agents/skills/seo*`)
All **29 skills** from `AgriciDaniel/claude-seo` are installed and adapted for Windows/Antigravity (`python .agents/skills/seo/scripts/runtime.py`):
- **Hub**: `seo`
- **Audits & Technical**: `seo-audit`, `seo-technical`, `seo-page`, `seo-sitemap`, `seo-schema`, `seo-images`, `seo-hreflang`, `seo-drift`
- **Content & Strategy**: `seo-content`, `seo-content-brief`, `seo-cluster`, `seo-competitor-pages`, `seo-plan`, `seo-programmatic`, `seo-sxo`, `seo-flow`
- **AI Search & Local**: `seo-geo`, `seo-agentic`, `seo-local`, `seo-maps`, `seo-backlinks`
- **Platform / Extensions**: `seo-ecommerce`, `seo-shopify`, `seo-google`, `seo-bing`, `seo-dataforseo`, `seo-posthog`, `seo-image-gen`

### 2. Specialist Agent Prompts (`.agents/agents/seo-*.md`)
All **20 specialist agent definitions** are installed in `.agents/agents/` (`seo-technical.md`, `seo-content.md`, `seo-schema.md`, `seo-geo.md`, `seo-local.md`, `seo-maps.md`, `seo-cluster.md`, `seo-backlinks.md`, `seo-sxo.md`, `seo-drift.md`, `seo-performance.md`, `seo-visual.md`, etc.) for parallel subagent or workflow orchestration.

### 3. Rules & Reusable Workflows
- **Data Integrity & Secret Hygiene Rule**: `.agents/rules/seo-data-integrity.md`
  - Prohibits fabricating keyword volumes, rankings, or backlink metrics.
  - Prohibits hardcoding or printing `.env` tokens.
- **Reusable Workflows** (usable across any website project):
  - `.agents/workflows/seo-full-audit.md` — Full Technical, On-Page, Schema, CWV, GEO/AEO, and Local audit
  - `.agents/workflows/seo-apify-competitor-keywords.md` — Apify SERP capture, competitor extraction, keyword gaps, and topical clustering
  - `.agents/workflows/seo-monitoring-drift.md` — Ongoing drift baseline/compare and SERP tracking

### 4. Apify MCP & `.env` Security
- **Active Antigravity MCP**: The `apify` MCP server is active and verified (`search-actors`, `fetch-actor-details`, `call-actor`, `get-dataset-items`, `apify--web-search`, `apify--web-fetch`).
- **`.env` + `.gitignore` Protection**:
  - `.gitignore` excludes `.env`, `.env.local`, `.env.*.local`, and `.venv/`.
  - `.env.example` documents `APIFY_API_TOKEN` and `NEXT_PUBLIC_SITE_URL`.
  - `.agents/mcp_config.apify.example.json` provides a reusable stdio MCP template (`APIFY_TOKEN: "${APIFY_API_TOKEN}"`) for standalone or cross-project setups.
  - `.agents/skills/seo/scripts/apify_env_bridge.py` loads `APIFY_API_TOKEN` from `.env` for local scripts without ever printing the token (`--check` verifies connectivity safely).

## Quick Verification Commands
```powershell
# Check .env Apify token readiness (safe, never prints token)
python .agents/skills/seo/scripts/apify_env_bridge.py --check

# Optional later (when site is live & you need headless Chromium rendering / PDF reports):
python .agents/skills/seo/scripts/runtime.py setup
python .agents/skills/seo/scripts/runtime.py doctor --json
```
