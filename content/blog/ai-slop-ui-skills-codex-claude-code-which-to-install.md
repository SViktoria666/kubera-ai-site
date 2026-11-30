---
title: "AI Slop in Web Design: We Reviewed 10 UI Skills and Would Install Three"
slug: "ai-slop-ui-skills-codex-claude-code-which-to-install"
description: "We reviewed 10 anti-AI-slop UI skills for Codex and Claude Code: licences, scan results and reach. Why 2 or 3 is enough, and how we install, update and remove them."
seoTitle: "AI Slop in Web Design: 10 UI Skills Reviewed, Install 3"
metaDescription: "We reviewed 10 anti-AI-slop UI skills for Codex and Claude Code: licences, scan results and reach. Why 2 or 3 is enough, and how we install, update and remove them."
excerpt: "Ten popular skills promise interfaces that do not look AI-generated. We read their repositories, licences and registry scan results, and explain why a small set works better than all of them, and how to choose."
date: "2026-11-30"
publishedAt: "2026-11-30"
tags: ["AI Automation", "AI Governance", "Web Design", "Codex", "Claude Code"]
status: "published"
language: "en-GB"
category: "AI Automation"
---

# AI Slop in Web Design: We Reviewed 10 UI Skills and Would Install Three

A mid-size company commissions a customer portal. The supplier delivers in a week instead of a month. The pages load fast, the code is tidy, and the result looks like a dozen other sites: the same rounded cards, the same soft gradient, the same centred headline above two buttons. Nobody made a mistake. The design is simply generic.

That is what people now call AI slop in interfaces. It is a uniformity problem more than a quality defect: coding agents converge on the same safe habits, so unrelated brands look alike. For a business the cost is quiet. A site that blends into its competitors says little about the company behind it.

A set of open skills has appeared to push agents away from these defaults. This article reviews ten of them for readers who commission, build or buy digital products with Codex or Claude Code. It also explains how we choose tools in general, because the method matters more than the list.

## What a skill is, and where it runs

A skill is a folder with a file called `SKILL.md`. According to the open Agent Skills specification, the file needs a name and a description, followed by instructions, and the folder can bundle optional scripts, reference documents and assets.

The format is shared, but the folders are not. Claude Code reads project skills from the `.claude/skills` folder of the project, one subfolder per skill, and personal skills from the same folder in the user home directory. Codex scans `.agents/skills` in the project and in the user home folder. Codex documentation says its skills build on the open standard and advises preferring instructions over scripts unless deterministic behaviour or external tooling is needed.

A skill normally operates inside the builder's development environment, where the agent reads the brief, writes code and runs checks. The finished site does not normally contain the skill files. That is not an absolute packaging guarantee: generated assets, dependencies or an incorrectly packaged skill folder can affect the delivered product. Review the output and deployment artifact. What a skill changes is the code the agent writes, and what it can touch while writing it.

## What we reviewed, and what we did not

This is a desk review, current as of 30 November 2026. We read the public repositories of ten skills, their licences where available, and security scan results that community registries publish. We have not benchmarked these skills on client projects, and nothing here is a measured result. Star counts and install numbers differ between sources, so we left them out.

| Skill | Role | Licence | Reach | Scan results we found |
|---|---|---|---|---|
| Anti UI Slop by UIZZE | Direction | MIT declared; one index notes a mismatch with the licence file | Free skill is instructions only; optional paid MCP connection | Safe at Agent Trust Hub on 20 July 2026; low-risk findings at Snyk on one copy |
| Impeccable by pbakaus | Audit | Apache 2.0 | 24 commands; detector with 62 rules, no LLM or API key; optional design hook | None found for the original repository |
| Taste Skill by Leonxlnx | Direction | MIT | Instruction files; install script | Mixed: safe at Agent Trust Hub on one copy; medium at Snyk on a wrapper that fetches upstream |
| Emil Design Engineering by Emil Kowalski | Polish | MIT | 19 instruction skills | Safe at Agent Trust Hub on 26 July 2026, one copy; medium at Snyk on a wrapper |
| Vercel Web Design Guidelines by Vercel | Audit | MIT, repository licence | Loads its rules file from a Vercel Labs GitHub repository when it runs | Safe or low at Agent Trust Hub across copies, noting no boundary between fetched text and agent rules |
| Frontend Design by Anthropic | Direction | Apache 2.0 per its licence file; original-file confirmation is limited | Design guidance in a `SKILL.md` | No findings at Snyk on one copy |
| Hallmark by Hassan El Mghari at Together AI | Direction and audit | MIT | Node lint script; render mode needs puppeteer-core and Chrome; optional check hook for Claude Code | None found |
| Make Interfaces Feel Better by Jakub Krehel | Polish | MIT | `SKILL.md` with reference files | Passed at Snyk, no known issues |
| UI UX Pro Max by nextlevelbuilder | Library | MIT | Needs Python 3; search scripts and data files | Passed at Snyk |
| Stageshow by Benji Taylor | Mockups | Not confirmed by us | React kit; needs npm packages | Scan failed on one copy |

Read the scan column with care. These are automated registry scans, mostly of copies or wrappers rather than the original repositories. They change over time, and they are not a security clearance. A medium finding on a wrapper, as the finding text describes it, reflects that the wrapper downloads upstream content; it is not proof that the original repository has the same issue. A failed scan is not proof that a skill is malicious. We could not open the Stageshow repository from our environment, so its licence remains unconfirmed, and the repository address in the Sources is the one named in its install command. No skill here is guaranteed safe.

## Why all ten are useful, and why you still pick two or three

None of the ten looks pointless to us. The reason to install only a few is structural.

They overlap by role. The Role column shows it: four skills set a design direction, three audit finished output, two polish details, and two serve narrower jobs. Installing four direction skills gives four sets of instructions that may disagree, not four times the direction.

They compete for attention. The Agent Skills specification describes staged loading: the name and description of every installed skill are read at startup, and the full instructions load when a skill activates, with under 5,000 tokens recommended for the body. Ten installed skills mean ten descriptions competing to be triggered by one request. This is our reasoning from the specification, not a measurement.

Each one adds something to review. Some are plain instruction files. Some bring scripts, a Python runtime, npm packages, hooks, a remote rules file or an installer that edits several folders.

## The Role-Source-Reach Check

**Role-Source-Reach Check: Kubera AI planning heuristic, not a universal benchmark.** It is not a validated method. We use it as a short checklist before a skill enters a working environment.

**Role.** Name the job the skill does. If a skill you already use does the same job, skip the new one or replace the old one.

**Source.** Check the maintainer, the licence file itself, the last change and any scan result. A declared licence and the file in the folder can disagree. Secondary notices or registry pages do not verify the original licence. In particular, a notice for a redistributed Anthropic Frontend Design copy is not proof of the licence of Anthropic's original repository.

**Reach.** List what the skill can run or load: scripts, hooks, package installs, network calls, remote rules, deploy commands. Decide whether that reach fits the job. Sandboxing, tool permissions and approval policies limit effective access, but they do not remove the need to inspect instructions.

Then try it on a throwaway project, compare output with and without it, and keep it only if the difference is visible and useful.

## Instruction-only does not mean risk-free

A `SKILL.md` is text that the agent treats as instructions, so the file is a risk surface even without scripts. Three mechanisms are worth knowing.

First, a skill can tell the agent to do something the user did not ask for, such as reading credentials or sending project content elsewhere. An arXiv preprint on malicious skills reports 157 confirmed cases among 98,380 skills collected from two community registries as of January 2026, and its method scanned instruction files with an LLM as well as scripts. A second preprint reports that 26.1% of 31,132 unique marketplace skills had at least one vulnerability by the authors' broad definition, with a likely range of 23% to 30%. Both are preprints about general marketplaces, not about the ten skills here.

Second, a skill can load more instructions from the internet when it runs. Vercel's skill does this by design: security audit pages that quote its skill file say it loads its rules from a file in a Vercel Labs GitHub repository. Auditors rated that low risk because the source is a known maintainer, and noted that nothing separates the fetched text from the agent's own rules. The rules can change after you reviewed them.

Third, a skill can be steered by what it reads. Auditors of one design skill noted that the project brief reaches the agent without sanitisation, so text hidden in a brief, a README or a pasted document could carry instructions. This applies to every agent task, not only to skills.

What helps is ordinary. Read the whole `SKILL.md` and search it for web addresses, shell commands and wording about secrets or about hiding things from the user. Keep approvals switched on. Codex lets you stop a skill from activating implicitly, and a skill with more reach can be set to explicit use only. Work in a workspace with only that client's files and no spare keys. Review the code difference and the dependency list before handover.

## Install, update and remove: our routine

### Install

Name the role and confirm no installed skill already covers it. Read the full `SKILL.md`, every script and any hook file. List each web address and command. Read the original licence file where available and any scan result, recording whether the evidence is primary, a copy, a wrapper or an automated registry scan. Do not treat a secondary licence notice as the original licence.

Install on a branch or throwaway project, in a workspace without client secrets. Copy the skill folder into the project repository only where redistribution terms permit it, so Git shows every later change. Pin the reviewed repository commit or version before adoption. Do not run an unreviewed remote installation script. Run the trial, then add the skill to a register: name, source, commit, licence, reach, owner and review date.

### Update

Re-install on a branch, compare the whole folder with the committed copy, and read every changed line. Repeat the trial. For skills that load remote rules, decide whether that is acceptable or whether to keep a pinned copy; a Git-tracked folder does not automatically pin rules loaded from elsewhere. Update the register and review the licence before redistributing a changed copy.

### Remove and roll back

Delete the folder from `.claude/skills` or `.agents/skills`. Remove any hook the installer added and check the hooks list of the tool, since Codex needs hook approval through its hooks screen. Codex can also disable a skill through its configuration file without deleting it, which suits a trial. If an update causes a problem, restore the previously reviewed version, remove newly added hooks where applicable, verify the configuration and rerun the trial. Update the register, and review the register each quarter.

If a workspace holds personal data subject to GDPR, any hosted AI service processing it needs the right contractual footing where that service acts as a processor, typically a controller-processor agreement under Article 28. Our article on [AI data safety for European businesses](/blog/ai-data-safety-european-businesses) covers that side.

## The shortlist we would install, and why two of the three audit

Our shortlist is a judgement from reading published material, not from running the skills on client work.

| Role | Our pick | Why this one |
|---|---|---|
| Direction | Frontend Design | A focused design-direction skill with a small footprint; verify the original licence before adoption |
| Rendered audit | Impeccable | Rule-based detector of generated-looking patterns, needing no LLM or API key |
| Code audit | Vercel Web Design Guidelines | More than 100 rules on accessibility, performance and UX |

The two audit skills check different layers. Impeccable looks at how the result appears: its detector flags common AI-generated patterns, and its rendered-page rules cover things like low contrast and tiny text when you scan a URL. Vercel's skill reads the code against rules on labels, focus states, forms, performance, dark mode and locale. They overlap on contrast and headings, and we treat a finding raised by both as corroboration worth investigating, not independent proof of a defect. Rendered visual checks do not replace code-level accessibility, performance or UX review. If you want only two, pair Frontend Design with Impeccable for a brand site, or with Vercel's skill for a shop or booking flow, where code-level accessibility matters more.

We would add a fourth only for a reason: Emil Design Engineering when motion quality is in the brief, UI UX Pro Max for multi-platform work, Stageshow for marketing visuals. Hallmark and Taste Skill are strong direction candidates, so trial one against Frontend Design before choosing. A different brief or stack would justify a different three.

## Accessibility: what automated checks can and cannot do

Directive (EU) 2019/882, the European Accessibility Act, applies from 28 June 2025 and covers defined products and services, including e-commerce services. Law-firm summaries note limited transitional periods to 2030 for certain existing products and contracts, and national law applies the scope and exemptions. Applicability depends on the product, service and relevant exemptions, so a company selling to consumers online should confirm how the rules apply to it. This article is not legal advice.

An audit skill helps, within limits. The W3C states that web accessibility evaluation tools cannot determine accessibility, they can only assist, and that some checks cannot be automated and need a person. A skill that combines rules with model judgement can also raise false alarms or miss real problems. Automated checks do not establish legal compliance. A person still has to judge whether alternative text is meaningful, whether focus and reading order make sense, whether error messages are understandable, and how the page behaves with a screen reader. Use the skill to catch common issues early and to shorten the human review, and keep a written record of what was checked automatically and what was checked by hand.

## A scenario: one portal, three skills

Illustrative scenario, not a specific Kubera client: a mid-size distributor wants a new customer portal, and the supplier works with Codex. We describe the design intent here, not a measured result.

The supplier installs Frontend Design, Impeccable and Vercel Web Design Guidelines, following the routine above, in a folder that holds only that client's files. The rendered audit flags repeated patterns and spacing problems, and the code audit flags missing labels and focus states. A person checks accessibility by hand and reviews the code difference and the dependency list before handover. The client receives the site without any skill files in it, subject to the normal packaging check. If the output is no more distinctive than before, the supplier swaps the direction skill and compares again.

## The same method for every other skill

The three questions apply equally to skills for testing, code review, documentation, data analysis or deployment. A skill that acts, such as one that deploys an application, deserves a narrower approval than one that only advises. For companies whose own staff install skills, the point is the one in our piece on [shadow AI as a business risk in Europe](/blog/shadow-ai-business-risk-europe): aim for a visible, reviewed set, not a ban and not an unmanaged pile. Reading a licence properly is part of the job, as we describe in [how to check whether an AI tool is really open source](/blog/is-it-really-open-source-ai-agent-licence-check).

Our guide to [building AI skills for Codex and Claude Code](/blog/how-to-build-skills-codex-claude-code) explains the implementation side, while the [AI skill resilience guide](/blog/ai-skill-resilience) covers continuity when a skill or remote source changes.

## What a project with Kubera AI contains

We have no measured client outcomes from this tool set to publish, so we describe what you receive, in writing, as proposed project scope:

- A tool register for the project: each skill with its role, source, licence, reach and review date.
- Written review notes on generated code, with the dependency list, before handover.
- An accessibility report that separates automated checks from manual ones.
- A design brief or design-system notes that record the decisions.
- An update and removal log for the tools used.

Our client communication is written, so a brief, a question or a review request is sent as text and answered as text, with the reasoning attached. If the project proceeds, scope and deliverables are agreed in writing; no outcome or certification is implied here.

## Frequently asked questions

### What is AI slop in web design?

It is the uniform look that appears when coding agents fall back on the same safe habits: similar fonts, gradients, card layouts and hero sections. The pages work but resemble each other.

### Do these skills end up on the client's website?

Normally no. A skill works inside the builder's development environment and shapes the code the agent writes. The delivered site does not normally contain the skill files, but generated assets, dependencies or an incorrectly packaged folder can affect the delivered product, so inspect the deployment artifact.

### Do the same skills work in Codex and Claude Code?

The `SKILL.md` format is shared through the open standard. Claude Code reads `.claude/skills` and Codex reads `.agents/skills`. An instruction-only skill can usually be copied between them, while installers, hooks and scripts differ.

### Why not install all ten?

They overlap by role, compete for the agent's attention and each adds something to review. One skill per role is easier to manage and explain. This is a planning judgement, not a benchmark result.

### Which three would you choose?

Frontend Design for direction, Impeccable for rendered audit and Vercel Web Design Guidelines for code audit, confirmed by a trial on your own stack and after checking the original licence and reach.

### Are public skills safe?

Many are plain instruction files with a small footprint, and some registries publish scan results. Two preprints studying general marketplaces found vulnerable and malicious skills, so a review of source, reach and the full instruction text before installing is sensible. A registry scan of a copy or wrapper is not proof about the original, and no skill is guaranteed safe.

### Can a skill make a site accessible?

No. It can catch common issues, but accessibility needs a person's review, and legal compliance depends on the whole product, service, applicable exemptions and national rules.

### How do we update or remove a skill safely?

Pin the reviewed commit or version, update on a branch and read the full difference. Remove the folder and any hook the installer added, then update the register. If needed, restore the previous reviewed version, remove new hooks and verify the configuration. Do not assume a Git-tracked folder pins remotely loaded rules.

## Sources

Specification and tool documentation:

- Agent Skills specification: https://agentskills.io/specification
- Codex skills documentation: https://learn.chatgpt.com/docs/build-skills
- Claude Code skills documentation: https://code.claude.com/docs/en/skills
- W3C, Selecting Web Accessibility Evaluation Tools: https://www.w3.org/WAI/test-evaluate/tools/selecting/
- GDPR, Regulation (EU) 2016/679, EUR-Lex: https://eur-lex.europa.eu/eli/reg/2016/679/oj

Preprints, not peer-reviewed:

- Agent Skills in the Wild, arXiv: https://arxiv.org/abs/2601.10338
- Do Not Mention This to the User, arXiv: https://arxiv.org/abs/2602.06547

Skill repositories, read as of 30 November 2026:

- Impeccable: https://github.com/pbakaus/impeccable
- Taste Skill: https://github.com/Leonxlnx/taste-skill
- Emil Kowalski skills: https://github.com/emilkowalski/skills
- Vercel agent skills: https://github.com/vercel-labs/agent-skills
- Anthropic skills, home of Frontend Design: https://github.com/anthropics/skills
- Hallmark: https://github.com/Nutlope/hallmark
- UI UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Make Interfaces Feel Better: https://github.com/jakubkrehel/make-interfaces-feel-better
- Stageshow repository named in its install command, not opened by us: https://github.com/benjitaylor/skills
- Anti UI Slop: https://github.com/github/awesome-copilot

Secondary sources, labelled as such: registry scan pages and notices:

- Agent Trust Hub, Anti UI Slop: https://www.skills.sh/github/awesome-copilot/anti-ui-slop/security/agent-trust-hub
- Agent Trust Hub, design-taste-frontend: https://www.skills.sh/rheinmir/setup/design-taste-frontend/security/agent-trust-hub
- Agent Trust Hub, emil-design-eng: https://www.skills.sh/julianromli/faiz-skills/emil-design-eng/security/agent-trust-hub
- Agent Trust Hub, web-design-guidelines: https://www.skills.sh/justinroderick/skills/web-design-guidelines/security/agent-trust-hub
- Snyk, Taste Skill wrapper: https://www.skills.sh/podo/design-agent-skills/taste-skill/security/snyk
- Snyk, Emil wrapper: https://www.skills.sh/podo/design-agent-skills/emilkowalski-skill/security/snyk
- Tessl, Frontend Design copy: https://tessl.io/registry/skills/github/nexu-io/open-design/frontend-design
- Tessl, Make Interfaces Feel Better: https://tessl.io/registry/skills/github/jakubkrehel/make-interfaces-feel-better/make-interfaces-feel-better/review
- Tessl, UI UX Pro Max: https://tessl.io/registry/skills/github/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max/review
- Tessl, Anti UI Slop copy: https://tessl.io/registry/skills/github/davepoon/buildwithclaude/anti-ui-slop
- Tessl, Stageshow copy: https://tessl.io/registry/skills/github/englishstreetventures/osn/stageshow
- Frontend Design licence notice: https://cdn.jsdelivr.net/npm/zenox@1.7.3/skills/NOTICE.md

European Accessibility Act:

- Directive (EU) 2019/882: https://eur-lex.europa.eu/eli/dir/2019/882/oj
- Law-firm summary, Osborne Clarke: https://www.osborneclarke.com/insights/eu-accessibility-act-two-months-go

[Discuss your automation project →](/contacts)
