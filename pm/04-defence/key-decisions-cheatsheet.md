# Key Decisions Cheat Sheet

Status: 1 December 2026 (Day 14). Every row points to a record.

| Date | Decision | Options considered | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 17 Nov | Chapel website as the project | Other small projects | Real client, bounded, free tools | Scope request 13 Nov; lecturer reply 17 Nov |
| 19 Nov | Accept a dynamic site with videos (CH1) | Keep five fixed pages; add a full member system | Chaplain needs to change events without code; a full system would not fit 14 days | Requirements v1.2, section 2 |
| 27 Nov | Compress the build, hold 1 Dec (CH3) | Move the end date; cut pages | The window is fixed, and the risk response is to cut scope first | Build Plan section 3 |
| 29 Nov | Publish only what arrived; take videos from YouTube (CH8) | Wait for clips; use low-quality clips | Waiting would break 30 Nov; weak clips lowered quality and were removed | Commits 782b05d, 1986350 |
| 29 Nov | Netlify Identity and Blobs (CH7) | Git-based editor; one editable file; paid host | Git Gateway deprecated; 15 credits a deploy; editors need no GitHub account; UGX 0 | netlify.toml; issue I6 |
| 29 Nov | Add the New Sanctuary page, then freeze scope (CH5) | Leave it inside Gallery | A major chapel project with enough published facts to fill a page; build cost was small | site/sanctuary.html |
| 27 Nov | Accept a verbal go-ahead instead of wireframes (CH4) | Stop until a design is signed | Sponsor asked for building to start; the preview is a later control | CH4; preview 30 Nov |
| 29 Nov | Treat written consent as a launch gate (I5) | Launch on verbal consent | Children are shown; Data Protection and Privacy Act, 2019 | Risk R4 |
| 29 Nov | Show giving details, take no payments (CH12) | Online giving; nothing | Gives visitors the chapel's own channels without payment handling, which is out of scope | About page; Giving Options card |
| 30 Nov | Move three Chaplain requests to after submission (CH16 to CH18) | Add them now; refuse them | Each needs a drive of pictures to be reviewed, or a new page; the Chaplain agreed | Change log; verbal, no message on file |
| 29 Nov | Write late updates openly (I2) | Backdate; leave out | The records must be honest, and a managed delay is a result | Issue log I2 |

## Numbers to know
- 14 days, 18 Nov to 1 Dec 2026. 10 work packages. 12 baseline risks, 14 now; biggest is R8 (examinations), 25.
- Budget: cash UGX 0, in-kind UGX 576,630, contingency UGX 30,000. Spent: UGX 0.
- SPI: 0.50 (Day 6), 0.34 (Day 10), 0.79 (Day 12), 0.73 (Day 14).
- 6 pages, 12 ministries, 22 videos, 66 gallery photos. Slowest page live 4.4 s against 5 s (Home was 5.8 s before the fix of 1 December).

## If the examiner proposes a delay (for example, the Chaplain is away three days)
1. State the effect: preview (30 Nov) and acceptance (1 Dec) are on the driving path, with no float. Three days would break Day 14.
2. Act the same day: ask for a delegate, offer a 15-minute phone preview, tell the lecturer (R5).
3. Protect the end date: ask for approval of Home, Services and Contact first; hide pages that are not approved.
4. If no one can approve: submit on 1 Dec with the request, its date and the outcome recorded. Acceptance is marked not received. It is never assumed.
5. Log it as an issue, update risk R5 and the Actuals sheet.

## If the examiner proposes a cost increase (for example, UGX 100,000)
1. Cash ceiling is UGX 0, and the UGX 30,000 reserve is only for mobile data (R2). UGX 100,000 is above any authority the project manager holds.
2. Look for a free choice first: free subdomain in place of a domain, a second free host (R9), fewer publishes.
3. If it is unavoidable: raise a change request to the sponsor with the options and effects. Do not spend before approval.
4. If it is refused: reduce scope (remove the automatic video feed or admin page, keep the pages).
5. Record the decision in the change log and the payments statement.

## If the examiner proposes a scope change (for example, online giving)
1. Check the charter: online giving is out of scope (section 6).
2. Effect: payment provider, security, chapel bank approval; more than the days left; may cost money; new risk.
3. Recommend: defer to a later phase. The site already shows the chapel's own giving channels (CH12) and takes no payment.
4. Sponsor decides; the lecturer is informed; log the request with the date.
5. Be ready for the follow-up: "You accepted a sixth page. Why not this?" The sixth page was content only, cost nothing and was built in a day. Online giving adds money handling and outside approval.

## Hard questions to prepare
- **Why was the build late?** Two causes: papers on 23, 24 and 28 November (R8, I19), and waiting for chapel content and requirements (R1, I3). No paper fell on 25 to 27 November, so say plainly that the pages could have been started then with placeholders. R8 was in the register but rated 8 and did not name the examinations. The better plan would have added the paper dates once known and started with placeholders.
- **Did you know the exam dates? Why was the risk rated so low?** The dates were learned after 17 November. Examinations were still possible, so R8 should have been rated High at the baseline. This is the first lesson learned. Show the timetable.
- **Why are the updates dated 29 November?** They were given to the Chaplain in person on 26 and 28 November, after the planned days (23 and 27 November). The written versions were compiled on 29 November from dated records and were not backdated.
- **Your scope request excluded accounts and databases. Why an admin page?** CH1: the Chaplain required it on 19 Nov. It was in the documents sent to the lecturer. A specific approval is not on file.
- Why is the site live without written consent? The gate in R4 and I5 was not held. There is only a verbal go-ahead (I22). The scope request of 13 November promised consent. Say what is being done and by when.
- Is the Chaplain satisfied? The Chaplain accepted verbally on 30 November and agreed that three changes come later. There is no written record, so Q9 is reported as not met in writing.
- Can the chapel edit the site today? Show the result of the latest sign-in test. On 1 December the live sign-in returned 404 (I21). It was not recorded as passed.
- Were the updates given? They were given to the Chaplain in person on 26 and 28 November; there is no written record (I2). The plan had addressed them to the lecturer.
- **Did you use AI?** Answer truthfully. Know how each part works before the defence.
