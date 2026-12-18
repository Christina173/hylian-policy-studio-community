# Security model

## Data flow

The HTML file runs in the user's browser. Authoring, validation, local state, and exports are processed on that device. No server or analytics integration is present. Data is saved to browser storage; explicit exports create local files.

## Trust boundaries

| Boundary | Implemented control | Residual risk |
| --- | --- | --- |
| User input → HTML preview | HTML entity escaping | Not independently audited; future render paths need review |
| Imported JSON → workspace | Schema, type, status and duplicate-record checks; size cap and confirmation | Import replaces the workspace; malformed or oversized inputs may still cause local resource issues |
| Register → CSV | Quotations and apostrophe prefix on formula-like values | Spreadsheet behavior varies; treat exported CSV as potentially untrusted |
| Browser → external network | Content security policy blocks external connections | Browser extensions or a compromised host are outside the app's control |
| Working record → approval snapshot | State checks, local record preservation and read-only UI | An owner of the device can modify browser storage; no authenticated signer or tamper-evident audit trail |
| Browser storage → backup | Explicit JSON download and confirmation before replacement/reset | No encryption, integrity signature or guaranteed retention |

## Operating guidance

- Use a trusted browser profile and protected device; avoid secrets and unnecessary personal information.
- Keep protected backups and verify restorability.
- Do not open backups or exported documents from unknown sources without inspecting them.
- Treat manually recorded statuses as workflow notes rather than authoritative proof of compliance.
- Use a single browser tab; multiple tabs can overwrite the same saved state.
