# Shareables

Free, reusable resources and AI agent skills for practical projects.

## AI agent skills

| Skill | What it does |
| --- | --- |
| [Portfolio Website Creation](skills/portfolio-website-creation/SKILL.md) | Builds an evidence-grounded portfolio site with searchable projects and deployment checks. |
| [Job Application](skills/job-application/SKILL.md) | Finds roles, tailors résumés, tracks applications and follow-ups in Notion. You always submit. |

## Job search in 5 steps

You need Notion and Claude or ChatGPT with Notion connected.

**1. Copy the Notion template**
Open the [Job Search Starter](https://app.notion.com/p/428c62083a6d8107b5c7df2a33cc2312) and click **Duplicate**. You get a profile, a search page and an empty tracker, ready for your own information.

**2. Add the skill**
Copy [`skills/job-application/SKILL.md`](skills/job-application/SKILL.md) into your agent's skills folder, or paste it in as instructions.

**3. Build your profile**
Say:

> Set up my job search from my Job Search Starter page. Ask me about my goals and work authorization, then save my profile.

It will ask where you want your career to go, which roles you want, which countries you'd work in, and your work authorization or sponsorship needs for each. Skip anything you'd rather not share.

**4. Choose how to search**
Say:

> Ask me how I'd like to search, save my answers to the Search page, then find matching jobs.

You pick the job titles, locations, remote options, sources and how often to check. Matches go into your tracker.

**5. Apply**
For each job, the assistant can tailor your résumé and draft answers. You review and submit.

<details>
<summary>Can the AI fill in and submit applications for me?</summary>

Claude or ChatGPT can drive your browser through a whole application, but it uses a lot of tokens and often breaks on login pages, uploads and custom forms.

For filling out forms, try [Simplify Copilot](https://chrome.google.com/webstore/detail/simplify-copilot-autofill/pbanhockgagggenencehbnadejlgchfc) — a free browser extension that autofills most application forms from your profile. Use the assistant for tailoring and tracking, and Simplify for the forms.

Found a browser automation that works reliably (Grok, Jev or something else)? [Open an issue](https://github.com/isilas/shareables/issues) and let me know.
</details>

## License

MIT
