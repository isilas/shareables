# Job Application Tracker — schema

Snapshot of the Notion database in the Job Search Starter template (frozen 2026-11-30). It starts empty.

## Properties

| Property | Type | Options |
| --- | --- | --- |
| Job Title | Title | |
| Company | Text | |
| Status | Select | To Apply, Not Applied, Applied, Networked, G · Networking, Interview, Offer, Rejected, Skipped, Stale |
| Priority | Select | 1 – Apply First, 2 – Apply This Week, 3 – Apply Soon, 4 – Lower Priority |
| Match Score | Select | 🔥 Strong (70–85%), ✅ Good (50–70%), ⚠️ Moderate (30–50%), ❌ Stretch (<30%) |
| Fit Score | Number | |
| Location | Text | |
| Job URL | URL | Official employer posting only |
| Date Posted | Date | |
| Date Applied | Date | Actual submission date |
| Minimum Salary | Number | |
| Maximum Salary | Number | |
| Contact | Text | |
| Last Contacted | Date | Set only after outreach is confirmed |
| Next Action | Text | |
| Next Action Due | Date | |
| Action Done | Checkbox | |
| Category | Select | (empty — add your own) |
| Notes | Text | Verification evidence, alignment decision, outcomes |
| Work authorization review | Select | Needs review, Potential fit, Employer restriction, Confirmed fit, Not applicable |
| Work authorization employer policy | Select | Supports immigration, Requires existing authorization, Unknown, Not applicable |
| Work authorization confirmed | Checkbox | |
| Work authorization profession | Text | |
| Work authorization assessment | Text | |

## Views

- **All applications** — table, sorted by Status.
- **To Do** — table sorted by Next Action Due, then Priority. Shows Status = To Apply or Not Applied, **or** (Status = Applied, Networked, Interview or Offer **and** Next Action is not empty **and** Action Done is unchecked). Columns: Job Title, Company, Next Action, Next Action Due, Action Done, Status, Priority.
- **Status board** — board grouped by Status, empty groups hidden. Cards: Job Title, Location, Fit Score, Company, Action Done, Next Action Due.
