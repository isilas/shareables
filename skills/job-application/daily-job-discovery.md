# Daily job discovery and quick capture

You don't need to spend hours looking for jobs every day. Choose one or more of these methods after the impact interview and save your preferences in your Search page. A daily search is a recommendation, not a requirement. During the interview, explicitly ask: **Would you like a daily job scraper/search set up using your Master Application Profile?** Record the opt-in or decline, method, time/timezone and shortlist size in the private profile and Search page.

## Mandatory employer-site-first search

This is a **non-negotiable gate for every search**, including scheduled jobs, local scanners and manual searches. Choosing LinkedIn, Google Jobs, Indeed, email alerts or other job boards does not waive it. Those services may supply leads, never the authoritative job record.

1. Read the latest Master Application Profile, Search page, existing tracker and employer watchlist. If no watchlist exists, derive a short list of plausible employers from the confirmed target roles, industries and locations; expand it with relevant employers discovered during the run.
2. **Visit companies' actual careers sites first.** Open and search their own job listings (or the ATS/official application portal linked from their careers page). Search the target titles, adjacent terms and locations; inspect available listings and pagination as feasible. For recurring runs, check the agreed priority employers and rotate the rest of the watchlist so coverage is meaningful. Do not merely search the web for aggregators or check company sites only after finding a job elsewhere.
3. For each potential match, open the exact official job-detail page and read its current description. Verify company, title, location, requisition if provided, whether it is accepting applications, posting date if stated, and advertised pay if provided. Check the Apply destination where accessible; do not submit. An employer-linked Workday/Greenhouse/Lever/etc. posting qualifies; a third-party board repost, search snippet, general careers homepage or guessed link does not.
4. Use only verified official job-detail URLs in results and Job URL. Save the date checked, official source, match evidence and any uncertainty in Notes; deduplicate and apply freshness rules before adding. If the official job page is inaccessible, missing or unverified, report it as an unverified lead separately; **do not add it to the automatic daily To Apply shortlist or count it as a verified match**. This does not forbid the explicit screenshot-capture exception below, which records a flagged pending-verification note with Job URL blank.
5. Each run reports employers actually checked, any sites inaccessible or not checked, new verified jobs added with direct employer links, duplicates and rejects, and unverified leads separately. Zero matches is a valid result. If the agent lacks direct employer-site browsing or official permitted API access, stop and report the blocker instead of substituting scraped board results or pretending to have checked a company.

Use public, permitted employer-site browsing or official APIs and respect access controls. This rule requires direct verification of the employer's own current record, not bypassing a site restriction.

## 1. Pick your discovery method

| Method | Setup |
| --- | --- |
| Your AI chatbot (recommended if it can browse and write to your tracker) | Ask for a recurring daily search using the prompt below. Choose a time and timezone. Connect your own tracker and test one run first. |
| [Career-Ops](https://github.com/career-ops-hq/career-ops) (local scanner) | Follow its installation guide, configure your role/profile criteria and employer portals, then try its scan mode. It collects new URLs for review; use its [automation guide](https://github.com/career-ops-hq/career-ops/blob/main/docs/AUTOMATION.md) to schedule the scanner using cron, launchd or Windows Task Scheduler. Reconcile reviewed results into your own tracker; no automatic Notion integration is assumed. |
| [Google job search](https://support.google.com/websearch/answer/7498276) | Search for a role plus a city/country (e.g., "process improvement specialist jobs in Toronto" or "remote data analyst jobs"), open the Jobs results where available, filter by date/location and bookmark the search. Enable alerts if offered in your region/account, or revisit daily. |
| [LinkedIn Jobs](https://www.linkedin.com/jobs/) | Create searches for several title/location combinations, use the date-posted filter and turn on [daily job alerts](https://www.linkedin.com/help/linkedin/answer/a511279). Review relevant hiring posts too. |
| Employer career sites (required for all methods) | Build a prioritized employer watchlist, search each company's careers portal directly, and verify the actual posting; optionally enable native alerts. |

For local scanning, only use public APIs or other permitted sources. Respect site terms, access controls and rate limits. Use LinkedIn and Google's normal search/alert features rather than scraping restricted pages. Never bypass login, CAPTCHA or paywalls. Third-party tools may have costs or require local setup; review their current documentation and privacy terms. Choose what works for you, not every tool.

## 2. Set up a daily chatbot search

Ask the applicant to confirm:

- Reuse the interview-confirmed ranked role families and adjacent titles, preferred day-to-day work, scope/seniority, employers, industries and career priorities.
- Locations, remote/hybrid preferences, relevant work authorization and sponsorship needs, compensation target/currency (base or total, annual or hourly) and deal-breakers. Honor any confirmed hard compensation filter; flag missing or incomparable pay for review by default rather than inventing an amount.
- Minimum evidence-match threshold (if desired), maximum new roles per run, and what merits a career-alignment star.
- Daily or weekly frequency, preferred local time/timezone, and destinations (a private Notion tracker or local Markdown/CSV).

Every run must read the latest confirmed Master Application Profile and Search page, not just a fixed list captured at setup. Match jobs against verified experience, skills, goals, locations, authorization, compensation and deal-breakers. Local scanners must refresh their minimal private profile-derived configuration before each run; if they cannot do so, use a manual or profile-aware workflow instead. Keep private information out of public repositories and external searches. If either required profile or preferences are inaccessible, report the blocker and do not guess.

Run a manual search first to test whether the results are relevant and writes actually work. If your assistant supports recurring tasks, ask it to schedule the verified workflow; if it does not, set a daily calendar reminder and rerun the prompt manually. Don't promise an unattended job search unless scheduling, browsing and tracker access are genuinely available for future runs.

**Copy this prompt into your chatbot:**

> Every morning at my chosen time, read the latest confirmed Master Application Profile, Search preferences and current job tracker anew. Use the profile's verified achievements, skills, career goals and constraints to evaluate fit; if the profile or preferences are inaccessible, report the blocker and stop instead of guessing. MANDATORY: first visit and search the official careers websites or officially linked ATS portals of employers on my prioritized watchlist; if none exists, build one from my confirmed target industries, employers and roles. Check official listings directly and expand to relevant companies as needed. Public job boards, Google Jobs and LinkedIn alerts may provide additional leads only. Open and read each exact official job detail page before ranking or saving it. Look for my ranked target titles and adjacent roles in my selected locations, using my confirmed work preferences, scope, career priorities and compensation criteria. Flag undisclosed or incomparable pay for review unless I have explicitly chosen a different filter. Verify title, location, requisition, current availability and the official Apply destination where accessible. Exclude unverified or inaccessible postings from the automatic To Apply shortlist. Do not use third-party board URLs, company homepages, or guessed links in job records. Prioritize recent postings with evidence of a strong match, explain genuine gaps and flag uncertain work-authorization requirements. Deduplicate against my current tracker by employer/title/location/requisition and URL. Add qualifying new roles to To Apply with their exact official URL, posting date if known, location, compensation if advertised, fit evidence, priority, and next action. Keep prior applications, contacts and notes intact; follow the tracker freshness rules and preserve Stale history. Give me a concise summary of employer careers sites actually checked, inaccessible or unvisited sites, verified jobs actually added with direct official links, duplicates, skipped roles, and unverified leads separately. A zero-match result is acceptable. If employer-site access is unavailable, report the blocker; do not replace official verification with aggregator data. Do not apply, contact anyone or submit forms. If you cannot access the tracker, provide a paste-ready list and say that nothing was saved.

Start with a manageable shortlist (e.g., five strong new roles), and adjust based on actual relevance. A scheduled run with no new qualifying jobs should say so rather than manufacture results.

## 3. The next time you see a job, just screenshot it and say “add”

Take a screenshot of the job listing, hiring post, or search results on your phone or computer. Attach it to your chatbot and write:

> add

That's enough when the job-application skill and tracker are already set up. You can also paste a job link or share multiple screenshots at once. Include the employer, title, location or requisition if possible; crop unrelated personal information.

**Assistant behavior:** Interpret “add” alongside job screenshots, links or pasted postings as a request to capture the selected opportunities in the existing tracker, not to start an application. Extract all identifiable roles and open the company's careers site or officially linked ATS and locate each exact official employer posting. Check it against existing records, read the job description if available, evaluate the match using confirmed evidence, and populate the existing schema. An explicitly selected role does not have to pass the automatic search threshold; flag gaps instead. Use To Apply for new open opportunities and the appropriate status for confirmed closures or explicit relevant employer restrictions. Never reset an existing Applied/Networked/Interviewed record. If the official listing cannot be verified, record a clearly flagged pending verification note with Job URL blank (and the discovery source in Notes if available); do not invent a link or claim it is open. Ask a focused follow-up only if the role cannot be identified or a decision is necessary.

Return a short receipt: roles added, official links found, duplicates updated or left unchanged, any verification issues, and next actions. If no tracker write access is available, return import-ready rows instead and clearly say nothing has been added. Do not tailor a résumé or send an application automatically.

## 4. Daily routine

1. Review new roles and overdue next actions.
2. Choose the strongest opportunities; tailor the résumé and review each application yourself.
3. Log actual submissions and use the [networking playbook](networking.md) to find relevant people and follow up.
4. Refine searches using feedback and confirmed preferences; weekly, review the watchlist and outstanding jobs.

The tracker is your source of truth, whichever discovery tool you use.
