# Test Plan and Results

Local results only. Raw files: `tests/results/`. "Due" means not yet done.

| ID | Requirement | Test | Device / browser | Result | Date |
| --- | --- | --- | --- | --- | --- |
| T1 | F1, F2 | All 6 pages load and are in the menu | Laptop, Chrome 158 and Edge 158, local site | Pass | 29 Nov 2026 |
| T2 | F3 | Service times on Home | Laptop, Chrome 158 and Edge 158, local site | Pass | 29 Nov 2026 |
| T3 | F4, F12 | Add, edit, delete in admin; change shows on the site | Chrome, stand-in sign-in | Pass locally; live due | 29 Nov 2026 |
| T4 | F5 | Gallery photos are shown (66 listed, files present) | Laptop, Chrome 158 and Edge 158, local site | Pass | 29 Nov 2026 |
| T5 | F6 | Email, call, WhatsApp links | Laptop, Chrome 158 and Edge 158, local site | Pass in part: email link and copy button work; call links removed (CH11), no WhatsApp | 29 Nov 2026 |
| T6 | F7 | Map and directions | Laptop, Chrome 158 and Edge 158, local site | Pass; one pin to confirm | 29 Nov 2026 |
| T7 | F11, F13, F14 | Videos listed and grouped; player opens when tapped (one video) | Chrome | Pass after D6 fix: 22 videos | 29 Nov 2026 |
| T8 | N1 | No sideways scrolling, 360 and 1366 px | Laptop, Chrome 158 and Edge 158, local site | Pass: 0 px | 29 Nov 2026 |
| T9 | N2 | Load under 5 s, simulated mobile, 3 runs | Chrome | Pass: 2.3 to 4.6 s median | 29 Nov 2026 |
| T10 | N3 | Two devices, two browsers | Phone | Due |  |
| T11 | N8 | Wrong password, no role, signed out, foreign site, stale save | Chrome, stand-in sign-in | Pass locally; live due | 29 Nov 2026 |
| T12 | Q5 | 60 web addresses, no broken links | Chrome and direct check | Pass | 29 Nov 2026 |
| T13 | Q7 | Alt attribute on every image | Laptop, Chrome 158 and Edge 158, local site | Pass | 29 Nov 2026 |
| T14 | N2, N8 | Repeat T3, T9, T11, T12 on the live site |  | Due |  |
| T15 | N3 | Testers 2 to 3 run this plan |  | Due |  |

Run the automatic tests with `npm test` (6 pass on 29 Nov 2026).

## Limits
- Chrome and Edge use the same engine. A phone and a different browser (Firefox or Safari) are still needed for N3.
- Load times came from a local server.
