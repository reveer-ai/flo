# flo-delegate model evidence

For maintainers of `skills/flo-delegate/references/models.md`. It doesn't ship: `flo init` copies only `skills/`. Everything here was checked on 2026-12-19 against the sources at the end, and every claim in models.md traces to it. A fresh-agent review on 2026-12-19 found the earlier draft showed quality and cost only at max effort; models.md now measures every model at every effort.

Vendor benchmarks run on the vendor's own harness and effort levels, so cross-vendor comparisons from them are directional. Artificial Analysis (AA) measures all eight models the same way, so models.md leans on it for comparisons, and on vendors for positioning and caveats.

## Lineup and prices

The newest of each line on 2026-12-19: Claude Haiku 5.5 (2026-10-07), Sonnet 5.5 (2026-09-28), Opus 5.5 (2026-09-22) and Fable 5.2 (2026-11-09); GPT-6 Luna (2026-09-22), GPT-6.1 Terra (2026-10-26), GPT-6.2 Sol (2026-11-17) and GPT-6.3 Astra (2026-12-11). No other Claude or GPT model shipped in December. GitHub Copilot lists the same four GPT models as the newest of their lines.

Prices per 1M tokens, from GitHub's models-and-pricing page (vendor list price), confirmed on each vendor's page:

| Model | Input | Cached | Cache write | Output | Long prompts |
|---|---|---|---|---|---|
| Haiku 5.5 | $0.10 | $0.01 | $0.125 | $0.50 | Over 100K: $0.50 / $0.05 / $2.50 |
| Luna | $0.10 | $0.01 | $0.125 (30 min) | $0.50 | Over 272K: 2× input and cache, 1.5× output, whole request |
| Terra | $1 | $0.05 | $1.25 (30 min), $2.50 (12 h) | $5 | Same rule |
| Sonnet 5.5 | $2 | $0.10 | $2.50 | $10 | Flat |
| Sol 6.2 | $2 | $0.10 | $2.50 (30 min), $5 (12 h) | $10 | Same rule as Luna |
| Opus 5.5 | $4 | $0.20 | $5 | $20 | Flat |
| Astra 6.3 | $8 | $0.40 | $10 | $40 | Over 272K: $16 / $0.80 / $60 |
| Fable 5.2 | $8 | $0.20 | $10 | $40 | Flat |

## Independent measurements (Artificial Analysis)

AA runs every model at every effort the same way, and publishes each model at each effort as its own entry. models.md's grids (Intelligence Index, cost per task, Terminal-Bench 4.1, FrontierCode-AA 2.0, GDPval-AA, AA-Briefcase, non-hallucination) are copied from AA's data with no hand transcription; see "Updating models.md" for how. AA ran the Claude models with server-side refusal fallback on ("Default Fallback" in its names). Non-hallucination is 1 minus AA-Omniscience's hallucination rate, which AA defines as incorrect answers over all answers that weren't correct (incorrect, partial or not attempted).

These measures are in AA's data but not in models.md.

Output tokens per Intelligence Index task:

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 40K | 70K | 109K | 164K | 281K |
| Luna | 3.5K | 24K | 41K | 53K | 89K |
| Terra | 5.6K | 14K | 20K | 30K | 66K |
| Sonnet | 27K | 39K | 73K | 152K | 347K |
| Sol | 8.1K | 17K | 24K | 28K | 45K |
| Opus | 24K | 53K | 73K | 125K | 202K |
| Astra | 3.9K | 9.8K | 17K | 24K | 53K |
| Fable | 46K | 55K | 122K | 199K | 333K |

Seconds to the first answer token, from AA's speed test on 2026-12-19 (a single prompt, not a task):

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 5 | 9 | 20 | 47 | 176 |
| Luna | 2 | 5 | 9 | 16 | 64 |
| Terra | 3 | 6 | 14 | 43 | 247 |
| Sonnet | 4 | 6 | 9 | 27 | 263 |
| Sol | 2 | 3 | 13 | 42 | 108 |
| Opus | 5 | 13 | 24 | 76 | 370 |
| Astra | 2 | 3 | 12 | 39 | 151 |
| Fable | 9 | 11 | 23 | 73 | 263 |

AutomationBench-AA:

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 26% | 28% | 34% | 42% | 46% |
| Luna | 14% | 35% | 39% | 42% | 46% |
| Terra | 53% | 57% | 60% | 62% | 64% |
| Sonnet | 40% | 45% | 50% | 57% | 69% |
| Sol | 53% | 65% | 67% | 69% | 69% |
| Opus | 47% | 53% | 55% | 60% | 65% |
| Astra | 61% | 71% | 78% | 80% | 82% |
| Fable | 64% | 63% | 69% | 71% | 81% |

Input is 51–83% of every model's cost per task at every effort. Haiku's share (73–76%) is in the same range as the others, so its cost per task isn't an artifact of its 5× price on prompts over 100K tokens. (The 2026-12-19 review inferred about 94% from max-effort totals; the per-effort data doesn't bear that out.)

Astra's persistent mode is a separate AA entry (Terminal-Bench 4.1 63.6%, FrontierCode-AA 2.0 48.1%, AutomationBench-AA 84.5%, AA-Briefcase 1736, non-hallucination 34%, no Intelligence Index or cost) and is left out of models.md, because it ran up to a day per problem. AA has max-effort FrontierCode-AA 2.0 (48.4%) and AutomationBench-AA (82.4%) for Astra; the earlier draft wrongly said it had none. AA has no GDPval-AA entry for GPT-6.3 Astra, and has GPT-6.2 Sol only at max.

### Levels

models.md places a model at an effort by its Intelligence Index score, rounded as AA shows it: Light below 30, Everyday 30–42, Strong 43–52, Advanced 53–55, Frontier 56 and up (owner, 2026-12-19: articulate every model at every effort as one continuum). The boundaries sit in gaps between measured scores, so no entry is within a point of one: 27.9 to 31.2, 41.1 to 44.7, 52.0 to 53.5, and 55.1 to 57.6. The level lists in models.md are generated from the same data, sorted by cost per task. Re-derive the boundaries whenever the lineup or the index changes.

## Code quality beyond passing tests

The owner asked (2026-12-20) whether a cheaper model that passes the tests but writes worse code is a concern. It is, and the evidence says so:
- METR (2026-03-10): maintainers of scikit-learn, Sphinx and pytest reviewed 296 agent PRs that passed SWE-bench Verified's tests; "roughly half" would not be merged, and maintainer merge rates ran about 24 points below the automated grader. "Code quality" ("verbose, does not conform to standards, etc.") is one of its four failure categories, and models differed on it: "GPT-5 is substantially weaker at code quality than Anthropic models", and Claude 4 Opus to Claude 4.5 Sonnet was "mostly about improving code quality." The models are older than this lineup, and the trend across models is "weak evidence".
- METR (2025-08-12): none of 15 test-passing PRs from Claude 3.7 Sonnet was mergeable as-is, for test coverage, documentation, linting and code-quality issues; problems outside core functionality were about as common in passing runs as in failing ones.
- Static profiling of 65,663 programs from 73 models (arXiv 2610.19167): models with similar functional scores can have different quality profiles, maintainability varying most.

How the lineup's measurements treat it: Terminal-Bench 4.1 is "Test suite pass/fail" only. FrontierCode-AA 2.0 is AA's run of Cognition's FrontierCode 2.0, "graded on whether a maintainer would merge" the change: the task's tests and "a rubric of blocking and non-blocking checks" (some check scope, such as leaving files unchanged), judged by GPT-6 Luna at medium; a failed blocking check scores zero, otherwise 70–100%. The rubric items are private, so how much of the score is style and structure isn't published. So SKILL.md treats quality as something tests don't catch, only review does, and models.md names FrontierCode-AA 2.0 as the measure that reflects quality beyond passing tests.

## Fable on subscription plans

models.md tells the agent not to choose Fable when the session runs on a subscription plan (owner, 2026-12-19). The facts behind it, from Anthropic's support articles 11145838 and 17506494:
- On Pro, Fable has run only on usage credits since the launch offer ended on Nov 16, 2026: "Fable models go back to running on usage credits on Pro plans". Usage credits are billed "at standard API rates" (12429409).
- On Max and Ultra, Fable has "a separate weekly limit", and Fable models "use your usage limits faster than other Claude models".
- Where every model is billed per token, as on an API key or GitHub Copilot, nothing sets Fable apart beyond its cost per task.

The owner observed (2026-12-19) that Claude Code, ChatGPT and OpenCode each knew when a session ran on a plan. Anthropic's Claude Code plan article names no way for an agent to tell, so models.md adds: if you can't tell, ask before choosing it. A user who names Fable gets it, as SKILL.md says for any named model.

## Per model, from vendors

- **Haiku 5.5.** Anthropic: for summarization, classification, routing and compaction; "a fast, cost-efficient subagent for coding and well-defined tasks"; computer use for repetitive tasks; "direct edits and small, specific changes that need to apply across many files." "Best suited to more narrowly scoped tasks"; "Sonnet 5.5 and Opus 5.5 remain better choices for complex agentic coding tasks like those measured by Terminal-Bench 4.0" (39.2% vs Sonnet's 70.6%; Luna 16.4%). OSWorld 2.1 72.4% vs Luna 48.9%. First Haiku with effort control. Its updated tokenizer uses slightly more tokens per task.
- **Luna.** OpenAI: "our most efficient model for focused, high-volume tasks." Effort none, low, medium (default), high, xhigh, max; function calling in Chat Completions only at none. 1.05M context, 128K output. OpenAI's pages don't claim strengths in extraction or recall, so models.md claims none.
- **Terra.** OpenAI: "a fast, efficient model that combines detailed visual reasoning and precise computer use alongside clearer, more natural writing," for high-volume automation. "For the most complex coding tasks, GPT-6.1 Sol and GPT-6 Astra remain the better choice." Terminal-Bench 4.0 50.3% at max. OpenAI's "over three times faster" than Sol and Astra is task completion on its own Agents' Last Exam; AA measures Terra's tokens/s below Sol's, so models.md doesn't claim speed. Effort none through max, default medium. 1.05M context.
- **Sonnet 5.5.** Anthropic: "strongest at well-scoped everyday tasks, fixing bugs, and creating polished documents, slides, and spreadsheets"; "Opus 5.5 remains clearly stronger at complex, open-ended work requiring sustained judgment"; "complements Opus 5.5 best when running at lower effort settings." Terminal-Bench 4.0 70.6% vs Opus 66.4% (xhigh). On Anthropic's own FrontierCode 1.1 (main set), 46.2% at max vs 52.1% at xhigh: "At Max effort, Sonnet 5.5 more often ran Claude Code's code-review skill, which splits the review across many subagents", which "in two cases Cognition examined" led to a timeout or edits beyond the task's scope. AA's FrontierCode-AA 2.0 shows no such drop (36% at xhigh, 42% at max). Default effort high on the Claude Platform, medium in Claude Code. "Users can still find and fix bugs in their code as part of routine software development, but higher-risk cybersecurity tasks will visibly fall back to Sonnet 5."
- **Sol 6.2.** OpenAI: "our go-to model for everyday work, from coding to powering agents at scale." Rejects effort none. 1.05M context, 128K output. Both GPT-6.2 models "performed similarly to GPT-6 Astra on most alignment evaluations", but "in two tests, they were more likely to omit mentioning obstacles that blocked their work, such as a missing file or unavailable search tool"; "We added instructions in Codex that substantially reduce these omissions".
- **Opus 5.5.** Anthropic: "particularly good at long and sprawling jobs like codebase-wide migrations and audits"; performs "at the level of Claude Fable 5.1 on most work"; default effort medium; output more than 30% faster than Opus 5. "Users will be able to identify and fix bugs in their code as part of the routine software development lifecycle, but most cybersecurity tasks will be re-routed to Opus 4.8." Customers: delegates to subagents effectively, ran unattended for over 18 hours, directed a dozen sessions.
- **Astra 6.3.** OpenAI: flagship "for your hardest work": engineering, visual, audio and video understanding, finance and legal work, persistent mode for hours-long problems. Its table shows it ahead of Opus 5.5 at lower cost on every row (for example Terminal-Bench 4.1 67.3% at $4.40 vs 65.8% at $14.30). Caveats: "GPT-6.3 Astra performed similarly to GPT-6.2 Astra on most of our alignment evaluations", but "in some evaluations, it was also more likely to continue past warnings or take actions beyond what the user had asked it to do. These regressions were primarily in lower-severity behaviors." "For cybersecurity requests, our safeguards may still block legitimate work more often than we intend."
- **Fable 5.2.** Anthropic: most capable generally available model, for ambitious, open-ended coding, science and finance; for everyday coding and knowledge work start with Opus 5.5. API guidance: start at high effort, xhigh only where measured. Flagged cybersecurity falls back to Opus 4.8 and biology to Opus 5. 30-day retention required by default.

## Claims dropped from the earlier draft

Checked and found wrong or unsupported: Luna's strength at parsing, factual recall and arithmetic (not on OpenAI's pages, and AA measures it hallucinating the most); Sol having fewer hallucinated facts than Sonnet (AA measures the reverse); Opus being the slowest model; Terra being 3× faster than Sol in general; GPT caches lasting up to 24 hours (12 hours is the longest priced option); Haiku's weakness on long multi-step runs (Anthropic names complex agentic coding instead). From the 2026-12-19 review: Fable taking minutes to first token at high effort (AA: 23 s); Astra using the fewest output tokens of the Strong-and-up models (true below max, but Sol uses fewer at max); Haiku and Luna tied on FrontierCode (they aren't on either version); Sonnet on a par with Opus on deliverables (only at max). Per-model cost comparisons in the model table were replaced by the by-effort grids, so every model is compared the same way.

## Sources

- Anthropic: Opus 5.5 https://www.anthropic.com/news/claude-opus-5-5 ; Sonnet 5.5 https://www.anthropic.com/claude-sonnet-5-5 ; Haiku https://www.anthropic.com/claude/haiku and https://www.anthropic.com/claude-haiku-5-5 ; Fable https://anthropic.com/claude/fable ; API reference (model IDs, prices, effort defaults) via the claude-api skill.
- OpenAI: GPT-6 Sol and Luna https://openai.com/index/introducing-gpt-6-sol-and-luna/ ; GPT-6.1 Terra https://openai.com/index/introducing-gpt-6-1-terra/ ; GPT-6.2 Astra and Sol https://openai.com/index/introducing-gpt-6-2-astra-sol/ ; GPT-6.3 Astra https://openai.com/index/introducing-gpt-6-3-astra/ ; model pages https://developers.openai.com/api/docs/models/gpt-6-luna , https://developers.openai.com/api/docs/models/gpt-6.1-terra , https://developers.openai.com/api/docs/models/gpt-6.2-sol .
- Artificial Analysis model pages, which hold every effort's data: https://artificialanalysis.ai/models/ followed by claude-haiku-5-5, claude-sonnet-5-5, claude-opus-5-5, claude-fable-5-2, gpt-6-luna, gpt-6-1-terra, gpt-6-2-sol, gpt-6-3-astra. Release pages: https://artificialanalysis.ai/models/releases/ followed by the same names.
- GitHub: models and pricing https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing ; supported models https://docs.github.com/en/copilot/reference/ai-models/supported-models ; model comparison https://docs.github.com/en/copilot/reference/ai-models/model-comparison .
- Anthropic support: https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan , https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans , https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers .
- Artificial Analysis leaderboards: https://artificialanalysis.ai/evaluations/terminalbench-4-1 , https://artificialanalysis.ai/evaluations/aa-briefcase , https://artificialanalysis.ai/evaluations/gdpval-aa , https://artificialanalysis.ai/evaluations/omniscience , https://artificialanalysis.ai/evaluations/frontiercode-2-0 .
- Code quality: https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/ , https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons , https://arxiv.org/abs/2610.19167 , https://artificialanalysis.ai/methodology/coding-agents-benchmarking .
- CNBC, GPT-6.3 Astra (2026-12-11): https://www.cnbc.com/2026/12/11/openai-announces-gpt-6point3-astra-its-latest-ai-model.html

## Updating models.md

- **Getting AA's numbers.** Run `python3 docs/flo-delegate/extract.py --browser <path to a headless Chromium>` (Python 3 standard library only). AA's pages draw their tables with JavaScript, so a plain fetch shows only headlines: the script renders each model page, reads the JSON embedded in it (each effort is an object whose `name` is like "GPT-6.2 Sol (Medium)"), and prints the level lists, the index scores nearest each boundary, and a grid per measure, each marked with the file it belongs in. Edit its `MODELS` and `BANDS` when the lineup or the boundaries change. `--save DIR` keeps the rendered pages, and `--pages DIR` reruns from them. The first-answer-token seconds come from AA's speed test, which it re-runs continually, so they move a little from day to day; every other measure stays put until AA re-runs a model.
- **A new model ships.** Replace its row in the model table, regenerate the grids and level lists, re-derive the level boundaries (above), update the date at the top of models.md, and add its evidence here: AA's data for comparable numbers, the vendor's page for positioning and caveats.
- **Prices change.** Re-check the vendors' pages and GitHub's, then the price column and the long-prompt thresholds. AA's cost per task follows list prices, so regenerate the cost grid after AA updates.
- **A project's results disagree with models.md.** They win for that project, through its own instructions. If they'd hold for most projects, change models.md and note why here.
