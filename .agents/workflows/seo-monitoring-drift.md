# Reusable Workflow: Ongoing SEO Drift & Competitor Monitoring

Use this workflow to track technical regressions and SERP movements over time.

## 1. Baseline & Drift Detection (`claude-seo`)
1. Capture initial baseline:
   `python .agents/skills/seo/scripts/runtime.py run drift_baseline.py <URL> --json`
2. After deployments or monthly checks, compare against baseline:
   `python .agents/skills/seo/scripts/runtime.py run drift_compare.py <URL> --json`
3. Review historical changes:
   `python .agents/skills/seo/scripts/runtime.py run drift_history.py <URL> --json`

## 2. SERP Position & Competitor Snapshot (Apify MCP)
1. Re-run `apify--web-search` across your tracked keyword set (e.g., 5-15 priority queries).
2. Compare current top-10 domains and our site's presence against the previous snapshot.
3. Log any new competitor pages, AI Overview / featured snippet shifts, or title/meta changes.
