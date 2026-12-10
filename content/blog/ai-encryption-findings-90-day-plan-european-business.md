---
title: "AI Found Weak Spots in Some Encryption. Here Is What a European Business Does Next"
slug: "ai-encryption-findings-90-day-plan-european-business"
description: "Agencies see no immediate widespread threat to current encryption. What changed in December 2026 and a 90-day post-quantum plan."
seoTitle: "AI and Post-Quantum Encryption: 90-Day Plan for EU Business"
metaDescription: "Agencies see no immediate widespread threat to current encryption. What changed in December 2026 and a 90-day post-quantum plan."
excerpt: "In early December 2026, AI labs and security agencies said some encryption in use today has weaknesses, and that the move to post-quantum standards should speed up. This article explains the basics, separates confirmed facts from rumours, and gives a calm 90-day plan."
date: "2026-12-10"
publishedAt: "2026-12-10"
tags: ["cybersecurity", "post-quantum cryptography", "ai automation", "european business"]
status: "published"
language: "en"
category: "AI Automation"
---

# AI Found Weak Spots in Some Encryption. Here Is What a European Business Does Next

There is no reason to assume that something in your company stopped working last week. Your website still loads over HTTPS, your VPN still connects, and your invoicing automation still sends its files. What changed in the first days of December 2026 is a planning assumption: the date by which you should know where your encryption lives, who can change it, and whether a supplier has a migration plan.

If you run a business of 20 to 500 people, you need a short, factual briefing and a plan that fits into ordinary IT work, not a cryptography degree. The agencies we quote say that, on current information, there is no immediate and widespread threat to everyday business encryption, and that now is a good time to prepare. Neither statement guarantees the security of every individual system. Both can be true. This article is not legal advice.

## Cryptography in plain words

Cryptography is the set of mathematical methods that keep digital information private, unaltered and attributable. It does several related jobs:

- Encryption protects confidentiality by turning readable data into scrambled data that only the holder of a key can read.
- Hashes and authenticated-encryption checks help detect changes.
- Digital signatures and certificates support integrity and authentication: they help software confirm that a website, supplier or document is genuine.
- Key-establishment methods let parties agree a shared key before symmetric encryption carries the bulk traffic.

Symmetric cryptography uses one shared secret key and is fast, so it protects bulk data such as a stored backup or a video call. Public-key cryptography uses a pair of keys. It is slower and is used for key establishment and signing. When your browser opens a secure page, public-key methods set up the connection and symmetric methods carry the traffic.

The December statements do not name the affected algorithms. RSA and elliptic-curve cryptography are widely used public-key families, while the newer post-quantum standards depend on different mathematical problems. It would be unsupported to infer from the statements that RSA, a particular elliptic curve, or any named algorithm has been broken. Symmetric encryption, signatures, authentication and key establishment also have different failure modes; a weakness in one does not automatically compromise the others.

## Where cryptography hides in a business

- HTTPS on your website and customer portal, and your VPN
- electronic signatures on contracts and invoices
- API connections and webhooks between your CRM, accounting, shop and automation tools
- password managers, single sign-on, encrypted backups and laptop disks
- firmware in printers, cameras and door controllers

Most of this is run by your cloud provider, software vendors and host, so much of the work is asking the right questions. Cryptographic methods also age, and replacing one is routine maintenance. NIST published its first three finalised post-quantum standards in August 2024, including ML-KEM in FIPS 203.

Do not build your own cryptography. Use standardised algorithms through maintained libraries and trusted providers.

## Two reasons to move, not one

Until this month, the main reason to move to post-quantum cryptography was the quantum computer. A large enough quantum computer, if one is built, could break some current public-key systems. Agencies such as the UK NCSC and the US NSA also point to a quieter risk: an adversary can collect encrypted data today and decrypt it later when the capability exists. This is often shortened to harvest now, decrypt later. It matters mostly for information that must stay confidential for many years.

The new reason, which German reporting attributes to the BSI, is progress of AI models in mathematics. The practical consequence is the same under either account, with less certainty about the calendar: start preparing and make systems easier to change.

## What happened, in order

The table lists what we could verify as of 10 December 2026. The final column distinguishes a publisher page from a press account.

| Date | Who | What was said | How we checked |
|---|---|---|---|
| 30 Nov, US time | Anthropic and the Cryptography Incident Review Group | Four theoretical papers on lattice cryptography. Press reports say an independent panel assessed this as not a practical break of NIST standards ML-KEM and ML-DSA. | ANSSI notice read directly; the rest via press reports |
| 2 Dec | US ONCD, NSA and CISA | A joint statement says AI companies disclosed discoveries affecting some cryptography in use; it names no algorithm and says there is no immediate and widespread threat. | Publisher PDF read directly |
| 2 Dec | UK NCSC | Organisations should follow its migration timelines, with highest-priority actions completed by 1 January 2031. | Publisher page seen as a search excerpt |
| 3 Dec | Germany, BSI | Press accounts say the BSI advised moving quickly and consistently to quantum-safe cryptography without claiming an acute danger. | Press account, supported by a Bitkom release |
| 3 Dec | Google Chrome | Chrome intends to stop trusting certificate-authority keys using ECDSA P-256 from 15 March 2027. The post does not say AI broke the algorithm. | Publisher page read directly |
| 3 Dec | Cloudflare | Its vendor plan brings its full post-quantum target forward from 2029 to 2027. | Publisher page and vendor statement |
| 4 Dec | France, ANSSI | No immediate practical implication from the recent results; end of 2030 remains for sensitive systems. | Publisher page read directly |
| 5 Dec | OpenAI and Anthropic | A joint statement says weaknesses were found separately in some cryptography, NIST post-quantum standards are unaffected, and its own migration moved to the first half of 2027. | Publisher page read directly |

Two separate stories are easy to mix up. The first is Anthropic's lattice papers, theoretical results about the mathematics behind some post-quantum standards. ANSSI calls the attack theoretical, needing an enormous quantum computation, and says it does not improve on the best known attacks against NIST's parameters. The second is the weaknesses in the OpenAI and Anthropic joint statement, which says they are unrelated to those papers, were present before the models found them, were found while testing unreleased models, and were promptly reported to the US government. The statement does not disclose the algorithms or technical details.

## What is confirmed and what is not

Confirmed by publishers we read directly: OpenAI and Anthropic say they separately found weaknesses in some cryptography used online, and that NIST's post-quantum standards do not share them. The US agencies and ANSSI say there is no immediate and widespread threat, or no immediate practical implication, on current information. Authorities recommend migration planning, hybrid designs and the ability to change algorithms.

Not public, so not usable as fact: which algorithm or algorithms the joint statement refers to, the technical details of those weaknesses, and how much computation any practical attack would need. Rumours that 256-bit elliptic curves are involved, or that an older government attack was rediscovered, remain rumours. Chrome's decision concerns certificate-authority keys; reading a specific broken algorithm into it is inference.

## What European authorities actually say

**Germany, BSI.** According to press coverage of its 3 December release, the BSI advises companies, authorities and other organisations to migrate quickly and consistently. It lists inventory, risk assessment, prioritisation and implementation. Bitkom calls the warnings a wake-up call rather than a reason to panic.

**France, ANSSI.** On 4 December the agency sees no immediate practical implication from the recent results, keeps the end of 2030 for migrating sensitive systems, and encourages organisations in every sector to treat the transition as a high priority. It recommends hybrid designs and crypto-agility.

**European Union.** The coordinated roadmap, adopted by Member States in June 2025, asks every Member State to start the transition by the end of 2026 and to move high-risk use cases no later than the end of 2030. It is addressed to Member States and does not by itself set a deadline for your company, though national and sector rules may.

## Kubera AI planning heuristic: Shelf life, Owner, Path, Criticality

Kubera AI planning heuristic, not a universal benchmark. It is not a validated method. It is a way to order questions, and your security adviser may weigh things differently.

For each system on your list, ask:

- **Shelf life.** How long must the data stay confidential while you hold it?
- **Owner.** Who can change the encryption method: you, your vendor, or no one?
- **Path.** Does data cross the public internet, sit in backups and archives that could be copied later, or pass through exposed credentials and unsupported devices? A public path, a long-lived archive or an unknown update path raises priority.
- **Criticality.** What happens if someone can forge or alter this, not only read it? Signing keys, authentication certificates, VPN and single sign-on credentials, payment approvals and signed invoices matter immediately.

Path must affect the decision, not just the inventory. A system with a public-facing path, exposed credential, unsupported device or known vulnerability can require action before 2027 even when its data has a short shelf life. Then place each system in one of three lanes:

| Lane | Typical profile | What you do |
|---|---|---|
| Ask now | Long shelf life or high criticality, and the vendor or no one owns the change; or an exposed/unsupported path | Write to the vendor this month, remediate known issues, and record the answer |
| Plan for 2027 | Long shelf life or high criticality, and you own the change with no urgent vulnerability | Put it into the 2027 work plan with a named person |
| Watch | Short shelf life, low criticality, and no signing or login role | Note it and revisit at the next annual review |

A short shelf life does not mean low risk. Anything that signs, authenticates or approves belongs in the first two lanes.

## Shelf life is not set by GDPR

Three separate questions apply. First, which statutory retention duties apply to this record, for example accounting documents? These differ by country and record type. Second, how confidential must the data stay while you hold it? Third, storage limitation and data minimisation under Article 5 of GDPR: personal data should be kept no longer than necessary and limited to what is necessary. Deleting unnecessary data reduces future exposure, but it does not erase copies already obtained by a third party. Article 28 applies where a controller–processor relationship exists; Article 32 concerns appropriate security.

## The 90-day plan

### Weeks 1 and 2: build the list

Create one shared table, one row per system. An integration and credential inventory supports the cryptographic inventory but does not replace a complete one. Do not put passwords, private keys, tokens or other actual secrets in it.

| Field | Example entry |
|---|---|
| System | Invoicing automation |
| Where cryptography appears | API connection to accounting, signed PDFs |
| Algorithms, protocols, certificates and library | Record what is known, not secret values |
| Operator and update owner | Vendor A, and our integration partner |
| Shelf life and criticality | Several years; high if invoices are signed |
| Who can change the method | Vendor |
| Vendor statement received | No |

Start with systems that hold customer data, financial data or credentials. If you already track AI tools, reuse the list from our guide to [shadow AI risk for European businesses](/blog/shadow-ai-business-risk-europe). Service accounts and agent permissions belong on it too; see [how customers' AI agents arrive with identities and permissions](/blog/ai-agents-taking-orders-from-other-agents).

### Weeks 3 to 6: ask vendors in writing

Send these questions to each vendor on the Ask now lane:

- Do you have a published plan and dates for post-quantum cryptography?
- Do you support hybrid key exchange for connections to your service?
- Which parts of our data do you store, and with which encryption methods?
- Can we rotate keys and credentials without downtime?
- Will you tell us in writing before you change the cryptographic measures that protect our data?

For personal data subject to GDPR, a controller–processor agreement under Article 28 is the natural place to ask for security measures in writing where the relationship is one of controller and processor. This article is not legal advice.

Google's own post says Chrome intends to stop trusting certificate-authority keys using ECDSA P-256 as of 15 March 2027. This concerns CA keys, not every end-entity server key. Sites whose certificates chain to such an authority may need a new certificate from their CA and visitors may see a full-page warning. Check the chain with your certificate authority or host. Google also recommends moving server keys away from ECDSA P-256 and adopting hybrid ML-KEM key agreement. Those are recommendations and planned trust-policy changes, not evidence that AI broke ECDSA P-256.

### Weeks 7 to 12: decide and calendar

Sort rows into the three lanes, assign one named owner per Ask now and Plan for 2027 row, and set review dates. Add purchasing rules: prefer products that update cryptography through ordinary software updates, and ask about post-quantum support before signing multi-year contracts. Do not postpone urgent remediation of a known vulnerability merely because a broader migration is planned.

### What you hold on day 90

- A documented register of cryptographic dependencies, one row per system
- A risk assessment using the four questions, with every system placed in a lane
- Vendor answers on file, or a note of who did not reply
- Named owners and review dates for every Ask now and Plan for 2027 row
- A migration plan for the 2027 rows, with a first budget estimate and timeline based on vendor answers

No system has to be replaced in the first 90 days for the plan to have worked.

## What not to do

Do not panic-replace. Do not buy on the word quantum-safe alone. Ask which standard and version are used, whether the design is hybrid, and who updates it. Do not plan around rumours. Until an authority names an affected algorithm, a plan built on one is a guess.

## What this means for automation

Automation projects connect many systems, and each connection carries data over an encrypted channel and often uses a key or token. Keep an up-to-date list of integrations, credentials and owners; it supports the crypto inventory and the recovery plan but is not complete cryptographic discovery. Keep secrets in one managed place so rotating a key is a task rather than a hunt. Where agents send each other instructions, authenticate the messages.

None of this requires you to stop using AI tools. The questions in our guide to [AI data safety for European businesses](/blog/ai-data-safety-european-businesses) and the review habits in our look at the [autumn wave of AI-found vulnerabilities](/blog/vulnerability-wave-october-2026-ai-automation-security) sit naturally beside the encryption questions above. [Planning recovery when an automation fails](/blog/ai-automation-outage-recovery-plan) is the operational companion to this plan.

## Illustrative scenario: a 60-person wholesaler

Illustrative scenario, not a specific Kubera client. We describe the design intent here, not a measured result.

A European wholesaler with 60 staff runs a hosted web shop, a CRM, invoicing automation, a VPN between two warehouses, a supplier portal and cloud backups. The operations manager spends two afternoons on the inventory. Invoices are kept for a long period because accounting rules require it, and they are signed, so they get a long shelf life and high criticality; the vendors own the change, so those rows go to Ask now. Customer records beyond what any rule requires are reviewed first under storage limitation. The VPN appliance has an unknown update policy, so one email goes to its supplier. The host manages the shop's certificates, so the manager asks about the March 2027 Chrome change. The newsletter lands in Watch.

By week twelve the company holds a register, a lane for every system, vendor replies, named owners and a 2027 plan with the VPN decision. The design intent is that it knows who to call about each dependency.

## US note

This section is labelled US because it describes American sources. The NSA advised owners, operators and vendors of US National Security Systems on 2 December to accelerate their move to post-quantum cryptography; press coverage says it applies to those systems, not to all organisations. A US executive order from June 2026 sets targets for certain federal systems. These are context for European readers, not obligations for European companies.

## How Kubera AI can help

Kubera AI builds and maintains automations for European businesses. We are not a cryptography lab, and we do not provide cryptographic research, certification or legal advice. As possible agreed project deliverables, our work can include:

- automation audits
- integration documentation
- secure credential management
- key and credential rotation planning
- backup and recovery planning
- resilient automation architecture

We make no claim of measured results. Client communication is written, so questions and answers sit in one record.

## FAQ

### Is my company's data at risk today?

US agencies and ANSSI say that, on current information, there is no immediate and widespread threat to the cryptography in everyday use, and the BSI is reported to say the same in substance. They also recommend migration planning. These statements are as of 10 December 2026 and can change.

### Which algorithm was affected?

That has not been made public. The joint statement from OpenAI and Anthropic refers to some cryptography without naming it. It is not safe to infer RSA, elliptic curves or another named algorithm.

### Do I need to replace my VPN, certificates or software now?

Not by default. Ask vendors for their plans, check the March 2027 certificate-chain question with your host, and add long-lived devices to your 2027 plan. Remediate a known vulnerability or exposed credential immediately.

### What is post-quantum cryptography?

It is cryptography designed to resist attacks from quantum computers and ordinary computers. NIST finalised its first three standards in August 2024, including ML-KEM in FIPS 203, and they rely on different mathematical problems from RSA and elliptic curves.

### What does harvest now, decrypt later mean?

It means collecting encrypted data today in the hope of reading it later. It matters for data that must stay confidential for many years. Signatures and logins carry a different risk, which is why the heuristic has a criticality question.

### What is crypto-agility?

It is the ability to change an encryption method without rebuilding a system. In practice it means updatable software, central key management and documented dependencies.

### Does EU law require my company to migrate now?

The EU roadmap is addressed to Member States, and its first milestone, starting the transition by the end of 2026, is theirs. National and sector rules may reach your company. GDPR Articles 5, 28 and 32 concern data principles, processor relationships where applicable, and security; they do not create a universal multi-year retention duty. This article is not legal advice.

### Does this change how we use AI tools?

No. The cryptography sits under the tools, in connections and storage run by vendors. Ask vendors the questions above and keep your integration and dependency list current. For an agreed resilience project, [discuss your automation project](/contacts).

## Sources

Publisher pages and documents checked for this revision, with the limitations stated in the article:

OpenAI and Anthropic, joint statement, 5 December 2026: https://openai.com/index/joint-statement-recent-advances-cryptography/

ONCD, NSA and CISA, joint statement, 2 December 2026: https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf

ANSSI, notice, 4 December 2026: https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/

Google Chrome Security Team, 3 December 2026: https://blog.google/security/keeping-https-connections-safe-in-chrome/

Cloudflare, Project Quantum Leap, 3 December 2026, a vendor plan: https://blog.cloudflare.com/project-quantum-leap/

Bitkom, press release, 8 December 2026: https://www.bitkom.org/Presse/Presseinformation/Verschluesselung-Unternehmen-Verwaltungen-muessen-handeln

European Commission, coordinated implementation roadmap, 23 June 2025: https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography

NIST, FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard, 13 August 2024: https://csrc.nist.gov/pubs/fips/203/final

European Commission, GDPR principles: https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/principles-gdpr

Regulation (EU) 2016/679, consolidated text, EUR-Lex: https://eur-lex.europa.eu/eli/reg/2016/679/oj

US executive order, June 2026, on advanced cryptographic attacks: https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/

UK NCSC, advice on urgent migration, seen as a search excerpt: https://ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography

Press account of the BSI release: https://www.it-daily.net/shortnews/bsi-warnt-vor-ki-mathematik

Press account of the NSA advisory: https://www.csoonline.com/article/4256210/nsa-urges-immediate-post-quantum-shift-after-ai-labs-report-cryptography-breakthroughs.html

Review group assessment: https://campustechnology.com/articles/2026/12/07/academic-and-industry-researchers-join-forces-to-advise-on-ai-security.aspx

Review group membership report: https://theblock.co/news/ecosystems/2026-11-29-leading-cryptography-researchers-launch-group-for-disclosing-cryptographic-breaks-447622

[Discuss your automation project →](/contacts)
