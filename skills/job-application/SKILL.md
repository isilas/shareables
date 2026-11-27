---
name: job-application
description: Prepare and tailor truthful job applications from verified experience, fill forms with human review, track outcomes, and never submit on the applicant's behalf.
license: MIT
---

# Job Application

Version 1.0.0

Prepare a truthful, targeted job application using an existing experience library, a résumé template, the actual job description and a user-controlled application tracker. Use when asked to apply, prepare, tailor, or tee up a specific job. The deliverable is a review-ready application, not an automatic submission.

## Non-negotiable rules

- The applicant submits personally. Never activate a control that sends an application, accepts a declaration, or commits the applicant to a statement. Opening a posting or navigating to an editable form is fine; if the effect of a button is unclear, stop.
- Use confirmed applicant facts only. Never infer immigration status, sponsorship needs, salary expectations, availability, protected characteristics, eligibility or credentials. Do not inflate responsibilities or invent numbers.
- Keep private applicant data out of public repositories, shared logs and unauthorized services. Respect site access controls, rate limits and platform terms. Do not bypass CAPTCHA or login.
- Do not indiscriminately mass-apply. Process one selected opportunity at a time; a queue is acceptable, but each application requires its own review.
- Record what was actually completed. Preparing or saving a form is not applying.

## 1. Establish the workspace (once)

Identify the applicant's approved experience library, original résumé templates, job tracker, private file storage and browser/autofill capabilities. Reuse an existing `cv` or experience-capture skill if available rather than creating competing records.

If the library does not exist, collect the applicant's résumé variants, choose an editable master and inventory verified achievements by role with source references. Flag disagreements rather than choosing silently. Save the initial record, then ask concise grouped questions about missing work, outcomes, tools and scope. Maintain an additions-only history of confirmed facts and corrections. For an add-experience request, update the library and report the change without initiating an application.

A PDF can supply evidence and can be uploaded, but is not an editable Word template. Inspect editable templates for layout constraints; use the applicant's preferred Word or Markdown/CSS format. If editing would break the layout, supply replacement text instead.

## 2. Validate the opportunity

Read the actual description and official employer posting. Record company, role, requisition ID if available, location, URL, advertised compensation/currency, deadline and date checked. Do not tailor from the title alone. If the description cannot be accessed, request the text. If the official posting is confirmed closed, record Stale and stop; suggest alternatives only if useful. If status cannot be verified, record Unknown rather than claiming it is open.

Compare essential and preferred qualifications with evidence in the library. Separate demonstrated matches, transferable experience and gaps. Flag location, travel, work authorization and sponsorship requirements for applicant confirmation. A fit score, if requested, is a transparent judgment of evidence match, not a probability of being hired.

Check the tracker for duplicate applications and prior contact. Add or update the record without overwriting existing notes. Stop if the applicant has already applied unless explicitly asked to update the record.

## 3. Prepare a tailored application packet

Select the closest approved résumé variant. Map each proposed change to an existing verified fact. Prioritize the most relevant skills and accomplishments; adjust the headline and summary if present, preserve employer names, employment dates and factual titles. Avoid keyword stuffing.

For a Word master, preserve the original structure and formatting by editing a copy. Inspect the replaceable text blocks and their original lengths. As a conservative template-fit rule, keep each replacement no longer than its original block and preserve block counts and styles. Do not add an absent summary without permission. If safe editing is impossible, return clearly labeled replacements. For Markdown/CSS, preserve the selected template and inspect the exported output. The default target is a concise 1–2-page résumé when compatible with the template; do not claim exact pagination without a reliable render.

Check the saved output for factual provenance, dates, titles, formatting, text extraction, readability and relevant keywords. Fix errors or report the exact limitation. Give the applicant a short change summary and honest gap list.

Draft a cover letter when useful or required: under 250 words by default, with a specific reason for interest, two substantiated examples and a brief acknowledgment of a material gap if relevant. Do not invent motivation; ask for it if needed.

Save the packet in a private per-opportunity folder, e.g. `Applications/Company - Role/`. Use descriptive filenames for the tailored PDF, editable source when available, and cover letter. Save the job description and answer notes where useful. Do not modify master files. Update the tracker with the packet locations and cover-letter text if the tracker supports it.

## 4. Fill the application

Use the applicant-authorized browser or autofill method, such as a standard-form autofill extension or a browser-capable AI assistant. Tool availability and pricing vary; do not assume a specific product can operate the browser. When no browser is available, deliver a field-by-field answer sheet instead.

Open the verified application and proceed through editable pages using the selected résumé and explicitly confirmed applicant answers. Ask the applicant to perform login, account creation, CAPTCHA and any credential entry. Leave consent, attestations, signatures, demographic and equal-opportunity questions for the applicant.

Collect unclear questions in one concise message where feasible: salary, start date, notice period, relocation, authorization, sponsorship, motivation and other facts not established by approved records. Wait for confirmation before completing those fields. Preserve exact questions and choices; never guess or infer sensitive answers. If file upload is unsupported, identify the correct file and ask the applicant to attach it.

Avoid controls that transmit the application or trigger irreversible actions. Stop at the final editable review page, or at the last safe point if there is no separate review page.

## 5. Human review and submission gate

Return a handoff with:
- Role, employer, official posting and application link.
- Fit evidence and gaps; résumé and cover letter used.
- What was filled, what remains blank, and which questions require applicant attention.
- Review-page link or redacted screenshot if available.
- Tracker status: Ready for review, Blocked, or another accurate equivalent.

The applicant checks contact information, employment chronology, titles, attachments, work authorization, sponsorship, compensation, availability and every declaration. They read the résumé and cover letter before sending. Only the applicant clicks the final submission control. Do not send an application even if the applicant asks the skill to proceed automatically.

## 6. Record the outcome and follow up

After the applicant explicitly confirms submission or provides reliable confirmation evidence, set Applied and record the actual submission date. Do not treat the current date as the submission date when confirmation comes later. Record confirmation/reference ID if available. If submission is not confirmed, retain Ready for review or Blocked.

Draft a short personalized follow-up for an appropriate recruiter, hiring manager or team member when requested. Keep it grounded in the posting and the applicant's real qualifications. Do not send outreach without separate authorization. Add follow-up dates and outcomes to the private tracker, and avoid duplicates.

Capture confirmed corrections to experience records and approved recurring workflow preferences. Add a concise change-log entry for meaningful skill changes; keep private applicant data out of public skill updates.

## Completion checklist

- [ ] Actual job description reviewed; posting status and duplicate check recorded.
- [ ] Qualifications mapped to evidence; gaps and critical questions flagged.
- [ ] Tailored materials saved separately from originals and checked.
- [ ] Form prepared or manual answer sheet delivered; no application submitted by the agent.
- [ ] Applicant receives review handoff and unresolved questions.
- [ ] Tracker reflects actual state; Applied only after confirmed submission.

## Example invocation

Use the job-application skill for this posting: [job URL]. Use my approved résumé and experience library, prepare the packet, fill the application where possible, and leave it ready for my review. Do not submit.

## Sources and attribution

This original workflow combines the user's Dispatch application process with general methods from Big Picture Club's two free guides. It adapts their evidence-library and human-review principles; it does not reproduce their prompts or redistribute the guides.

- [Never Update Your Resume Again — Big Picture Club](https://cdn.beacons.ai/user_content/8OgHEJVm08gVFr2aJyGPR5w20AH3/store_files/2ace6517-a35e-4c28-97e8-faf21951620c__42f62742-2f59-4f97-a6dc-b4c8120c759f.pdf?t=1794226247622)
- [Let AI fill out your job applications — Big Picture Club](https://cdn.beacons.ai/user_content/8OgHEJVm08gVFr2aJyGPR5w20AH3/store_files/5cf389f8-3b39-4b99-a742-d3f3f7de83d7__0a6b24e7-df01-46be-905c-e258a334fa42.pdf?t=1794427896980)

The repository license covers this original skill, not the linked third-party guides. No affiliation or endorsement is implied.
