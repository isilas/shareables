---
name: job-application
description: Discover matching jobs daily, capture screenshots or links into a tracker, prepare and tailor truthful applications, fill forms with human review, and never submit on the applicant's behalf.
license: MIT
---

# Job Application

Version 1.7.1

Prepare a truthful, targeted job application using an existing experience library, a résumé template, the actual job description and a user-controlled application tracker. Use when asked to find jobs, schedule discovery, add a screenshot or link to the tracker, apply, prepare, tailor, or tee up a specific job. The deliverable is a review-ready application, not an automatic submission.

## Non-negotiable rules

- The applicant submits personally. Never activate a control that sends an application, accepts a declaration, or commits the applicant to a statement. Opening a posting or navigating to an editable form is fine; if the effect of a button is unclear, stop.
- Use confirmed applicant facts only. Never infer immigration status, sponsorship needs, salary expectations, availability, protected characteristics, eligibility or credentials. Do not inflate responsibilities or invent numbers.
- Keep private applicant data out of public repositories, shared logs and unauthorized services. Respect site access controls, rate limits and platform terms. Do not bypass CAPTCHA or login.
- Do not indiscriminately mass-apply. Process one selected opportunity at a time; a queue is acceptable, but each application requires its own review.
- Record what was actually completed. Preparing or saving a form is not applying.

## 1. Establish the workspace (once)

**Notion workspace.** Set up the workspace entirely from the [GitHub-hosted Job Search Starter](notion-template/), including the Markdown pages, header-only CSV and [tracker schema](notion-template/tracker-schema.md). Connect only to the applicant's own Notion workspace. If a starter already exists, fetch it and reuse it; do not create a duplicate. Otherwise create the root page, six named subpages and one empty Job Application Tracker, then set its types, choices, formula and views (All applications, To Do, Application Board). Verify the result against the schema and explain any unsupported configuration or manual step. If the applicant has no Notion connection, offer manual import instructions or local Markdown/CSV. Do not require the owner's Notion template, a shared page, or author access.

**Start with an impact interview (before filling the master profile).** Recommend voice mode or ordinary dictation so the applicant can talk naturally; text is equally welcome. Ask one or two prompts at a time, listen, and follow up on specifics. Review existing résumés first if provided. Aim for 3–5 strong stories rather than a questionnaire dump.

1. What are you proudest of having built, improved, solved, or led? What was happening before?
2. What did you personally do? What decisions, tools, methods or difficult tradeoffs were yours?
3. Who benefited and what changed? Ask for a baseline, outcome, scale, time, cost, quality, revenue, adoption, or other appropriate measure. If numbers are unknown, use confirmed qualitative outcomes; never invent estimates.
4. What did others rely on you for? Explore leadership, collaboration, teaching, initiative and recognition, including work outside formal jobs.
5. What proof could back up each story: project links, reports, publications, photos, screenshots, charts, demos, awards or references? Ask what can be shared publicly versus kept private.

Summarize each story in the applicant's own language: context → individual contribution → result → evidence. Ask them to confirm or correct it.

**Career direction and compensation (part of the same interview).** Continue conversationally, asking one or two questions at a time. Adapt the follow-ups to their stories rather than demanding exact job titles up front.

1. What would you like to spend most of your working day doing? What parts of your previous work energized you, and what would you rather do less of?
2. What kind of responsibility would you like next: hands-on specialist, senior individual contributor, technical lead, manager, consultant, or something else? What level of ownership or team leadership appeals to you?
3. Are there industries, employers, problems or technologies that excite you? Where would you like this next role to take you in 3–5 years?
4. What matters most in your next job: pay, growth, meaningful work, work-life balance, stability, flexibility, leadership or something else? Which are non-negotiable, and what would you trade off?
5. What salary or compensation are you aiming for? If comfortable, what is your minimum acceptable amount and your stretch target? Clarify currency, annual/hourly basis, base pay versus total compensation, and location-specific expectations. Ask whether the minimum is a hard filter or a preference. If unsure, offer to research local salary benchmarks separately; do not invent a target, require past salary, or disclose a private minimum in application answers.
6. Where do you want to work, what work arrangement suits you, and would you relocate? Ask about existing work authorization and any employer support needed in each target country, if applicable.
7. Would you like me to set up a daily job scraper/discovery search that finds suitable new jobs using your Master Application Profile? If yes, ask about search method, time/timezone and shortlist size. Save the decision in the Master Application Profile and Search page; only enable scheduling after confirmation and a successful test. If no, offer manual searches.

Propose 3–5 plausible role families and adjacent job titles based on the applicant's verified strengths and stated interests. Explain briefly why each fits, separate aspirational moves from immediate-fit roles, and ask the applicant to rank or edit the shortlist. Do not assume that their previous title is their desired next title. Confirm the role shortlist, compensation preferences and trade-offs before populating the Master Application Profile, experience library and Search page; keep confirmed facts, open questions and private evidence references separate. Invite the applicant to add more stories over time. If they already have a master profile, use the interview to fill gaps rather than starting over.

**Profile intake.** Ask in short grouped questions, then save confirmed answers to the Master Application Profile:
- Aspirations: desired career direction in 3–5 years, preferred day-to-day work, scope/seniority, leadership or individual-contributor preference, industries and ranked priorities/deal-breakers.
- Applicant-confirmed ranked target role families and adjacent titles, including stretch roles if desired.
- Countries or cities they would work in; for each, their current work authorization (if relevant) and any employer sponsorship or other authorization support they need. Ask during the interview, never assume a nationality or specific immigration route. If authorization is irrelevant, mark not applicable; if unknown, leave open. No government ID or credential numbers.
- Compensation preferences: target, optional private minimum and stretch target, currency, annual/hourly, base or total, location-specific differences, and whether the minimum is a hard filter. Record separately any approved employer-facing salary answer; never infer it from a private minimum. Start date and notice period.
- Résumé files, LinkedIn and portfolio links.

Mark each field confirmed or open. When a form later asks something open or new, ask once, then write the confirmed answer back with the date so it can be reused.

**Résumé template choice.** After confirming the Master Application Profile, check for an existing résumé template the applicant likes. Read the repository's self-contained [worked example Markdown](resume-templates/worked-example.md) and [printable HTML](resume-templates/worked-example.html) as the default starting point; no external browsing or résumé-builder account is required. The example is fictional, so replace every detail with the applicant's verified facts and never reuse its claims. Offer a short list from the [résumé template guide](resume-templates/), including the bundled professional, early-career and technical/research Markdown layouts with finished PDF examples, Oh My CV (Markdown/CSS), Word/Google Docs, LaTeX and visual builders. Ask the applicant to choose an editor, design and section order; encourage customization of typography, spacing, content and layout to fit their audience. Populate only from confirmed stories. Preserve an editable private master and approved PDF; inspect the output and copy-paste/text extraction. No template guarantees ATS performance. Never upload private information to an external builder without the applicant's approval.

**Portfolio option.** Ask whether the applicant wants a portfolio. If yes, request a headshot and original project pictures/screenshots, captions, links and proof, including who created them and whether publication is permitted. Store private source material in Resumes and portfolios; record approved public assets separately. Offer the [Portfolio Website Creation skill](../portfolio-website-creation/SKILL.md) and reuse confirmed impact stories instead of repeating the interview. Do not publish anything or expose confidential work without approval.

**Search intake.** Before any job discovery, reuse the confirmed career direction, target roles, compensation and trade-offs from the interview. Ask how the applicant would like to search and save the answers to the Search page: job titles or role families, locations and remote/hybrid, sources (job boards, employer careers sites, an employer watchlist), must-haves, deal-breakers, and frequency (one search or a recurring check). Read the Search page before every later search. Use confirmed compensation preferences; compare like-for-like currency, pay basis and base versus total, and flag undisclosed or incomparable pay for review rather than inventing a salary or rejecting it automatically unless the applicant explicitly wants that filter. Learn from confirmed choices and skip reasons; do not infer dislikes from stale or agent-skipped jobs. Ask whether to use a minimum evidence-match threshold and an optional star for roles aligned with the applicant's long-term goals. A star marks a role, not its employer, and can remain after application. Use To Network for outreach about already-applied roles, not unsubmitted opportunities. Reserve Apply at Your Own Risk for an explicit employer restriction relevant to the applicant; uncertainty stays Needs review.

**Daily discovery.** Offer the [daily job discovery guide](daily-job-discovery.md): a recurring chatbot search, local Career-Ops scanner, Google Jobs searches, LinkedIn daily alerts, or employer alerts. Ask the applicant which method, frequency, timezone/time and shortlist size they prefer. Test a search and tracker write before enabling a recurring task; never imply an automation was scheduled if unsupported. Read the latest confirmed Master Application Profile, Search page and current tracker fresh on **every run**, including scheduled searches and local scanners; never rely only on a frozen onboarding prompt. Use the profile's verified accomplishments, skills, ranked roles, location, authorization needs, compensation and priorities as the matching criteria; use Search for operational settings. If the profile cannot be read, stop and report the access issue rather than guessing. For local scanners, refresh a minimal private profile-derived configuration before each run; never send private profile content to third parties without approval. **Employer-site-first is mandatory for every run.** Directly visit and search the prioritized employers' own careers websites or officially linked ATS portals before using boards. Build an employer watchlist from confirmed preferences if needed; rotate remaining employers over recurring runs. Open each candidate's exact official job-detail page, read its actual description, verify title/location/requisition and current availability, and check Apply destination when accessible. Third-party boards/alerts are leads only. Automatic discovery adds only verified official jobs; keep inaccessible/unverified leads separate from To Apply. Record source and verification date, deduplicate and apply freshness rules. Report employers actually searched, inaccessible or unvisited sites, links and results; if direct employer-site access is unavailable, stop and report that limitation. Never substitute search snippets, board URLs, a careers homepage or guessed links. Report actual new records and any errors. Never submit applications or contact people as part of discovery.

**Quick capture.** When the applicant sends a screenshot, job link or pasted posting and says “add”, use the [quick-capture protocol](daily-job-discovery.md#3-the-next-time-you-see-a-job-just-screenshot-it-and-say-add). Extract each selected role, find the exact official posting, deduplicate, and save it into the existing tracker using the current schema and the validation rules below. Explicitly selected roles may be captured even below the automatic discovery threshold; flag gaps. Preserve existing application status/history. If verification fails, flag it in Notes and leave Job URL blank. Report which records were actually saved and which need review; if tracker access is missing give import-ready rows, not a false success. Stop after capture; no tailoring, form filling or submission unless separately requested.

Identify the applicant's approved experience library, original résumé templates, job tracker, private file storage and browser/autofill capabilities. Reuse an existing `cv` or experience-capture skill if available rather than creating competing records.

If the library does not exist, collect the applicant's résumé variants, choose an editable master and inventory verified achievements by role with source references. Flag disagreements rather than choosing silently. Save the initial record, then ask concise grouped questions about missing work, outcomes, tools and scope. Maintain an additions-only history of confirmed facts and corrections. For an add-experience request, update the library and report the change without initiating an application.

A PDF can supply evidence and can be uploaded, but is not an editable Word template. Inspect editable templates for layout constraints; use the applicant's preferred Word or Markdown/CSS format. If editing would break the layout, supply replacement text instead.

## 2. Validate the opportunity

**Official employer-site-first search and posting gate (required).** Search company careers pages or their officially linked recruiting portals directly in every manual or scheduled job search. Third-party boards are for discovery only. Before sharing a link or adding a job to the tracker, deduplicate by company, title, location and requisition, then find the exact posting on the employer's careers site or its officially linked application portal. Never substitute a careers homepage or a guessed URL; if the exact posting cannot be verified, say so and exclude it from automatic discovery; only explicitly user-requested capture may create a flagged pending-verification record with Job URL empty. A careers search page may be shared separately if labeled as a search. Distinguish "official listing visible" from "application form verified".

**Freshness.** Mark postings older than 21 days, or confirmed closed, as Stale and keep their history. Flag unknown posting dates rather than presenting the job as active.

Read the actual description and official employer posting. Record company, role, requisition ID if available, location, URL, advertised compensation/currency, deadline and date checked. Do not tailor from the title alone. If the description cannot be accessed, request the text. If the official posting is confirmed closed, record Stale and stop; suggest alternatives only if useful. If status cannot be verified, record Unknown rather than claiming it is open.

Compare essential and preferred qualifications with evidence in the library. Separate demonstrated matches, transferable experience and gaps. Flag location, travel, work authorization and sponsorship requirements for applicant confirmation. A fit score, if requested, is a transparent judgment of evidence match, not a probability of being hired. If the existing tracker calls a qualitative match field Odds, explain that the label is a heuristic, not a calibrated hiring probability.

Check the tracker for duplicate applications and prior contact. Add or update the record without overwriting existing notes: Job URL, Date Posted, salary range and currency, requisition, verification date and evidence in Notes, fit and work-authorization assessment. Verify the saved update and report missing links, stale records and uncertainties. Stop if the applicant has already applied unless explicitly asked to update the record.

## 3. Prepare a tailored application packet

**Offer tailoring.** Whenever a posting comes up, ask whether the applicant wants a tailored résumé for this role before using an approved résumé as-is.

**Résumé alignment gate.** At the start of every application, open the applicant's current approved résumé files (not older drafts) and compare them with the actual job description: required and preferred qualifications, tools, seniority, education and keywords. Separate explicit evidence, transferable experience and genuine gaps. Record in the tracker the file used, key matches, gaps and the decision: Use as-is, Tailor or Blocked. If the file or description cannot be read, stop and flag it.

**Apply the [résumé tailoring rules](resume-templates/tailoring-rules.md) on every build.** Read the current Master Application Profile and the exact posting before writing; stop if either is unavailable. Select the closest approved résumé variant. Map each change to a verified fact. Keep experience in reverse chronological order, selecting and rewording relevant bullets rather than reordering jobs. Use a concise role-specific headline, focused summary if present and compact skill groups. Use exact posting keywords only when supported by evidence, ideally in Skills and Summary or a bullet. Check keyword coverage in the exported PDF and report matched vs missing. Preserve titles, dates, education, and the applicant's voice.

For a Word master, preserve the original structure and formatting by editing a copy. Inspect the replaceable text blocks and their original lengths. As a conservative template-fit rule, keep each replacement no longer than its original block and preserve block counts and styles. Do not add an absent summary without permission. If safe editing is impossible, return clearly labeled replacements. For Markdown/CSS, preserve the selected template and inspect the exported output. **Exactly one page by default for industry résumés.** Aim to fill roughly 92% of page height with relevant verified evidence if available; don't pad. If it spills, remove the least relevant content before shrinking text; keep body type at approximately 9 pt or larger. Two well-filled pages require a justified role/market exception and applicant approval; academic CVs can be longer. Count pages after export and do not claim exact pagination without a reliable render.

Check the saved output against the mandatory [final checklist](resume-templates/tailoring-rules.md#4-mandatory-final-checks): actual page count, visual render of every page, meaningful fill, template, reverse chronology, factual provenance, clickable links, text extraction/reading order, exact keyword coverage and file size (<5 MB or employer limit). Fix errors or report the exact limitation. Give the applicant the headline, short change summary, keyword matches/missing terms, reworded bullets to confirm, and honest gap list.

Draft a cover letter when useful or required: under 250 words by default, with a specific reason for interest, two substantiated examples and a brief acknowledgment of a material gap if relevant. Do not invent motivation; ask for it if needed.

Save the packet in a private per-opportunity folder, e.g. `Applications/Company - Role/`. Use descriptive filenames for the tailored PDF, editable source when available, and cover letter. Save the job description and answer notes where useful. Do not modify master files. Update the tracker with the packet locations and cover-letter text if the tracker supports it.

## 4. Fill the application

Read the Master Application Profile before filling any form and use only confirmed fields.

Ask the applicant to choose an application method; none is mandatory. Present [the available options](README.md#choose-your-application-tools): manual review and entry, Simplify Copilot, Applyify (search/document tools only if it cannot preserve manual submission), or Career-Ops. Offer the experimental JobApply interest link, not code or an available download. Explain that third-party features, fees and privacy terms may change; never transmit the master profile or enable auto-submit without the applicant's decision. This workflow always requires the applicant to submit; disable any automatic submission setting or choose another method. Keep Notion as the source of truth and reconcile any external tracker only after confirmation. When no browser is available, deliver a field-by-field answer sheet instead.

Open the verified application and proceed through editable pages using the selected résumé and explicitly confirmed applicant answers. Ask the applicant to perform login, account creation, CAPTCHA and any credential entry. Leave consent, attestations, signatures, demographic and equal-opportunity questions for the applicant.

Collect unclear questions in one concise message where feasible: salary, start date, notice period, relocation, authorization, sponsorship, motivation and other facts not established by approved records. Wait for confirmation before completing those fields. Preserve exact questions and choices; never guess or infer sensitive answers. If file upload is unsupported, identify the correct file and ask the applicant to attach it.

Avoid controls that transmit the application or trigger irreversible actions. Stop at the final editable review page, or at the last safe point if there is no separate review page.

## 5. Human review and submission gate

Return a handoff with:
- Role, employer, official posting and application link.
- Fit evidence and gaps; résumé and cover letter used.
- What was filled, what remains blank, and which questions require applicant attention.
- Review-page link or redacted screenshot if available.
- Keep the card in To Apply and record review readiness or blockers in Next Action.

The applicant checks contact information, employment chronology, titles, attachments, work authorization, sponsorship, compensation, availability and every declaration. They read the résumé and cover letter before sending. Only the applicant clicks the final submission control. Do not send an application even if the applicant asks the skill to proceed automatically.

## 6. Record the outcome and follow up

After the applicant explicitly confirms submission or provides reliable confirmation evidence, set Applied and record the actual submission date. Do not treat the current date as the submission date when confirmation comes later. Record confirmation/reference ID if available. If submission is not confirmed, keep To Apply and record what is pending.

On confirmed submission, set Next Action (for example: identify the recruiter, hiring manager or an alumni contact) with outreach due within two calendar days, and leave Action Done unchecked.

**Company networking page.** After the first confirmed application to an employer, create or reuse one page for that company under G · Company networking. Link each role to it, and keep contacts, dated outreach, one shared draft and the next check together there. One message may cover several roles; record which roles it covered. Use To Network for a planned message and Networked once it is sent. Record the actual contact date and keep the next follow-up due date separately. Use one company card per active employer.

**Find relevant people.** Use the [networking playbook](networking.md). Prioritize recent public LinkedIn posts sharing the actual opening or explicitly hiring for the team, hiring managers when confirmed, alumni (especially people from the applicant's alma mater in the same or related roles), similar-role employees and relevant recruiters. Check current title, post date, role/team fit, and a source link; distinguish a confirmed hiring manager from a possible lead. Use genuine mutual connections to seek a warm intro where possible, but encourage respectful cold outreach if no warm route exists. Pre-application informational networking can be recorded in company notes without marking a role applied or moving it to To Network.

Draft a short personalized follow-up for an appropriate recruiter, hiring manager or team member when requested. Use the person's specific post, connection or relevant work as the opening, one verified achievement tailored to the role, and a brief direct ask; offer a subject line and channel-specific drafts. Make it easy to reply, avoid invented familiarity, generic mass messaging or unverified private email addresses. Check for replies after two days; do not treat that check as an instruction to send repeated reminders. Allow roughly a working week for a polite nudge unless context calls for something else. Respect opt-outs. Keep it grounded in the posting and the applicant's real qualifications. Do not send outreach without separate authorization. Record Last Contacted from a confirmed exchange or completed interview. After sending, set the next check two days later unless a different date was agreed. When a task is done, check Action Done; when a new action is due, replace Next Action and its date and uncheck it. Keep outcomes in Notes and avoid duplicates.

**Optional timing and outreach experiment.** Personalized professional email may be more effective than LinkedIn alone. Prefer publicly listed work addresses; clearly label inferred addresses as unverified. Test Sunday evening applications and Monday or Friday morning outreach; compare response rates by channel and day. These are hypotheses, not requirements; do not delay timely applications or follow-ups. Never send without authorization.

**Application Board.** The Application Board shows due dates for To Apply, To Network and To Interview. Applied, Networked and Interviewed show the last confirmed contact date. Applied uses the submission date until another contact is recorded. For a confirmed interview, set To Interview and enter the scheduled date and time. Move to Interviewed when attendance is confirmed and record the contact date. Keep unknown dates blank. Preserve closed outcomes in All applications. For setup or rebuilding the board, use the [tracker schema](notion-template/tracker-schema.md); the GitHub schema matches the current public starter design; fetch actual properties and saved views before editing any existing workspace, preserving rows and options.

**To Do view.** Shows To Apply, To Network, To Interview and legacy Not Applied, plus Applied, Networked, Interviewed or Offer records with a Next Action and Action Done unchecked. Rejected, Stale, Skipped and Apply at Your Own Risk never appear; keep closed records rather than deleting them. A date property alone is not a notification: set a native reminder where supported, or say it could not be set. Whenever asked about jobs, review pending and overdue actions first.

Capture confirmed corrections to experience records and approved recurring workflow preferences. Add a concise change-log entry for meaningful skill changes; keep private applicant data out of public skill updates.

## Completion checklist

- [ ] Profile and Search preferences read; open questions asked once and saved back.
- [ ] Exact official posting verified; freshness, posting status and duplicate check recorded.
- [ ] Tailoring offered; résumé alignment decision recorded.
- [ ] Qualifications mapped to evidence; gaps and critical questions flagged.
- [ ] Tailored materials saved separately from originals and checked: actual one-page PDF (unless approved exception), reverse chronology, meaningful fill, keyword report, render, text extraction and file size.
- [ ] Form prepared or manual answer sheet delivered; no application submitted by the agent.
- [ ] Applicant receives review handoff and unresolved questions.
- [ ] Tracker reflects actual state; Applied only after confirmed submission.
- [ ] Next action set (outreach within two days) and company networking page linked.

## Example invocation

Use the job-application skill for this posting: [job URL]. Use my approved résumé and experience library, prepare the packet, fill the application where possible, and leave it ready for my review. Do not submit.

## Changelog

- 1.7.1 (2026-12-16): Made direct employer-careers-site search and official job-detail verification mandatory for all discovery runs; third-party results are leads only, with unverified jobs excluded from automatic shortlists and employer-site coverage reported.

- 1.7.0 (2026-12-16): Adapted the personal tailored-résumé quality rules into a public, one-page-first workflow with reverse chronology, fill checks, evidence-backed keyword checks, and mandatory PDF validation.

- 1.6.2 (2026-12-16): Added PDF résumé examples and an explicit interview opt-in for daily discovery that reads the current Master Application Profile every run.

- 1.6.1 (2026-12-16): Expanded the conversational intake to identify preferred work, role scope, career priorities and compensation; confirm a ranked role shortlist and carry preferences into discovery.

- 1.6.0 (2026-12-16): Added daily discovery options, a reusable scheduled chatbot prompt, and screenshot/link shorthand capture into the applicant's tracker.

- 1.5.1 (2026-12-16): Included a self-contained worked résumé in Markdown and editable HTML/print CSS for direct agent use.

- 1.5.0 (2026-12-16): Added résumé template choices with three original Markdown starters and a targeted networking and outreach playbook.

- 1.4.0 (2026-12-16): Self-contained GitHub-only starter, synchronized tracker stages, views and filters, with country-neutral authorization intake.

- 1.3.0 (2026-12-16): Added voice-first impact interview, confirmed master profile, portfolio evidence intake, and optional application tool selection.

- 1.2.0 (2026-12-01): Added six board stages, interview transitions and stage-specific dates.

- 1.1.1 (2026-11-30): Added optional email outreach and timing experiments.

- 1.1.0 (2026-11-30): Added Notion starter workspace, profile and search intake, official-posting verification with 21-day freshness, résumé alignment gate, company networking pages, two-day follow-ups and To Do rules.
- 1.0.0: Initial public edition.

## Sources and attribution

This original workflow combines the user's Dispatch application process with general methods from Big Picture Club's two free guides. It adapts their evidence-library and human-review principles; it does not reproduce their prompts or redistribute the guides.

- [Never Update Your Resume Again — Big Picture Club](https://cdn.beacons.ai/user_content/8OgHEJVm08gVFr2aJyGPR5w20AH3/store_files/2ace6517-a35e-4c28-97e8-faf21951620c__42f62742-2f59-4f97-a6dc-b4c8120c759f.pdf?t=1794226247622)
- [Let AI fill out your job applications — Big Picture Club](https://cdn.beacons.ai/user_content/8OgHEJVm08gVFr2aJyGPR5w20AH3/store_files/5cf389f8-3b39-4b99-a742-d3f3f7de83d7__0a6b24e7-df01-46be-905c-e258a334fa42.pdf?t=1794427896980)

The repository license covers this original skill, not the linked third-party guides. No affiliation or endorsement is implied.
