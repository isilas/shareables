# Job search with AI

Start with your story, not a job application. Build a reusable profile of what you've actually accomplished, find matching roles, tailor résumés, and track applications and follow-ups in Notion. You always submit.

## Get started

**1. Get everything from GitHub**

Use the [self-contained Job Search Starter](notion-template/) folder. It includes the blank Markdown pages, tracker CSV, complete schema, formulas, views and setup instructions. No access to the author's Notion is needed.

**2. Connect your own Notion workspace**

Connect Notion from your assistant's Apps/Connectors settings (ChatGPT or Claude), choosing your own workspace. You can instead use the Markdown and CSV locally if you prefer.

**3. Add the skill and build your workspace**

Copy [`SKILL.md`](SKILL.md) into your agent's skills folder, or paste its contents as instructions. Then say:

> Read the Shareables job application skill and all files in https://github.com/isilas/shareables/tree/main/skills/job-application/notion-template. Build the Job Search Starter in my Notion workspace with one empty tracker, correct property types, formula and all three views. Verify the setup, then interview me.

[Manual setup instructions](notion-template/) are also included.

**4. Have an interview**

Try voice mode or dictation if you can — talk naturally about your work instead of spending time writing perfect bullets. Text works too. Start with:

> Interview me about the impact I've had in my work, studies and projects. Ask a few questions at a time. Help me identify my strongest accomplishments, my individual contribution and the evidence. Ask me what kind of work I want to do next, my career priorities and salary expectations, then suggest several role families and let me choose. Then show me the draft and fill my Master Application Profile once I confirm it.

Bring your existing résumé if you have one. Expect questions like: What are you proud of? What problem did you solve? What did you personally do? What changed because of it? How can you show that?

The interview also helps you figure out what you're actually looking for:

- What kind of work would you enjoy doing most days? What would you prefer to avoid?
- Would you rather specialize, lead projects, manage people, consult, or explore another path? Which industries or problems interest you?
- What do you value most: compensation, growth, flexibility, stability, work-life balance or leadership? What are your deal-breakers?
- What salary would you like to earn? If comfortable, share a target, minimum and stretch goal; clarify currency, base versus total pay and location. Your private minimum is not automatically an employer-facing answer.

Ask the chatbot to suggest three to five role families and adjacent job titles, explaining their fit. Rank or refine them before starting the search. You can leave salary or other preferences open if you're unsure.

During the interview, ask which locations and countries the applicant wants to work in, their existing work authorization in each, and whether they need any employer support; skip this if not relevant and never assume a particular nationality or visa. Ask during the interview: **Would you like me to set up a daily job scraper/search based on your Master Application Profile?** If yes, choose the method, local run time/timezone and shortlist size; otherwise keep discovery manual. After the interview, record confirmed experience, achievements, goals, target roles, location and applicable authorization, compensation, availability and standard application answers. No made-up metrics or credentials; anything unknown stays open.

**5. Choose and customize a résumé template**

Start with an existing résumé you like or choose from the [résumé template guide](resume-templates/). Start with the [complete Markdown example](resume-templates/worked-example.md) or [editable HTML version](resume-templates/worked-example.html) directly from GitHub, without using another website. It also includes three editable Markdown layouts with completed PDF examples, Oh My CV (the author's preferred tool), Word/Google Docs, LaTeX and visual builders. Customize the layout, wording and section order for your goals, using the interview-confirmed experience. Keep an editable master and an approved PDF. Follow the [tailoring rules](resume-templates/tailoring-rules.md): a full, readable **one-page résumé by default**, reverse-chronological experience, verified keyword matching, and a rendered PDF quality check. Longer résumés need a justified exception.

**6. Gather evidence and optionally build a portfolio**

Collect pictures of projects, screenshots, reports, demos, publications, awards and links. A professional headshot is useful but optional. Separate material you can publish from material that must stay private. Then try the [Portfolio Website Creation skill](../portfolio-website-creation/SKILL.md) if you'd like a website alongside your résumé.

**7. Search and track**

> Ask me how I'd like to search, save my preferences, and find matching roles on official employer websites.

Choose titles, locations, remote options, a priority employer watchlist, requirements and search frequency. **Every search must visit and search companies' official careers websites or officially linked ATS portals directly.** Google Jobs, LinkedIn, Indeed and alerts are only additional leads, not verified postings. The tracker keeps next actions, deadlines, networking and interview history.

**Optional: set up a daily job search.** Every scheduled run reads the latest Master Application Profile, Search preferences and tracker before searching; do not schedule if the applicant declines. Choose a scheduled chatbot search, Career-Ops' local scanner, Google Jobs searches, LinkedIn daily alerts or employer alerts. The [daily job discovery guide](daily-job-discovery.md) has setup steps and a copy-paste prompt for finding, checking and adding new matching roles to your tracker. Test a run before scheduling it. The assistant must open each exact official job page before adding it; no unverified board listings in the automatic To Apply shortlist. Report companies actually checked and any inaccessible sites.

**See an interesting job?** Take a screenshot, upload it to your chatbot and simply say **“add”**. The assistant should find the official employer posting, check for duplicates, add the job to your existing tracker and tell you what was saved. A job link works too. No application is submitted.

## Choose your application tools

Use the approach that suits you. You do not need to sign up for any additional service.

| Option | Useful for |
| --- | --- |
| Manual + this skill | Full control; prepare tailored documents and an answer sheet, then enter and submit yourself. |
| [Simplify Copilot](https://help.simplify.jobs/en/articles/2415391-use-copilot-to-autofill-applications) | Browser-based autofill and document selection. Turn off automatic submission and review every field. |
| [Applyify](https://applyify.co/) | Job discovery and document tailoring, with optional auto-apply. Only use features compatible with reviewing and submitting personally; its auto-apply mode submits for you. |
| [Career-Ops](https://github.com/career-ops-hq/career-ops) | Open-source, locally run AI job-search tooling for role evaluation, tailored materials, tracking and form preparation. You submit. |

Check each provider's current availability, pricing, privacy terms, supported sites and settings. These are independent tools, not endorsements or included integrations. Keep Notion as your tracker and confirm submissions before marking them Applied.

### Interested in JobApply?

We're experimenting with **JobApply**, a separate application assistant. It's not publicly released here. Would you use a tool that helps prepare and fill job applications with your own reviewed profile? [Let us know in a GitHub issue](https://github.com/isilas/shareables/issues/new?title=Interested%20in%20JobApply). Tell us what you'd want it to do (e.g., local processing, supported ATSs, resume selection, or review-before-submit). Please do not include private applicant data.

## Apply, network and follow up

For each selected job, review the tailored résumé, answers and attachments, and submit yourself. Update Notion after confirmation. The Application Board separates pending work (due dates) from completed stages (actual contact dates).

Don't stop at applying. Use the [networking playbook](networking.md) to find people who have posted openings on LinkedIn, alumni, people in similar roles, hiring managers and recruiters. Try warm introductions when you have them; make a respectful cold approach otherwise. Ask the assistant to draft concise, specific outreach emails or LinkedIn messages based on your experience and the actual person.
