# Job Application Tracker — schema

Blank public template, synchronized with the working tracker on 2026-12-16. It contains **no applications or personal data**. The status stages, fields and views follow the working tracker; job categories are editable examples, and work-authorization fields are generalized for applicants in any country.

## Properties

| Property | Type | Options / use |
| --- | --- | --- |
| Job Title | Title |  |
| Status | Select | To Apply, To Network, To Interview, Applied, Networked, Interviewed, Offer, Rejected, Skipped, Stale, Not Applied, G · Networking, Apply at Your Own Risk (Not Applied and G · Networking are legacy options; use To Apply and To Network for new work) |
| Category | Select | ML Engineer, Automation/AI Engineer, Product Manager, Senior ML Engineer, Principal/Staff Engineer (examples; customize to your field) |
| Location | Text |  |
| Company | Text |  |
| Next Action Due | Date | Due date or scheduled interview time; configure reminder at 9 a.m. in your local timezone if desired |
| Next Action | Text |  |
| Date Posted | Date |  |
| Match Score | Select | 🔥 Strong (70–85%), ✅ Good (50–70%), ⚠️ Moderate (30–50%), ❌ Stretch (<30%) |
| Fit Score | Number | Evidence match, not a hiring probability |
| Priority | Select | 1 – Apply First, 2 – Apply This Week, 3 – Apply Soon, 4 – Lower Priority |
| Date Applied | Date | Actual submission date |
| Job URL | URL | Exact official employer posting only |
| Notes | Text | Official employer-site verification date and evidence, alignment decision, outcomes and compensation currency |
| Contact | Text |  |
| Work authorization assessment | Text | Record relevant employer wording, source/date, and any open question; no sensitive ID or credential data. |
| Work authorization confirmed | Checkbox | Check only when specific employer support needed for this role is explicitly confirmed. Unchecked means unconfirmed, not ineligible. |
| Work authorization employer policy | Select | Supports immigration, Explicit authorization accepted, No employer sponsorship/support, Requires existing authorization, Unknown — verify, Not applicable |
| Work authorization profession | Text | Optional: occupation or eligibility category when relevant to the applicant's country and authorization route; otherwise leave blank. |
| Work authorization review | Select | Potential fit, Needs review, Unlikely fit, Employer restriction — ask, Confirmed fit, Not applicable |
| Maximum Salary | Number | Use advertised amount; record currency in Notes |
| Minimum Salary | Number | Use advertised amount; record currency in Notes |
| Action Done | Checkbox |  |
| Last Contacted | Date | Most recent confirmed contact or completed interview |
| Board Date | Formula | Formula below |

### Authorization and scoring

Ask the applicant during the interview which countries/locations they would consider, what work authorization they already have in each, and what employer support they would need. Do not assume a specific nationality, visa category, location or requirement. If authorization is not relevant, choose Not applicable. If employer wording is ambiguous, choose Unknown — verify. Reserve Apply at Your Own Risk for an explicit employer restriction that is relevant to the applicant's confirmed needs; do not put uncertain postings there. Do not treat an unchecked checkbox as ineligibility. Do not ask for passport or government document numbers.

Fit Score is an evidence-match judgment, not a probability of getting hired. Match Score is the qualitative band in the tracker; retain it unless the applicant wants different bands. An optional star can indicate alignment with their long-term career direction (not simply a company preference).

## Views

**All applications** (table; named Default view in the working tracker) — all records, sorted by Status ascending. Columns in the exact order of the CSV header. Quick filters with no prefilled values: Company, Action Done, Status, Work authorization employer policy, Fit Score.

**To Do** (table) — sorted by Next Action Due ascending, then Priority ascending. Display Job Title, Company, Next Action, Next Action Due, Action Done, Status, Priority.

Filter:
- Status is To Apply, To Network, To Interview, or legacy Not Applied; OR
- Status is Applied, Networked, Interviewed or Offer AND Next Action is not empty AND Action Done is unchecked.

Rejected, Skipped, Stale and Apply at Your Own Risk do not appear in the ordinary action queue.

**Application Board** — compact cards grouped by Status, no additional status filter. Order:
- To Apply
- Applied
- To Network
- Networked
- To Interview
- Interviewed
- Rejected
- Offer
- Skipped
- Not Applied
- Stale
- G · Networking
- Apply at Your Own Risk

Hide the no-status and G · Networking groups. Hide empty groups (on a blank starter switch on Show empty groups if you'd prefer to see the columns immediately). Display Job Title, Company, Location, Fit Score, Board Date. Closed statuses stay available for history rather than being removed.

## Board Date formula

```text
if(["To Apply", "To Network", "To Interview"].includes(prop("Status")), prop("Next Action Due"), if(prop("Status") == "Applied" and empty(prop("Last Contacted")), prop("Date Applied"), prop("Last Contacted")))
```

Pending cards show due dates and finished stages show last contact (Applied falls back to application date). Legacy Not Applied should be converted to To Apply when appropriate. A due date is not a reminder; enable reminders separately if supported.

## Verification checks

- The tracker is empty on first setup and has 25 properties; Job Title is its title field.
- Each select has the options above and Board Date is a formula rather than editable text.
- To Do displays pending stages and unfinished follow-ups only; completed or closed work remains in history.
- Board order and card properties match the configuration above.
- No personal records or author-specific immigration assumptions are required.
