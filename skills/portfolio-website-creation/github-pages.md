# GitHub Pages implementation and release guide

Use the applicant's own GitHub account. Explain briefly that GitHub stores the source code and GitHub Pages publishes the site. On GitHub Free, a Pages repository is normally public; a public-facing Pages site can remain public even when a paid plan permits a private source repository. Do not commit private information even temporarily. The applicant must approve the publication scope, repository and selected public content.

Official references: [Create a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site), [configure publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## 1. Set up the applicant's repository

- Use the authenticated GitHub connection, approved GitHub CLI or browser. Check the account identity and permissions. Never ask the applicant to paste tokens or passwords into chat; let them sign in through the normal interface when needed.
- Ask whether there is already a website. Inspect the existing repository, current branch, deployment source, custom domain, history and content before editing. For a new personal site, prefer `USERNAME.github.io` (expected URL `https://USERNAME.github.io/`); if occupied or the user wants a separate site, use a repository such as `portfolio` (expected URL `https://USERNAME.github.io/portfolio/`). Ask before replacing any existing live site.
- Choose the simplest compatible stack. For the included starter or static template, use plain HTML/CSS/JS without a build step. For a Jekyll template or framework, follow its upstream build and deployment docs; don't assume a source-only framework repository works as static output.
- Prepare files locally or in a private review workspace before uploading. Get approval for what will be published before pushing to a public repository, including public preview branches. Use only approved assets and content; never commit raw profile data, private PDFs, notes, tokens or confidential material. Remove EXIF geolocation and other unnecessary metadata from public images.
- Create the repository if the authenticated tools support it and the applicant approves. If they cannot, navigate them to GitHub's new-repository screen or give the exact required one-time action: repository name, visibility, and whether to initialize. Resume setup afterward; don't delegate routine code editing to the applicant.
- Copy the selected template into the repository, not into the author's Shareables repo. For static Pages, put `index.html` at the selected publishing root and include a `.nojekyll` file if no Jekyll processing is needed. Use relative paths such as `./assets/projects/example.webp` to support both user and project sites.

## 2. Organize deployable content

Suggested static layout:

```
index.html
styles.css
script.js
.nojekyll
assets/
  headshot.webp
  resume.pdf
  projects/
    project-slug/
      cover.webp
      detail-01.webp
projects/
  project-slug.html
README.md
```

Only create paths for assets that actually exist. A portrait and résumé are optional. Keep a private evidence index outside the public repository (asset source, claim supported, consent, caption, credit, public filename). Use short stable slugs; preserve existing links. If assets cannot be transferred, don't claim they were uploaded; use a real approved fallback or omit the affected section, and specify the exact missing destination only if needed.

For code generated from applicant text, escape HTML and URL attributes; avoid interpolating untrusted text into scripts. Use relative URLs and meaningful alt text. Keep contact links optional; static GitHub Pages cannot run server-side forms. Use an approved public email/professional profile link instead, or separately authorize a suitable external form service.

## 3. Build, review and enable publishing

- Customize and preview the chosen template privately. Test with the actual approved content; remove example facts, placeholder links, unapproved images and dead buttons. Show the applicant a representative preview; confirm source visibility and permission to publish before any public commit. A preview of fictional demo content is not permission to publish personal information.
- For a new static site, commit the approved files on `main` (or agreed branch) atomically. For an existing site, use a private local preview and review branch where appropriate, remembering public branches are also visible. Preserve unrelated pages, deployment settings and custom domains.
- Configure **Settings → Pages → Build and deployment → Source: Deploy from a branch → main → / (root) → Save** (or `/docs` when the built files are there). If the chosen template requires GitHub Actions, select that source and the documented workflow; ensure only necessary permissions and use its actual build output.
- If the available connector can write files but not configure Pages, try an authorized browser or CLI. If setting access is unavailable, describe the single required Settings step, provide the exact repository and resume verification after the applicant completes it. Never claim Pages is enabled unless confirmed.
- Watch the Pages deployment/build using available GitHub tools or Actions UI. If it fails, read logs, fix asset paths/build configuration and retry. Open the deployed URL (not only the repo) when ready and verify homepage, representative projects, media, links and résumé download. Note if deployment still pending or live checks unavailable.
- Use only the default HTTPS GitHub Pages URL unless the applicant separately asks to configure a custom domain. Do not purchase domains or change DNS unsolicited. For a pre-existing domain, preserve settings.

## 4. Release checks

Run all tests on the actual site: desktop and mobile, no horizontal overflow or clipped headings, searchable/filterable project list, keyboard navigation and focus, contrast, alt text, links, images/videos and PDF download. Check that no private evidence or placeholders are visible. Confirm the commit SHA, published source, working URL and build status. Keep the reply brief: link, what was implemented, and anything pending. Never claim a successful deployment or visual test when you only generated code.

## 5. Follow-up edits

The applicant can send a text story, link or asset at any time. Reopen the existing repository, verify the incoming evidence and public-use consent, update the appropriate case study/card (do not duplicate a project), optimize media, preview the diff, and use the approved publishing workflow. Add new projects without rebuilding the entire site. Confirm the updated commit and deployed page. Avoid requiring the applicant to resend their full profile.
