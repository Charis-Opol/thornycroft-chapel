# Test Plan and Results

Live site: https://thornycroftchapelkyaggweucu.netlify.app/ Raw files: `tests/results/`.

| ID | Requirement | Test | Device / browser | Result | Date |
| --- | --- | --- | --- | --- | --- |
| T1 | F1, F2 | All 6 pages load and are in the menu | Live: laptop, Chrome and Edge | Pass: 6 pages, no script errors | 1 Dec 2026 |
| T2 | F3 | Service times on Home | Laptop, Chrome 158 and Edge 158, local site | Pass | 29 Nov 2026 |
| T3 | F4, F12 | Add, edit, delete in admin; change shows on the site | Live: laptop, Chrome | Pass locally; FAIL live: sign-in returns 404 (D8) | 1 Dec 2026 |
| T4 | F5 | Gallery photos are shown (66 listed, files present) | Live: Chrome | Pass: 66 photos listed | 1 Dec 2026 |
| T5 | F6 | Email, call, WhatsApp links | Laptop, Chrome 158 and Edge 158, local site | Pass in part: email link and copy button work; call links removed (CH11), no WhatsApp | 29 Nov 2026 |
| T6 | F7 | Map and directions | Laptop, Chrome 158 and Edge 158, local site | Pass; one pin to confirm | 29 Nov 2026 |
| T7 | F11, F13, F14 | Videos listed and grouped; player opens when tapped (one video) | Live: Chrome and Edge | Pass: 22 videos; player opens | 1 Dec 2026 |
| T8 | N1 | No sideways scrolling, 360 and 1366 px | Live: laptop, Chrome and Edge | Pass: 0 px on 6 pages | 1 Dec 2026 |
| T9 | N2 | Load under 5 s, simulated mobile, 3 runs | Live: Chrome | Fail at first (Home 5.8 s), pass after fix D7: 3.6 to 4.4 s median | 1 Dec 2026 |
| T10 | N3 | Two devices, two browsers | Android phone, Chrome; laptop, Chrome and Edge | Pass, reported by the project manager: pages, menu and times; layout; photos and video; email and map | 1 Dec 2026 |
| T11 | N8 | Wrong password, no role, signed out, foreign site, stale save | Live: Chrome | Pass locally. Live: refused without sign-in (401) and from a foreign site (401); other cases not testable (D8) | 1 Dec 2026 |
| T12 | Q5 | 60 web addresses, no broken links | Live: direct check | Pass: 41 web addresses, 0 broken | 1 Dec 2026 |
| T13 | Q7 | Alt attribute on every image | Live: laptop, Chrome and Edge | Pass | 1 Dec 2026 |
| T14 | N2, N8 | Repeat T3, T9, T11, T12 on the live site | Live: laptop, Chrome and Edge | T9 and T12 pass; T3 fails; T11 partly run | 1 Dec 2026 |
| T15 | N3 | Testers 2 to 3 run this plan | None | Not done: no tester took part |  |

Run the automatic tests with `npm test` (6 pass on 29 Nov and 1 Dec 2026).

## Limits
- Chrome and Edge use the same engine. Firefox and Safari were not tested. The phone model was not recorded.
- Live load times were measured on a simulated mobile network from one laptop.
