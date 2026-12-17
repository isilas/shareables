---
name: portfolio-website-creation
description: Create or redesign evidence-grounded professional portfolio websites with searchable case studies, mobile responsiveness, accessible layouts, verified assets and deployment checks.
license: MIT
---

# Portfolio Website Creation

Version 1.2.0 — public edition.

## Purpose

Create or redesign a professional portfolio website that helps recruiters, clients and collaborators quickly understand the owner's expertise, achievements and project evidence. Also use for adding or refining portfolio case studies. This is not a general-purpose website development skill.

## 1. Start with an impact interview (always)

**Keep the conversation short and the implementation thorough.** Give the applicant a simple next step rather than exposing the technical checklist. Open with: “Let's start with what you’re proud of. You can speak in voice mode, dictate, or type. What 2–3 projects or accomplishments would you like people to know about?” Ask one or two prompts at a time. If a Master Application Profile exists, read it first, summarize useful stories and ask what to emphasize rather than repeating the entire job-application interview.

- Who should this site help you reach: recruiters, customers, collaborators, academic colleagues, or someone else? What expertise and career direction should they understand immediately?
- For each story: what problem existed, what did you personally contribute, what techniques/tools or decisions mattered, who benefited, and what changed? Ask for confirmed results; do not invent metrics. Capture collaborative contributions accurately.
- Which projects are worth showing first? What evidence is available, and which parts are allowed to be public?
- Do you have an existing website/repository, chosen résumé, professional links or preferred public contact method? If yes, reuse approved materials. Confirm the professional positioning, priorities, and public content scope. Never infer identity or disclose private job-search criteria.

Only after the confirmed interview, assemble a draft portfolio outline. You can work with partial evidence and return to missing pieces later.

## 2. Collect evidence in batches, choose a template and set direction

- Reuse confirmed experience and evidence from the [Job Application skill](../job-application/SKILL.md), when available. Do not require Notion or a complete résumé to start the portfolio. Keep the full [portfolio evidence index](evidence-index.md) in the applicant's private workspace.
- Say: “Send a headshot if you want one, along with project photos, screenshots, diagrams, demos, videos, documents, publications, awards, and public links. Upload them all at once or share more as you find them; I'll organize them.” For each item, record project, caption, date, ownership/credit, claim supported and approval to publish. Keep the original in private storage; make public-ready copies only after consent (remove EXIF/geolocation and unnecessary metadata). Give the applicant the choice to omit or redact unpublished, employer-confidential or personally identifying content. Don't require all pictures before starting; omit missing images rather than using fake evidence. Stock/concept imagery must be labeled and approved as illustration, not proof.
- Identify target audience, professional positioning, preferred aesthetic, existing site/repository, approved résumé, headshot, experience library, and project evidence. Ask only about material gaps.
- Use verified roles, dates, achievements, metrics, skills and public evidence; distinguish the owner's contribution from the team's work. Resolve conflicts or use neutral wording. Never invent claims or expose internal notes, private résumé variants or unapproved personal information.
- For a redesign, inspect the existing repository tree, pages, assets, shared CSS and JavaScript, deployment branch and history. For a new site, choose a simple maintainable stack, such as static HTML/CSS/JS on GitHub Pages when appropriate.
- Open the [template gallery](templates/), recommend two or three suitable options and let the applicant pick. Include the original no-build starter's Studio, Research and Gallery themes and licensed upstream templates when suitable. Use visual previews where available and explain the tradeoff in a sentence; adapt typography, colors, project layouts and sections to the user's preferences. Confirm design direction, then show a representative preview. Label mockups honestly. Respect upstream licenses and attribution; do not copy an unlicensed website's exact appearance.
- Explain the hosting in one sentence: “I'll set this up in your GitHub account using GitHub Pages; you'll have your own public website and can send more content anytime.” Confirm GitHub account/repository, visibility and public-use consent before publishing. The assistant does the setup, except account sign-in or actions it truly lacks permission to perform.

## 3. Design the portfolio structure

- Hero: professional positioning, optional high-resolution approved headshot, concise value proposition, clear calls to action (explore projects, approved résumé download, professional profile and contact).
- Highlight technical and leadership capabilities equally where supported. Include awards, publications and relevant institutional links only when relevant and confirmed; prioritize them according to the audience.
- Build searchable project cards with meaningful technical illustrations/photos, skill tags and direct links to case studies. Make the most relevant work prominent. Use stable figure identifiers when present.
- Each case study should communicate the problem, role, approach, technologies, outcomes and evidence. Use official sources and actual teaching/project repositories; caption conceptual images as concepts and credit photographs. Avoid claiming participation or authorship beyond the evidence.
- Keep a consistent design system across the homepage and all subpages: typography, colors, spacing, cards, navigation, imagery, focus styles and motion. Favor shared CSS and accessible semantic HTML.

## 4. Mobile responsiveness — mandatory before release

- Add viewport metadata, fluid sizing, responsive typography, minmax(0,1fr) grid tracks and responsive images. Do not hide overflow to mask layout defects.
- Collapse long navigation into a keyboard-operable hamburger menu or native disclosure. Use readable controls and approximately 44px touch targets where feasible.
- On the portfolio, prioritize an approved headshot above the headline on phones when present, compact CTA layout, single-column cards, a skill-filter dropdown instead of a large tag cloud, and collapsible awards. Keep desktop tags and navigation visible; synchronize search and filter states.
- Test actual browser rendering at 320×480, 360×800, 390×844, 768×1024 and 1440×900, adapting to the audience. Scroll the whole page and verify no horizontal overflow, clipped images, overlapping text or hidden controls. Check menu, search/reset, disclosure, links, résumé download, keyboard focus and reduced-motion preference. Recheck desktop after mobile changes.
- If browser access is unavailable, perform available static checks and explicitly report untested browser behavior. Do not claim visual QA passed.

## 5. Prepare evidence and assets

- Preserve original-resolution approved headshots and project images privately; generate optimized web-ready copies with correct crops, meaningful alt text, clear captions and metadata stripped where appropriate. Use responsive images and avoid huge downloads. Prefer actual repository-hosted assets with verified public reuse rights.
- Use the exact approved résumé PDF. Verify the binary was uploaded, filename, path and download behavior; never report a file as uploaded unless confirmed. If transfer is unavailable, give an exact upload destination, retain an image fallback or hide the download CTA until the file is deployed.
- Link publications to verified records, awards to official announcements and project resources to their actual pages. Keep internal claim sources in the private experience library, not the public repository. Removing files from current HEAD does not erase public Git history.

## 6. Build, test and publish on GitHub Pages

Follow the detailed [GitHub Pages implementation and release guide](github-pages.md). Default to applicant-owned GitHub Pages, not a repository under the author's account. Prefer a simple static site with `index.html`, local styles and JavaScript, relative image/page links and `.nojekyll` if no build step is needed. For new repositories, use `USERNAME.github.io` or a separate project repo if the user's homepage is taken. Never overwrite an existing site without explicit agreement. Explain that Pages is public-facing and GitHub Free normally requires a public repository.

- Use the authenticated GitHub connector, approved CLI or browser to create/configure the applicant's repository and commit the approved files. If repo creation or Pages settings aren't exposed by the connector, try the authorized browser or CLI; if still blocked, give the user only the precise one-time action and then resume. Confirm permission to publish public content/repository, including images and résumé, before the public commit. Do not ask for tokens or credentials in chat. Preview privately before publishing.
- Read the latest remote HEAD before editing. Preserve unrelated content and use atomic commits for related changes where possible. Check HTML structure, JS syntax, assets, links, filters, accessibility and privacy. Run the mobile checklist above.
- Follow the target repository's authorization rules. For routine edits, commit directly to main only when the owner has explicitly authorized that workflow; otherwise use a review branch. Preserve history and use descriptive commit messages. Use a review branch for unapproved redesigns or high-risk changes. Never force-push or rewrite history without separate approval.
- Configure repository Settings → Pages to publish the agreed branch/root or /docs, or the documented GitHub Actions workflow for build-based templates. Inspect deployment status and logs. Confirm remote commit SHA and branch, then open the actual deployed site and verify representative pages, images, links, search and any résumé download. Report its confirmed URL; don't invent one or confuse a GitHub repo with a live website. Check stale styles/assets with versioned references where needed. If deployment/browser checks cannot be completed, report that clearly. Roll back using a revert commit when necessary.

## 7. Maintain the portfolio incrementally and learn

When the applicant later sends more photos, videos, documents or stories, accept any batch size. Match incoming evidence to existing projects, ask only about missing context/credit/public permission, update the private evidence index, revise or add the case study and card, and re-run the relevant QA and publishing steps. Preserve existing URLs and content; don't create another repository or repeat onboarding. The applicant can say “add this to my portfolio” and attach/upload evidence. Never publish new private content solely because it was uploaded.

- Update the owner's designated experience library with confirmed new facts where appropriate; log meaningful changes, commit links, actual validation and remaining issues in the chosen changelog.
- Capture explicit user corrections as reusable improvements, distinguish one-off design choices from enduring preferences, and obtain approval before major skill changes. Keep private records and raw transcripts out of public repositories.
- Be concise in user-facing replies: ask the next useful question, show a preview or 2–3 design choices, and at completion provide the live URL, repository link, key changes and any actual blockers. Keep the detailed implementation/QA log in the owner's private records or change log rather than a long chat explanation.

## Reference implementation

[Engineering portfolio](https://isilas.github.io/) — a paper-grid, blue-ink engineering sketchpad with layered technical SVG illustrations, searchable projects, and a responsive layout. Treat this as inspiration, not a mandatory aesthetic. The original project was statically checked; full live browser QA was not confirmed.
