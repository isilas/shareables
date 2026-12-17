# Job Search Starter — self-contained template

Everything you need to create a new blank job-search workspace is in this folder. No access to someone else's Notion workspace or template is required.

## Recommended: let your AI assistant set it up

1. Connect **your own Notion workspace** to your assistant (ChatGPT, Claude, or another assistant with Notion write access).
2. Give the assistant the [job application skill](../SKILL.md) and this GitHub folder URL: https://github.com/isilas/shareables/tree/main/skills/job-application/notion-template
3. Use this prompt:

> Read all the Markdown files, tracker-schema.md and Job Application Tracker.csv in the Shareables notion-template folder. Rebuild the blank Job Search Starter page in my own Notion workspace, with the named subpages and one empty Job Application Tracker. Set every property type, select option, Board Date formula, view, grouping and filter from the schema. Verify your work and tell me if a Notion integration cannot configure something. Do not create duplicates or import private examples. Once set up, interview me about my impact, goals, preferred work locations and any work authorization I need to consider, then fill my Master Application Profile after I confirm the draft.

The assistant should detect an existing starter before creating anything. If it lacks Notion access, it can guide you through the manual steps below. You can also keep the Markdown and CSV files locally as a lightweight tracker.

## Manual setup

Download or clone [Shareables](https://github.com/isilas/shareables). In your own Notion workspace:

1. Import [Job Search Starter.md](Job%20Search%20Starter.md) (Markdown).
2. Import the six Markdown files in [pages/](pages/) as child pages of Job Search Starter. Replace local Markdown links on the home page with links to the imported Notion pages.
3. Under Job Search Starter, import [Job Application Tracker.csv](Job%20Application%20Tracker.csv) as a database. It has headers only. If Notion rejects a header-only CSV, create an empty table manually and add the named properties from [tracker-schema.md](tracker-schema.md).
4. Set the property types and select options, configure the Board Date formula, create the three views and set all filters, sorts and group ordering exactly as documented in [tracker-schema.md](tracker-schema.md).
5. Review the verification checklist, then use the [job-search guide](../README.md) to start your interview.

Template updated 2026-12-16. Authorization fields are country-neutral; choose only the information relevant to your own circumstances. No personal information or existing job records are included.
