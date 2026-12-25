# Meta Approval Self-Check
Static `index.html` + `api/check.js`, which renders a client site in headless Chromium (puppeteer-core + @sparticuz/chromium-min) and runs 6 SOP checks.
- `vercel.json` asks for 1536 MB / 55s — only honoured on paid Vercel plans.

## Tooling
- Lint: `npm run lint` (or `lint:biome`) runs Biome **lint only** — the formatter is off on purpose so it never rewrites existing style.
- A gitleaks pre-commit hook blocks commits that contain secrets. Never put keys in code; use `.env.local` (gitignored) and Vercel env vars.
- Never commit `.env*`, `*.local.txt`, `*.local.gs`.
