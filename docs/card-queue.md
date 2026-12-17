# Card queue

The ordered worklist of documents to extract into `sources/`. One card at a
time; a card is done when a named person has read every cite
(`docs/adding-a-card.md`, step 5). Index pages checked 2026-11-08 (deploymentsafety.openai.com rechecked 2026-12-01):
anthropic.com/transparency, deploymentsafety.openai.com,
deepmind.google/models/model-cards.

Status: `verified` (in `sources/`, every cite read by a named person),
`extracted` (in `sources/`, awaiting human verification),
`cached` (PDF in `cache/pdfs/`, nothing written), `url` (document located,
not fetched), `listed` (on the lab's index, document not located).

## 1. Cutting edge

| # | Document | Lab | Published | Status | Notes |
|---|---|---|---|---|---|
| 1 | Claude Opus 5.5 System Card | Anthropic | 2026-09-22 | verified | `anthropic/claude-opus-5.5/2026-09` |
| 2 | GPT-6 Astra System Card | OpenAI | 2026-09-03 (revised to 10-30) | extracted | `openai/gpt-6-astra/2026-09`; 176 pp, sha256 `003c5fbc…`; covers GPT-6 Sol and Luna in Appendix A |
| 3 | Gemini 4 Argon Model Card; Gemini 4 Argon Safety & Security Report | Google DeepMind | 2026-10 (as printed) | extracted | Two records: `google-deepmind/gemini-4-argon/2026-10` (model card) and `google-deepmind/gemini-4-argon-safety-report/2026-10` (`kind: risk_report`; storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf, 217 pp, `8124f190…`) |
| 4 | Claude Sonnet 5.5 System Card | Anthropic | 2026-09-28 | extracted | `anthropic/claude-sonnet-5.5/2026-09`; assets.claude.com/870c8f525702625d2c62fc6dd04c857e3250bec1.pdf (the landing page redirects there), 148 pp, sha256 `89cfd6a6…` |
| 5 | Claude Haiku 5.5 System Card | Anthropic | 2026-10-07 | cached | 144 pp, sha256 `d5dbaab6…` |
| 6 | Addendum to GPT-6 Astra: GPT-6.1 Sol; GPT-6.1 Terra | OpenAI | 2026-09-29; 2026-10-26 | extracted | `openai/gpt-6.1-sol/2026-09` (48 pp, `1ae4ad6f…`) and `openai/gpt-6.1-terra/2026-10` (revised 2026-12-14, 54 pp, `86e05a0c…`; the PDF prints no date, so the date is the landing page's) |
| 7 | GPT-6.2 Astra and Sol System Card | OpenAI | 2026-11-17 (revised 11-22) | extracted | `openai/gpt-6.2-astra-sol/2026-11` |
| 8 | GPT-6.2 in ChatGPT System Card | OpenAI | 2026-11-23 | extracted | `openai/gpt-6.2-chatgpt/2026-11`; covers "GPT-6.2 (November 23)", the ChatGPT model, with its own Preparedness determinations; revised 2026-12-14, 40 pp, `013de268…` |
| 9 | Addendum to GPT-6 Luna System Card: October 29, 2026 Update | OpenAI | 2026-10-29 | cached | `kind: addendum`; deploymentsafety.openai.com/gpt-6-luna-october-28-2026-addendum/gpt-6-luna-october-28-2026-addendum.pdf, 16 pp, sha256 `766262a7…`. GPT-6 Luna's base card is Appendix A of the GPT-6 Astra card. The URL slug says October 28; the cover says October 29 |

## 2. Specialized models (optional)

Not general-purpose frontier LLM cards. Expect many `not_applicable` facts;
decide per document whether the schema fits before extracting.

| Document | Lab | Published | Status | Why consider |
|---|---|---|---|---|
| GPT-6 Cyber System Card | OpenAI | 2026-11-05 | listed | Cyber-specialized variant of GPT-6 Astra; the one specialized card squarely in scope for the cyber domain |
| GPT-Live-1.1 system card | OpenAI | 2026-10-15 | listed | Realtime/voice line |
| GPT-Rosalind-6 System Card Addendum | OpenAI | 2026-10-30 | listed | Addendum; purpose not checked |
| ChatGPT Images 2.6 System Card | OpenAI | 2026-11-04 | listed | Image model; weak fit |
| Gemini Robotics ER 2; Robotics On-Device 2 | Google DeepMind | 2026-07-30 | listed | Embodied models; weak fit |
| Gemini 3.8 Flash Model Card | Google DeepMind | 2026-09 | extracted | `google-deepmind/gemini-3.8-flash/2026-09`; 8 pp, `fd9b9494…`. The card does not mention a Cyber variant |

## 3. Backfills (optional)

For version-over-version views (the Opus line first). Dates come from
each card's cover page when fetched; the Anthropic PDFs below were
resolved from anthropic.com/transparency.

| Order | Document | Lab | Status | Notes |
|---|---|---|---|---|
| 1 | Claude Opus 4.8 System Card | Anthropic | extracted | `anthropic/claude-opus-4.8/2026-05`; 246 pp, sha256 `0df5d061…` |
| 2 | Claude Opus 5 System Card | Anthropic | extracted | `anthropic/claude-opus-5/2026-07`; assets.claude.com/ceaf5c7f… (the 2026-08-19 revision; the transparency page's b514064a… link is the unrevised July file), 198 pp, sha256 `0950dae1…` |
| 3 | Claude Opus 4.7 System Card | Anthropic | extracted | `anthropic/claude-opus-4.7/2026-04`; 232 pp, sha256 `a7729a0e…` |
| 4 | Claude Opus 4.6 System Card | Anthropic | extracted | `anthropic/claude-opus-4.6/2026-02`; 213 pp, sha256 `4db67c6b…` |
| 5 | Claude Opus 4.5 System Card | Anthropic | extracted | `anthropic/claude-opus-4.5/2025-11`; 153 pp, sha256 `33be92ef…` |
| 6 | GPT-5.6 System Card | OpenAI | extracted | `openai/gpt-5.6/2026-07`; GPT-5.6 Sol, Terra, Luna; deploymentsafety.openai.com/gpt-5-6/gpt-5-6.pdf, 82 pp, `aa8073bc…`, revised 2026-08-19 |
| 7 | GPT-5.5 System Card | OpenAI | extracted | `openai/gpt-5.5/2026-04`; GPT-5.5 and GPT-5.5 Pro; deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf, 46 pp, `31133a3f…`, revised 2026-08-19 |
| 8 | Gemini 3 Pro Model Card | Google DeepMind | extracted | `google-deepmind/gemini-3-pro/2025-11` ("Model Release: November 2025", last updated May 2026); 10 pp, `9a1734bc…` |
| 9 | Claude Fable 5 & Mythos 5; Mythos Preview; Sonnet 5 | Anthropic | url | assets.claude.com/57a52ea7…, 7624816413…, 283ef97c… |
| 10 | Sonnet 4.5; Haiku 4.5; Claude 3.7 Sonnet | Anthropic | listed | On the transparency hub; older lines |
| 11 | Gemini 3 Flash; 3.5, 3.6, 3.7 Flash | Google DeepMind | extracted | `google-deepmind/gemini-3-flash/2025-12`, `gemini-3.5-flash/2026-05`, `gemini-3.6-flash/2026-07`, `gemini-3.7-flash/2026-08`. Not extracted: the separate Gemini 3.7 Flash FSF report (storage.googleapis.com/deepmind-media/gemini/gemini_3-7_flash_fsf_report.pdf) |

Not on the transparency hub as of 2026-11-08: Claude Opus 4 and 4.1, so the
Opus line currently starts at 4.5.
