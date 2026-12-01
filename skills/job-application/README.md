# Job search with AI

Find roles, tailor résumés and track applications in Notion. You always submit.

You need Notion and Claude or ChatGPT with Notion connected.

**1. Copy the Notion template**
Open the [Job Search Starter](https://app.notion.com/p/428c62083a6d8107b5c7df2a33cc2312) and click **Duplicate**. You get a profile, a search page and an empty tracker, ready for your own information. (A [frozen copy](notion-template/) is kept here too.)

**2. Connect Notion to your assistant**
- **Claude:** go to **Settings → Connectors**, find **Notion**, click **Connect** and sign in.
- **ChatGPT:** open **Apps** (or **Plugins**), find **Notion**, click **Connect** (or **Install plugin**) and sign in.

Sign in to the same Notion workspace you duplicated the template into. To check it worked, ask: *"Can you see my Job Search Starter page in Notion?"*

**3. Add the skill**
Copy [`SKILL.md`](SKILL.md) into your agent's skills folder, or paste it in as instructions.

**4. Build your profile**
Say:

> Set up my job search from my Job Search Starter page. Ask me about my goals and work authorization, then save my profile.

It will ask where you want your career to go, which roles you want, which countries you'd work in, and your work authorization or sponsorship needs for each. Skip anything you'd rather not share.

**5. Choose how to search**
Say:

> Ask me how I'd like to search, save my answers to the Search page, then find matching jobs.

You pick the job titles, locations, remote options, sources and how often to check. Matches go into your tracker.

**6. Apply**
For each job, the assistant can tailor your résumé and draft answers. You review and submit. Your Application Board shows due dates for pending work and last contact dates for completed stages.

<details>
<summary>Can the AI fill in and submit applications for me?</summary>

Claude or ChatGPT can drive your browser through a whole application, but it uses a lot of tokens and often breaks on login pages, uploads and custom forms.

For filling out forms, try [Simplify Copilot](https://chrome.google.com/webstore/detail/simplify-copilot-autofill/pbanhockgagggenencehbnadejlgchfc) — a free browser extension that autofills most application forms from your profile. Use the assistant for tailoring and tracking, and Simplify for the forms.

Found a browser automation that works reliably (Grok, Jev or something else)? [Open an issue](https://github.com/isilas/shareables/issues) and let me know.
</details>
