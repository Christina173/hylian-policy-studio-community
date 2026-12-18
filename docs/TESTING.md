# Testing and release checklist

## Automated model test

Run `node dev/test.cjs` (Node.js 22 or 24).

Validated in Node.js 24.24.0: four templates, fictional samples, validation, HTML escaping, section reordering, draft save, review lock, return/approval, new revision, saved historical snapshots and branding, preservation of unsaved print-preview state, Markdown/CSV export, and backup/reset/restore including duplicate-record rejection.

GitHub Actions is configured to rerun this suite after pushes and pull requests. A green result on GitHub must be confirmed after publication.

## Manual browser smoke test (pending)

Use fictional data only. Test recent Chrome and Edge on Windows; repeat with other supported browsers before broad release.

- [ ] Open index.html directly; confirm the overview appears and no console errors occur.
- [ ] Load fictional sample data in a clean workspace; confirm four templates and three sample documents.
- [ ] Create a document, complete prompts, assign an owner, save, submit for review, and record a test approval.
- [ ] Verify editing is locked until returned to draft or revised.
- [ ] Start a revision and confirm the previous approval snapshot remains available.
- [ ] Reload and restart the browser from the same file and profile; confirm saved records remain.
- [ ] Create and restore a JSON backup after a reset; verify that invalid imports do not replace existing records.
- [ ] Open Markdown and CSV exports; confirm content and formula-prefix handling.
- [ ] Print both draft and approved example documents to PDF; inspect statuses, page breaks, and typography.
- [ ] Check keyboard navigation, focus, dialog labels, contrast, zoom, and smaller viewports.
- [ ] Take a screenshot of fictional demo data (overview and review queue) for the README.
- [ ] Review all changed source, repository settings, and the license before making public.

No live-browser test is claimed: the browser executable was unavailable in the preparation environment. Do not mark unperformed checks as passed.

## Release maintenance

Review failures on every pull request. Prioritize security issues and regressions; document fixes, rerun automated and affected manual checks, and update the changelog before tagging the next version.
