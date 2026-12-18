# Hylian Policy Studio — Community Edition

**A local-first policy and procedure workspace for small teams, students, and GRC practitioners.**

Hylian Policy Studio Community Edition is a portable, single-user prototype from Hylian Ventures. It helps organize policy and SOP drafts, document owners, review dates, recorded approval decisions, and saved revisions without requiring a server, account, or runtime package installation.

This repository contains only the Community Edition.

## Getting started

1. Download or clone this repository and extract it if needed.
2. Open `index.html` in a modern desktop browser.
3. For a quick tour, select **Settings → Load sample data** in an empty workspace or use the sample option on the overview.
4. Explore the document library, review queue, and a document's version history. Sample records are fictional.
5. Export a JSON backup before resetting the workspace or moving the HTML file.

No build step is required. Browser storage depends on the browser, profile, and file location. Verify persistence on your own computer before relying on it.

## Features

- Four editable starting scaffolds: blank document, business policy, general SOP, and access management policy.
- Searchable policy register, owner and classification fields, version numbers, and review dates.
- Draft → In review → recorded approval → new revision or retirement.
- Validation for required fields and unfinished template prompts.
- Review queue and saved point-in-time document and branding snapshots.
- Live document preview, Markdown export, browser print-to-PDF, and filtered CSV register export.
- JSON backup and restore with structure and duplicate-record validation.
- Browser-local storage; no external services or runtime dependencies.

The Community Edition does not include the commercial product's Word export or eight additional specialized templates.

## Architecture

| Component | Implementation |
| --- | --- |
| Interface | Native HTML, CSS, and JavaScript in `index.html` |
| Data | Browser localStorage; separate Community Edition storage key |
| Workflow | Explicit document states, input checks, saved snapshots |
| Exports | Browser Blob downloads and print dialog |
| Tests | Node.js built-in assertions and VM with a simulated browser interface |
| CI | GitHub Actions runs model tests on Node.js 22 and 24 |

The self-contained HTML is a deliberate portability choice. It includes a restrictive content security policy that blocks external connections, and rendered user input is escaped. These controls reduce certain risks but do not constitute a security audit.

## Run tests

Use Node.js 22 or 24:

```sh
node dev/test.cjs
```

The tests cover templates, validation, HTML escaping, draft/review transitions, revision history, print-preview state preservation, CSV formula-prefix handling, Markdown exports, and backup/restore including invalid input rejection.

The model suite passed locally with Node.js 24.24.0. The GitHub Actions workflow is included but has not yet run on GitHub. Interactive browser layout, actual storage across browser restarts, printing, downloads, mobile behavior, and accessibility still require manual validation. See [the release checklist](docs/TESTING.md).

## Security and scope

This is a prototype, not a certified or audited GRC platform. There is no login, multi-user authorization, encrypted storage, tamper-proof audit log, digital signature, or guaranteed persistence. Approval is a manually recorded decision. Templates are writing prompts, not ready-to-adopt policies or compliance evidence.

Use fictional or non-sensitive data for evaluation. Never upload real policy records, JSON backups, credentials, or regulated data to this repository. See [security model](docs/SECURITY_MODEL.md) and [security reporting](SECURITY.md).

## Contributing

Please use fictional examples in issues and tests. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution process and [CHANGELOG.md](CHANGELOG.md) for changes.

## License

The Community Edition is offered under the MIT License in this repository only. The separate commercial product is not included in this release. The software license is not a grant of rights to use the Hylian Ventures name or marks to imply endorsement. See [LICENSE](LICENSE).
