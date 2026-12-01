# Job Application Tracker — schema

Snapshot of the Notion database in the Job Search Starter template (frozen 2026-12-01). It starts empty.

## Properties

| Property | Type | Options |
| --- | --- | --- |
| Job Title | Title | |
| Company | Text | |
| Status | Select | To Apply, To Network, To Interview, Applied, Networked, Interviewed, Offer, Rejected, Skipped, Stale. Legacy options on existing copies may be retained. |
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
| Last Contacted | Date | Most recent confirmed contact or completed interview |
| Next Action | Text | |
| Next Action Due | Date | Due date or scheduled interview time |
| Board Date | Formula | Computed from Status and the dates below |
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
- **To Do** — table sorted by Next Action Due, then Priority. Shows Status = To Apply, To Network or To Interview, **or** (Status = Applied, Networked, Interviewed or Offer **and** Next Action is not empty **and** Action Done is unchecked). Columns: Job Title, Company, Next Action, Next Action Due, Action Done, Status, Priority.
- **Application Board** — group by Status and filter to To Apply, To Network, To Interview, Applied, Networked and Interviewed. Enable empty groups for the starter. Show Job Title, Company, Location, Fit Score and Board Date.

## Board Date formula

```text
if(["To Apply", "To Network", "To Interview"].includes(prop("Status")), prop("Next Action Due"), if(prop("Status") == "Applied" and empty(prop("Last Contacted")), prop("Date Applied"), prop("Last Contacted")))
```
