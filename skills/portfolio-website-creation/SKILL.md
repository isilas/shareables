---
name: portfolio-website-creation
description: Create or redesign evidence-grounded professional portfolio websites with searchable case studies, mobile responsiveness, accessible layouts, verified assets and deployment checks.
license: MIT
---

# Portfolio Website Creation

Version 1.1.0 — public edition.

## Purpose

Create or redesign a professional portfolio website that helps recruiters, clients and collaborators quickly understand the owner's expertise, achievements and project evidence. Also use for adding or refining portfolio case studies. This is not a general-purpose website development skill.

## 1. Gather verified content and set direction

- Start by checking for an existing Master Application Profile and impact stories from the [Job Application skill](../job-application/SKILL.md). If there is no useful profile, recommend a short voice-mode or dictation interview (text is fine). Ask about their proudest projects, the problem, their personal contribution, techniques, leadership, measurable outcomes and proof; confirm a summary before treating it as a factual source. Ask one or two questions at a time.
- Request an optional professional headshot and actual project photographs, screenshots, figures, diagrams, demos, reports and links. For each, record the caption, ownership/credit, the claim it supports and public-use permission. Keep unpublished/confidential evidence private; give the user the choice to omit or redact it.
- Identify target audience, professional positioning, preferred aesthetic, existing site/repository, approved résumé, headshot, experience library, and project evidence. Ask only about material gaps.
- Use verified roles, dates, achievements, metrics, skills and public evidence; distinguish the owner's contribution from the team's work. Resolve conflicts or use neutral wording. Never invent claims or expose internal notes, private résumé variants or unapproved personal information.
- For a redesign, inspect the existing repository tree, pages, assets, shared CSS and JavaScript, deployment branch and history. For a new site, choose a simple maintainable stack, such as static HTML/CSS/JS on GitHub Pages when appropriate.
- Establish the visual direction and show a representative preview for meaningful redesigns. Label mockups honestly.

## 2. Design the portfolio structure

- Hero: professional positioning, high-resolution approved headshot, concise value proposition, clear calls to action (explore projects, approved résumé download, professional profile and contact).
- Highlight technical and leadership capabilities equally where supported. Include awards, publications and relevant institutional links.
- Build searchable project cards with meaningful technical illustrations/photos, skill tags and direct links to case studies. Make the most relevant work prominent. Use stable figure identifiers when present.
- Each case study should communicate the problem, role, approach, technologies, outcomes and evidence. Use official sources and actual teaching/project repositories; caption conceptual images as concepts and credit photographs. Avoid claiming participation or authorship beyond the evidence.
- Keep a consistent design system across the homepage and all subpages: typography, colors, spacing, cards, navigation, imagery, focus styles and motion. Favor shared CSS and accessible semantic HTML.

## 3. Mobile responsiveness — mandatory before release

- Add viewport metadata, fluid sizing, responsive typography, minmax(0,1fr) grid tracks and responsive images. Do not hide overflow to mask layout defects.
- Collapse long navigation into a keyboard-operable hamburger menu or native disclosure. Use readable controls and approximately 44px touch targets where feasible.
- On the portfolio, prioritize the headshot above the headline on phones, compact CTA layout, single-column cards, a skill-filter dropdown instead of a large tag cloud, and collapsible awards. Keep desktop tags and navigation visible; synchronize search and filter states.
- Test actual browser rendering at 320×480, 360×800, 390×844, 768×1024 and 1440×900, adapting to the audience. Scroll the whole page and verify no horizontal overflow, clipped images, overlapping text or hidden controls. Check menu, search/reset, disclosure, links, résumé download, keyboard focus and reduced-motion preference. Recheck desktop after mobile changes.
- If browser access is unavailable, perform available static checks and explicitly report untested browser behavior. Do not claim visual QA passed.

## 4. Prepare evidence and assets

- Use original-resolution approved headshots and relevant project images; preserve quality and correct crop. Prefer actual repository-hosted assets with verified public reuse rights.
- Use the exact approved résumé PDF. Verify the binary was uploaded, filename, path and download behavior; never report a file as uploaded unless confirmed. If transfer is unavailable, give an exact upload destination, retain an image fallback or hide the download CTA until the file is deployed.
- Link publications to verified records, awards to official announcements and project resources to their actual pages. Keep internal claim sources in the private experience library, not the public repository. Removing files from current HEAD does not erase public Git history.

## 5. Build, test and publish

- Read the latest remote HEAD before editing. Preserve unrelated content and use atomic commits for related changes where possible. Check HTML structure, JS syntax, assets, links, filters, accessibility and privacy. Run the mobile checklist above.
- Follow the target repository's authorization rules. For routine edits, commit directly to main only when the owner has explicitly authorized that workflow; otherwise use a review branch. Preserve history and use descriptive commit messages. Use a review branch for unapproved redesigns or high-risk changes. Never force-push or rewrite history without separate approval.
- Confirm remote commit SHA and branch, then verify the deployed site and representative pages. Check stale styles/assets with versioned references where needed. If deployment/browser checks cannot be completed, report that clearly. Roll back using a revert commit when necessary.

## 6. Record and learn

- Update the owner's designated experience library with confirmed new facts where appropriate; log meaningful changes, commit links, actual validation and remaining issues in the chosen changelog.
- Capture explicit user corrections as reusable improvements, distinguish one-off design choices from enduring preferences, and obtain approval before major skill changes. Keep private records and raw transcripts out of public repositories.
- Report the delivered site, commit, actual test results, and blockers.

## Reference implementation

[Engineering portfolio](https://isilas.github.io/) — a paper-grid, blue-ink engineering sketchpad with layered technical SVG illustrations, searchable projects, and a responsive layout. Treat this as inspiration, not a mandatory aesthetic. The original project was statically checked; full live browser QA was not confirmed.
