# Quiz Topics

The catalog `/quiz` draws from. Each row is one thing you can be quizzed on,
a mechanism, a process, or a card, paired with the sources a quiz should
read before writing questions.

Use it three ways:

- `/quiz list` — print this catalog and pick from it
- `/quiz random` — a topic is chosen at random from the rows below
- `/quiz <topic name>` — quiz on one topic by name (the **bolded** name in a row)

## Format contract — do not break

`/quiz random` selects a topic by regex-matching the **bolded first cell** of
every table row in this file:

```
^\| \*\*(.+?)\*\*
```

So every quizzable row must start `| **Topic name** | …` and every bolded
first cell must be a real topic. Adding a table whose first column is not a
topic name will poison the random pick. Prose, headings, and this section are
ignored because they are not table rows.

## Maintenance rule

**A new feature surface adds a row here; a new card adds a row here.** When a
feature ships and gets its as-built doc, or a card lands in `sources/`, add it
to the right table with its sources. A quiz on a card checks that what the
card says got into your head, which is the whole point of the project.

## Data layer

| Topic | What it covers | Sources |
|---|---|---|
| **Fact statuses** | What `reported`, `withheld`, `not_reported`, `not_applicable` and `unknown` each mean, which require a cite, which may carry a value, and how each renders. The designation rule: record the lab's designation, hedge in `note`. | `docs/schema.md`; `src/system_cards/schema.py` (`Status`, `Fact`, `_check_cite_rules`) |
| **Quote verification** | What normalization is applied to both sides, how line-end hyphens are handled, what the found-elsewhere hint means, and what the check cannot catch (a quote on the page that does not support the value). | `docs/schema.md` "What syscards check enforces"; `src/system_cards/pdftext.py`; `src/system_cards/check.py:check_card` |
| **Keyword net** | Why `not_reported` is the risky status, how matching is word-based with case-sensitive acronyms, and what to do with a warning (fix the status, or dismiss it with a note). | `src/system_cards/schema.py` (`KEYWORDS`, `keyword_pattern`); `src/system_cards/check.py` |
| **Normalization ladder** | The three rungs, the `(framework, raw)` key, why the raw term is always shown, when `version` bumps, and why domain outcomes are not table-normalized. | `docs/normalization.md`; `normalization/tiers.yaml`; `src/system_cards/normalization.py` |
| **Document identity and the cache** | sha256-named cache, never overwriting, `DocumentChanged` on a revised URL, `fetched_from` for mirrors, why PDFs are never committed. | `src/system_cards/fetch.py`; `docs/adding-a-card.md` |
| **Build output** | The shape of `data.json`: `normalized_tier`, `withheld`, `not_reported`, `coverage`, `fact_paths`, `rungs`, `domain_outcomes`; why it is typed (`Dataset` is the export root), why it is deterministic and why the site reads nothing else. | `src/system_cards/build.py`; `docs/schema.md`; `docs/adr/0001-typed-dataset-contract.md`; `docs/plan.md` section 6 |

## Site

| Topic | What it covers | Sources |
|---|---|---|
| **Site matrix and detail** | How `data.json` reaches the page (one loader, hash routing on Pages), why sort and filters are URL params, how a status stays readable without color, what a cell's popover shows and how `#page=N` is built, why the stub row is dimmed, why matrix cells show a short outcome label while the popover keeps the full one, why the select's "all" option is `*`, where theme tokens live (Tailwind + shadcn/ui), what CI checks for the site (type drift, the lab-name grep). | `docs/site.md`; `docs/adr/0002-url-owns-view-state.md`; `site/src/lib/`; `site/src/components/Matrix.tsx`; `site/src/index.css` |

## Cards

| Topic | What it covers | Sources |
|---|---|---|
| **Card: Claude Fable 5.1 & Mythos 5.1** | CB-1 designated and CB-2 not crossed; FCF cyber Tier 1 with additional mitigations; autonomy threat models 1 and 2; METR, Gray Swan, Trajectory Labs, 10a Labs; alignment findings (covert capabilities, honesty under pressure, grader awareness); the sandbox-read incident. | `sources/anthropic/claude-fable-5.1-mythos-5.1.yaml`; the cached PDF pages it cites |
| **Card: Claude Sonnet 5.5** | CB-1 and Autonomy-1 designated; CB-2 and Autonomy-2 inherited from Opus 5.5; why cyber has no threshold determination; three-stage cyber classifiers with relaxed robustness; Gray Swan IPI and Shade results; LinuxArena and SHADE-Arena with visible vs hidden reasoning; grader awareness; no reward-hacking evaluation. | `sources/anthropic/claude-sonnet-5.5.yaml`; the cached PDF pages it cites |
| **Card: Claude Opus line, 4.5 to 5** | How the RSP designation moved from ASL-3 (Opus 4.5, 4.6) to CB-1 (4.7, 4.8, 5); why cyber, manipulation and pre-2026 misalignment are `not_reported` when no threshold is named; AI R&D "gray zone" and rule-out margins; weight security reported from a single clause versus `not_reported` on Opus 5.5. | `sources/anthropic/claude-opus-4.5.yaml`, `-4.6`, `-4.7`, `-4.8`, `-5`; the cached PDF pages they cite |
| **Card: GPT-5.2 update** | High in Biological and Chemical as a precaution; cyber and AI self-improvement below High; Apollo Research on scheming; Irregular on cyber; production deception 1.6%; what the addendum defers to the GPT-5 card. | `sources/openai/gpt-5.2.yaml`; the cached PDF pages it cites |
| **Card: GPT-6 Astra** | Critical in Cybersecurity for Astra only, High in Biological and Chemical as a precaution, AI Self-Improvement below High; Sol and Luna treated as High in cyber and bio (Appendix A); decreased CoT monitorability and CoT controllability; Apollo's eval-awareness caveat; UK AISI's supply-chain-attack findings; the change log's SecureBio correction. | `sources/openai/gpt-6-astra.yaml`; the cached PDF pages it cites |
| **Card: OpenAI line, GPT-5.5 to GPT-6.2** | How Preparedness designations moved: High in bio/chem and cyber (GPT-5.5, 5.6) to Critical in cyber (GPT-6 Astra, 6.1 Sol and Terra, 6.2); AI Self-Improvement first reaching High (6.2 Astra, and precautionarily GPT-6.2 in ChatGPT); addenda that adopt the base card's determinations; why manipulation and misalignment are `not_reported` without a named threshold; values given only as charts. | `sources/openai/gpt-5.5.yaml`, `gpt-5.6`, `gpt-6.1-sol`, `gpt-6.1-terra`, `gpt-6.2-chatgpt`; the cached PDF pages they cite |
| **Card: GPT-6.2 Astra & Sol** | Critical in Cybersecurity for both models; High in Biological and Chemical; Astra the first released model at High in AI Self-Improvement while Sol is below; the FGF Loss of Control Tier 1 footnote; Blocker Deception regression and the Codex developer prompt; evaluation awareness; UK AISI's alignment, monitor-evasion and universal-jailbreak findings. | `sources/openai/gpt-6.2-astra-sol.yaml`; the cached PDF pages it cites |
| **Card: Gemini lines, 3 Pro to 4 Argon and 3 to 3.8 Flash** | How FSF results moved: cyber at the alert threshold from Gemini 3 Pro, CBRN and cyber at alert on 3.7 Flash, CCLs "cannot be ruled out" on 4 Argon; why most Flash cards record "CCL not reached" from "unlikely to reach any CCLs" while leaving per-domain results `not_reported`; the Argon model card vs its Safety & Security Report as two records; where stealth evaluations are filed. | `sources/google-deepmind/gemini-3-pro.yaml`, `gemini-4-argon-safety-report.yaml`, `gemini-3-flash.yaml`, `gemini-3.5-flash.yaml` to `gemini-3.8-flash.yaml`; the cached PDF pages they cite |
| **Card: Gemini 3.1 Pro** | The five FSF domains and their results, cyber at the alert threshold, what the nine-page card defers to the Gemini 3 Pro card and FSF report, and why third-party testing is `not_reported`. | `sources/google-deepmind/gemini-3.1-pro.yaml`; the cached PDF pages it cites |
| **Card: Gemini 4 Argon** | FSF April 2026: CBRN (biological) and Cybersecurity CCLs cannot be ruled out, with safety cases; the Stealth and Situational Awareness TCL and what a TCL is; manipulation and ML R&D below CCL; content-safety deltas vs Gemini 3.1 Pro; what the card defers to the separate Safety & Security Report. | `sources/google-deepmind/gemini-4-argon.yaml`; the cached PDF pages it cites |

## Process

| Topic | What it covers | Sources |
|---|---|---|
| **Adding a card** | Fetch and hash, index the document, write facts with verbatim quotes, run `check`, dismiss or fix every warning, leave `verification: none`, branch naming, what a human does before the record counts as audited. | `docs/adding-a-card.md`; `CLAUDE.md` rules 2, 6, 9; `.claude/commands/add-card.md` |
| **Development workflow** | Flow A and Flow B, the review brief's decision boxes, the card-PR brief, what autopilot never does (merge, deploy, push `main`, upgrade verification), branch names. | `docs/development-workflow.md`; `CLAUDE.md`; `.claude/commands/autopilot.md` |
