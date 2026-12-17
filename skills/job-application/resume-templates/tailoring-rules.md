# Build a tailored résumé: one-page standard

These are operational rules for the chatbot, not merely design suggestions. Use them for every new job-specific résumé and ask the applicant to review it before submission.

## 1. Read the right sources

1. Read the applicant's current **Master Application Profile**, including the full verified experience library, before writing anything. If it cannot be read, stop and ask for access or confirmed facts. Never use an old fallback snapshot silently.
2. Open the applicant's latest approved résumé(s) and editable template. Do not submit an archived draft. If approved facts conflict with current profile facts, flag the conflict and ask; preserve confirmed corrections.
3. Read the exact official job description. Extract required and preferred qualifications, role title, location/work arrangement, named tools, methods and credentials. If the posting is inaccessible, request the text instead of tailoring from the title alone.
4. Compare those requirements with the profile; separate demonstrated experience, transferable skills and missing evidence.

## 2. Tailor the content

- Create a brief, truthful headline: professional identity + 3–5 role-relevant words, not a false job title.
- Where the chosen template uses a summary, write a focused 3–4 short sentences reflecting relevant impact and the posting's language. Keep skills compact (about four labeled rows or groups where appropriate).
- **Experience stays in reverse chronological order.** Tailor which roles and bullets to include, their wording and amount of space, not their chronology. Include older experience, internships, projects or volunteering when they strengthen the application. Consolidate related responsibilities under one employer where accurate; preserve actual titles, promotions and dates.
- Lead with the strongest verified accomplishment bullets within each role: action, scope/problem, approach and result. Use numbers only when confirmed; never fabricate metrics, credentials or tools.
- Use the exact wording of genuine job-description keywords when it fits naturally, ideally once in Skills and once in the Summary or a relevant bullet. Avoid keyword stuffing; never add unsupported terms. Record real gaps. Read each bullet aloud or review its phrasing so it sounds like the applicant.
- Tailor education, awards, projects and publications to the posting; use only confirmed credentials and links (DOI, repository or official project link where relevant). Include work eligibility only when relevant, confirmed and specifically approved by the applicant; never assume any nationality, credential, visa or sponsorship status.

## 3. Build and fit the PDF

- **Default: exactly one page for an industry résumé.** Use the applicant's chosen template and keep it consistent; do not redesign it without approval. A clean compact one-column layout is a useful default, with a clear name/headline, clickable email/professional links, summary if useful, labeled skills, reverse-chronological experience and relevant education/recognition.
- Suggested compact print settings (adapt to the chosen layout): Inter or another readable sans-serif, navy or neutral section headers with a thin rule, US Letter or A4 for the target country, about 0.32 in top/bottom and 0.5 in side margins, approximately 9.1–11 pt body type. Prefer larger readable text where it fits. Keep contact information as selectable text, even when clickable. Do not use a second color scheme or alternate layout unless chosen by the applicant.
- **Fill the page with useful evidence.** Aim for the last substantive text to reach roughly 92% of page height when enough verified relevant experience exists. For a short page, add relevant evidence from the full experience library or increase readable spacing/type; never invent claims, pad with irrelevant content, or distort the layout just to hit a number. A sparse early-career résumé is preferable to filler.
- If it spills, trim the least relevant bullets, redundant wording and optional sections before reducing font size. Do not shrink below approximately 9 pt or use unreadably tight margins.
- Go to **two well-filled pages only with a clear reason** (e.g., seniority, research, government, employer requirements or a market where longer résumés are expected) and applicant approval. Explain the exception; never ship an accidental or half-empty second page. Academic CVs are a separate format and may be longer.
- Export an editable source (Markdown/CSS, HTML, Word, etc.) and a selectable-text PDF, generally under 5 MB or the employer's stricter upload limit. Use a descriptive name such as `First_Last_Resume_Company_Role.pdf`. Keep original and tailored copies separate.

## 4. Mandatory final checks

Before handoff:

1. Verify the Master Application Profile was actually read and every claim is supported; preserve correct titles, dates, education and applicant-approved contact details.
2. Confirm the approved template and reverse-chronological experience. Test clickable email and professional links.
3. Count actual PDF pages (e.g., `pdfinfo resume.pdf`); it must be one page unless the exception was approved. Render every page and visually inspect it for readability, clipping, awkward breaks and meaningful page fill. If the tool cannot render, report the limitation; do not claim the PDF passed.
4. Check selectable-text extraction and reading order (e.g., `pdftotext resume.pdf -`). Search the extracted text for the exact confirmed keywords and compare matched vs missing; flag terms that were omitted deliberately or unsupported. No template or keyword test guarantees ATS success.
5. Check file size, spelling, links, dates and all sample placeholders. Save the approved PDF and editable source privately and record the filename/version, alignment and gaps in the application tracker.

The final handoff should be short: headline used, why it matches the posting, verified keywords matched/missing, real gaps, any reworded bullets or facts to confirm, and page count. The applicant reviews and submits personally.

## Example instruction

> Read my current Master Application Profile and this job description. Use my chosen résumé template and build a full, readable one-page tailored PDF. Keep my work history in reverse chronological order, use only verified accomplishments, check the actual rendered page count and keyword coverage, and show me any gaps or reworded bullets before I apply.
