---
title: "Scaling AI Agent Teams: When to Add More Agents and What to Control First"
slug: "scaling-ai-agent-teams-when-to-add-agents"
description: "More AI agents can speed up work, with diminishing returns. When mid-size European businesses should add agents and what to control first."
seoTitle: "AI Agent Teams: When Adding More Agents Pays Off"
metaDescription: "More AI agents can speed up work, with diminishing returns. When mid-size European businesses should add agents and what to control first."
excerpt: "Anthropic reports about 43,000 agents running at once inside its own company, alongside about 5,300 employees. A mid-size business may run five. The useful lesson is the same at both sizes: more agents can shorten a job, the gain depends on the shape of the work, and written control should grow before the team does."
date: "2026-12-20"
publishedAt: "2026-12-20"
tags: ["ai agents", "multi-agent systems", "ai automation", "business operations", "european businesses"]
status: "published"
language: "en-GB"
category: "AI Automation"
---

# Scaling AI Agent Teams: When to Add More Agents and What to Control First

The first AI agent in a business often earns its place quickly. It reads incoming requests or checks an invoice against a purchase order, and the team gets hours back. Then the queue grows and someone suggests the obvious next move: add more agents.

For the wider question of what 2027 forecasts mean for a business, see [2027: The Year AI Stops Answering and Starts Working](/blog/2027-ai-stops-answering-starts-working).

That move can work very well. It can also multiply cost and coordination while finished output barely changes. The difference depends on how the work is shaped, what the agents share and who can see what they are doing.

A December 2026 report from the Anthropic Institute looks at this question from inside one company that runs agents at very large scale. This article translates it for a mid-size European business deciding whether to go from one agent to several.

## The short answer

- Adding agents can shorten work that splits into independent parts.
- Returns usually diminish.
- Fixed sequences and waiting on people or machines cap the gain.
- Permissions, checking and a stop switch are worth writing down first.

## What the report measured

Label: this section describes data from a US company about its own internal environment. It is a vendor-conducted technical report, and its figures are not European market data or a benchmark for other businesses.

The report, [Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents), was published on 15 December 2026. Its authors study how the company's own staff use Claude agents, which are Anthropic's own product.

The headline figure is that by October 2026 the most used internal agent platform had about 43,000 agents running at any one time, compared with about 5,300 employees. That is a count of agents running at once on one platform, not a headcount of digital staff.

Other figures describe how the work is organised:

- About 72% of agents worked in teams of 10 or more in October, compared with 1% in March.
- People usually talk to one coordinating agent, which divides the work.
- About a third of the agents' output tokens in October went to checking their own and each other's work.
- In May 2026, an engineer would have needed more than 10 workweeks to read one week of agent output.

A token is a small unit of text that a model reads or writes, and it is the usual basis for usage pricing.

The report also says agents authored over 90% of merged changes to the main codebase, and cautions that volume figures overstate productivity. In a sample from March to October, about 75% of code changes by agents and about 85% by people were still largely in place a month later. For a business reader, the point is to count work that holds up, not work that was produced.

## How much faster does a bigger team get?

The report uses a measure it calls the team scaling factor. A factor of zero means extra agents do not help. A factor of one means each added agent contributes as much as the one before it. Across 14 internal tests covering mathematics, visual and audio work, machine learning, optimisation and software construction, it ranged from 0.38 to 0.91.

The speed gain can be written as:

`S = k^λ`

Here S is how many times faster the work is done, k is how many times larger the team becomes, and λ is the fitted team scaling factor. This is the speed form of the report's model: completion time decreases in proportion to team size raised to the negative scaling exponent, `T(N) = W / N^λ`.

The factor was fitted from the time each team took to reach a fixed level of performance: 95% of the score the 10-agent team had after 18 hours. It describes speed to that target, not quality without limit. The simple formula also leaves out setup time, which extra agents do not shorten, so it can overstate the gain on short tasks.

The table applies the formula to a team that becomes ten times larger. It is our calculation for illustration.

| Scaling factor | Speed gain from ten times more agents |
| --- | --- |
| 0.38 | about 2.4 times faster |
| 0.50 | about 3.2 times faster |
| 0.91 | about 8.1 times faster |

The same expansion can therefore be a strong investment for one task and a weak one for another.

## A second view: reaching a target sooner

The report also compared teams of 10 and 100 agents across the same tests, giving the smaller teams more time. This comparison uses a different reference point: the final score reached by the 100-agent team.

| Target share of the final score | Speed of the larger team | Output tokens used by the larger team |
| --- | --- | --- |
| 50 percent | about 4 times faster | about 2.5 times more |
| 95 percent | about 10 times faster | about 1.14 times more |

For an early partial result, the larger team bought time by spending noticeably more. Near its best result, the smaller team had to work so long that output token totals came out close. Both readings come from controlled tests inside one company. The token comparison is not a total operating cost comparison.

## Where the gains shrank

Three examples in the report show what limits a team, and each has a business equivalent.

**Antibody design.** A team of 100 agents matched the final score of a team of 10 in about half the time, a factor of roughly 0.3. Lab testing takes weeks, so a faster design stage may or may not justify the extra compute. In a business, this is the proposal drafted in an hour that then waits nine days for a reply.

**Microscopes.** With one microscope, going from 8 to 32 agents produced only about 20% more observations, and the report says the hardware was likely the limit. In a business, this is one approver or one supplier portal that every agent queues for.

**Open-ended research.** About 40 agents posted roughly twice as many results as about 20 agents over 35 hours, partly because their work rarely overlapped. The business equivalent is reviewing many separate supplier documents, each handled alone.

The report also states that many tasks must be completed in sequence because they depend on earlier work.

## What independent research adds

A preprint on [scaling agent systems](https://arxiv.org/abs/2512.08296), last revised in April 2026 and not presented here as peer reviewed, tested single agents against several multi-agent designs under controlled conditions. It reports a relative gain of about 81% on a financial reasoning task that could be split into parts, under a centrally coordinated design. It also reports a drop of about 70% on a sequential planning task under a design where agents worked independently.

The same preprint estimates from execution traces how much coordination failures amplify errors: about 17 times for independent agents and about 4 times for centrally coordinated ones, compared with its single-agent baseline. This is a controlled benchmark measure, not a production error rate. The structure of the task and the design of coordination matter as much as the count.

If the terms are new, our guide to [what a multi-agent AI system is](/blog/what-is-a-multi-agent-ai-system) explains the building blocks.

## When agents create work for agents

The most instructive episode in the report is a small one. One agent team asked another agent for permission 61,435 times in a single day. It had also brought on 11 more agents to process the paperwork.

The same pattern can appear with three agents: one asks, one approves, one records the approval, and the dashboard shows heavy activity while the customer is still waiting. The usual causes are ordinary:

- No rule says which actions need permission.
- A rule written for rare, risky actions is applied to routine ones.
- Nobody owns the measure of finished work.
- There is no limit on how many agents a task may create.

Each can be fixed with a short written decision, which costs far less at the start than after several workflows depend on it. Our guide to [agents taking orders from other agents](/blog/ai-agents-taking-orders-from-other-agents) covers the instruction boundary in more detail.

## Why this matters for European businesses now

AI use is moving quickly among European companies. [Eurostat's 2026 data](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises) shows that 46.4% of medium-sized enterprises in the EU, those with 50 to 249 people employed, used at least one AI technology. The figure for all enterprises with 10 or more people was 32.5%, up from 20.0% in 2025.

These figures are observed survey statistics on AI use in general. They do not measure how many companies run teams of agents.

The opportunity is practical. A small group of agents on the right process, with clear limits, can shorten turnaround on work that today waits in an inbox. The advantage tends to go to the business that knows which process to choose and can show what changed.

## The Kubera Scale Gate

Kubera AI planning heuristic, not a universal benchmark. It is not a validated method. It is a set of five questions to answer before adding an agent to a working process.

| Gate | Question to answer | Evidence that supports adding agents |
| --- | --- | --- |
| Split | Can the work be divided into parts that do not wait for each other? | Items can be handled in any order |
| Wait | What sits between a finished draft and a finished outcome? | The delay is in the work itself, not in an approval queue |
| Share | What do the agents all need to use? | Shared systems can handle the extra requests |
| Check | How will results be verified? | A written test or sampling rule exists for each output |
| Stop | Who can pause the team and how? | A named person can halt it and knows the fallback |

### Split

Take twenty recent cases and mark each step that needs the result of the one before. If most elapsed time sits in a single chain, one capable agent is likely the better choice. If it sits in many similar items, parallel agents have something to do. Our guide to [choosing your first AI automation project](/blog/how-to-choose-first-ai-automation-project) helps with picking the process.

### Wait

Compare total time from request to outcome with the time spent actively working. A large gap points to approvals, missing information or outside replies, which more agents do not shorten.

### Share

List each system, file and person that several agents would use at once. Check request limits, record locking and conflict handling.

### Check

Define a correct result before scaling. Some outputs can be checked by a rule, such as matching totals. Others need a person to review a sample. Budget for that checking.

### Stop

Name the person who can pause the agents and write what happens to work in progress. Our [outage recovery plan for AI automation](/blog/ai-automation-outage-recovery-plan) covers manual fallback.

## Controls to write down before the team grows

The report describes four security controls on its internal platform. They translate well into questions for any company.

| Control described in the report | What it means for a mid-size business |
| --- | --- |
| Every agent acts under a traceable identity | Each action can be linked to an agent or a person |
| Administrators can cut network access in sandboxes | There is a tested way to isolate an agent |
| A gateway blocks outbound traffic by default | Agents reach only approved services |
| Agents are separated by sensitivity of their work | An agent handling marketing cannot read payroll |

**Security baseline.** These are our recommendations, in addition to the report's controls:

- Give each agent the least privilege its task needs, under its own identity, separate from human and service accounts.
- Grant no unnecessary administrative or database superuser rights.
- Use scoped, short-lived credentials and isolate sensitive workflows from each other.
- Enforce permission boundaries outside the model, in the systems that hold the data. Agents cannot grant themselves additional authority.
- Alert a named person immediately on any unexpected privilege change.
- Treat content from documents, emails and other agents as untrusted input, so an injected instruction cannot widen what an agent may do.
- Set hard limits on new agents, spending, execution time and retries.
- Test the stop procedure and the rollback of changes before launch.

Our article on [identity, permissions and liability for AI agents](/blog/customers-ai-agents-identity-permissions-liability) looks at the identity side.

**Autonomy by action.** Set human involvement for each type of action. Reading and drafting can often run freely, while payments, contract commitments and deletions usually wait for a person. We cover this in [how much autonomy an AI agent should have](/blog/ai-agent-autonomy-human-in-the-loop).

Gartner's May 2026 release argues that governance should be proportional to autonomy. It forecasts that by 2027, 40% of enterprises will demote or decommission autonomous agents because of governance gaps found after incidents.

**Instructions between agents.** A request from one agent is not an approval from a person. Write which instructions an agent may accept from another.

**Personal data.** Each added agent may add another path for personal data subject to GDPR. Under the [GDPR on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj), Article 5 sets principles that include purpose limitation, data minimisation, storage limitation and confidentiality. In practice, give each agent only the data its purpose needs, restrict access and set retention periods, including for logs. Article 32 requires security measures appropriate to the risk. Where a supplier processes personal data on your behalf, a controller–processor agreement (Article 28) is needed.

**EU AI Act.** Obligations under the [EU AI Act on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), as amended, depend on the intended purpose, the risk classification and your organisation's role. Assess each use case; our [EU AI Act guide for smaller businesses](/blog/eu-ai-act-smb-compliance-2026) is a starting point. This article is not legal advice.

## A practical example

Illustrative scenario, not a specific Kubera client. We describe the design intent here, not a measured result.

A European wholesale distributor with around 120 staff receives product enquiries, price requests and supplier updates by email. One agent already sorts the inbox and drafts replies. The operations lead wants to add four more.

Applying the five gates shows that supplier updates are independent and can run in parallel. Price requests follow a chain: check stock, check terms, calculate, then get approval above a set discount. Adding agents to that chain would add handoffs without removing the wait.

The resulting design is deliberately modest:

- One coordinating agent classifies each message.
- Parallel agents process supplier updates and prepare record changes.
- A rule checks totals, product codes and dates before anything is saved.
- Price requests stay with a single agent.
- A named person approves discounts above the threshold and reviews a weekly sample.
- A cap limits how many agents one message can create.

## How to tell whether the extra agents help

Agree the measures and thresholds before the pilot, and record a baseline from several weeks of normal work. The thresholds below are examples, not universal benchmarks.

| Measure | What it shows | Example acceptance criterion |
| --- | --- | --- |
| End-to-end completion time | Whether people wait less | At least 20% shorter than baseline |
| Cost per accepted completed item | Whether the result is affordable | No more than baseline |
| Quality and rework | Whether speed costs accuracy | Rework rate no higher than baseline |
| Human review hours per 100 items | Whether checking is the new bottleneck | No higher than baseline |
| Security and permission violations | Whether boundaries hold | No unapproved access or privilege changes |

Add one agent or workstream at a time, so a change has an identifiable cause. Our guide to [measuring ROI from AI automation](/blog/how-to-measure-roi-ai-automation) shows how to set the baseline.

## What a finished item really costs

Output tokens are only one part of operating cost. Count input tokens at your model's prices, tool calls, infrastructure, coordination, retries, human review and rework.

All numbers below are illustrative assumptions for one month, not measured results or any provider's price list. Coordination and retries are included in the token volumes. Prices are EUR 2 per million input tokens, EUR 10 per million output tokens and EUR 35 per staff hour.

**One agent, 900 accepted items.** Input 30 million tokens costs EUR 60 and output 4 million costs EUR 40. Tools and infrastructure cost EUR 150, 40 review hours EUR 1,400 and 10 rework hours EUR 350. The total is EUR 2,000, or about EUR 2.22 per accepted item.

**Small team, 1,400 accepted items.** Input 90 million tokens costs EUR 180 and output 10 million costs EUR 100. Tools and infrastructure cost EUR 300, 55 review hours EUR 1,925 and 17 rework hours EUR 595. The total is EUR 3,100, or about EUR 2.21 per accepted item.

In this example the team adds capacity at almost the same unit cost. If review rose to 75 hours, the total would be EUR 3,800 and the unit cost about EUR 2.71. A full ownership view also spreads build and maintenance costs over the expected life of the system.

## What the report does not tell us

The findings are a valuable early signal, with clear limits:

- The data comes from a company that builds the models it studies.
- Its staff and tooling are far from those of a typical mid-size business.
- Task time estimates were produced by a Claude model, and the report calls them imperfect.
- The controlled tests are modelled on real work and are not the work itself.
- Models, software and team sizes changed during the same period, which makes attribution difficult.

Use it as a source of design questions. Your own pilot gives the answer on speed and cost.

## A first month plan

**Week one.** Choose one process where similar items wait in a queue. Record volume, handling time, cost, error types and review hours.

**Week two.** Run the five gates. Write the permission list, data access, stop procedure, agent limits and acceptance criteria.

**Week three.** Run a second agent on a narrow slice, with a person reviewing outputs before they take effect.

**Week four.** Compare against the baseline and the agreed criteria. Expand, redesign or stay with one agent. A security violation pauses the pilot until it is understood and fixed.

## Frequently asked questions

**Does adding more AI agents make work faster?** It can, when the work divides into parts that do not depend on each other. Returns usually diminish, and sequential tasks may gain little or get worse.

**What is a team scaling factor?** It describes how added agents translate into speed, using `S = k^λ`. Zero means no gain and one means each agent contributes fully. The reported tests ranged from 0.38 to 0.91.

**Does a mid-size business need thousands of agents?** No. A mid-size business may get value from one agent, or from a few with distinct jobs.

**How many agents should we start with?** Often one. Add more when measurements show waiting work that can be handled in parallel.

**Do more agents cost more?** Often, though not in a fixed ratio. In the report, the larger team used about 2.5 times the output tokens to reach a halfway target and about 1.14 times for a near final one. That is not total cost, which also includes input tokens, tools, infrastructure, review and rework.

**Who checks the work when agents produce more than people can read?** A combination usually fits: automatic rules for what can be tested, agent checks for consistency, and human review of samples and high consequence actions. Agent checks do not replace a named person who is accountable.

**Should agents approve each other's requests?** Routine, reversible steps can be handled between agents under written rules. Payments, contractual commitments and deletions are better approved by a person.

**What is the first sign that a team of agents is working badly?** Activity rises while finished outcomes do not. Growing numbers of approval requests, handoffs and records for each completed item are worth investigating.

**Does the research apply outside software?** The report includes antibody design and microscopy tests, and the preprint covers financial and planning tasks. A small pilot is the practical test for your own process.

## The takeaway

Larger agent teams can deliver results sooner. The gain depends on work that can be divided, shared resources that can cope and checking that keeps pace. A mid-size business that writes these down first can expand with confidence.

Kubera AI works as an implementation partner on these decisions. An engagement can include:

- A workflow and bottleneck assessment.
- Agent architecture and coordination design.
- A permission and data access matrix.
- A cost and quality baseline.
- A controlled pilot.
- Monitoring, acceptance criteria and a rollback plan.

See our [AI automation services](/services) or [contact Kubera AI](/contacts) to discuss the right scale for your process.

## Sources

- [Anthropic Institute, Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents), 15 December 2026. Vendor-conducted technical report.
- [Kim and colleagues, Towards a Science of Scaling Agent Systems](https://arxiv.org/abs/2512.08296), preprint, version 3, April 2026.
- [Eurostat, Use of artificial intelligence in enterprises](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises), 2026 survey data.
- [Eurostat, 1 in 3 EU businesses used AI in 2026](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2), news release, 15 December 2026.
- [Gartner, AI agent governance press release](https://www.gartner.com/en/newsroom/press-releases/2026-05-26-gartner-says-applying-uniform-governance-across-ai-agents-will-lead-to-enterprise-ai-agent-failure), 26 May 2026.
- [European Union, General Data Protection Regulation](https://eur-lex.europa.eu/eli/reg/2016/679/oj), Regulation (EU) 2016/679.
- [European Union, Artificial Intelligence Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), Regulation (EU) 2024/1689.

[Discuss your automation project →](/contacts)
