# Security Audit

- **Last audit:** 2026-12-09 (AI-assisted, Claude, iterative loop)
- **Audited commit:** 45730b88b98c8f66d5ae36ea10d15711ea010277
- **Result:** clean after 2 passes
- **Method:** see AUDIT-PROMPT.md template (checklist + fix-until-clean loop)

## Findings fixed
| # | Severity | Area | Summary | Fix commit |
|---|----------|------|---------|------------|
| 1 | Low | Supply chain / CI | deploy-pages.yml ran `npx --yes wrangler@4` (floating major) in the job that holds CLOUDFLARE_API_TOKEN. Pinned to wrangler@4.172.1. | 45730b88 |

## Accepted risks (do not re-raise)
- Pinned wrangler is not tracked by Dependabot (npx in a workflow step): bump it by hand occasionally.
- gitleaks over all history (1,431 commits, with -r report): 5 generic-api-key hits, all i18n translation key slugs (i18n/*.json, apps/haven/i18n/docs.en.json), not secrets.
- Static site header policy: `_headers` sets nosniff + Referrer-Policy; no site-wide CSP or X-Frame-Options (hundreds of mirrored app pages and same-origin frames make that an owner decision). Pages that need isolation (Lightpost studio/embed, custom HTML embeds) carry their own CSP/sandbox.
- `Access-Control-Allow-Origin: *` on all static files: public content only.
- contingency/state.enc is committed ciphertext by design; its strength rests on the CONTINGENCY_KEY secret. Public Android cert fingerprints and Apple app IDs in .well-known are intended.
- mirror-app-docs.yml runs `npm ci`/builds of the owner's own app repos (Monkr, Blade, etc.) in a job with contents: write and persisted checkout credentials; trusted because the sources are the owner's repos.
- Third-party scripts: none loaded without SRI; all target=_blank carry rel; postMessage handlers (trail desk/stage, Monkr legacy import) check origin and source.

## Owner action required
- None.

## History
| Date | Commit | Passes | Result |
|------|--------|--------|--------|
| 2026-12-09 | 45730b8 | 2 | clean after 2 passes |
