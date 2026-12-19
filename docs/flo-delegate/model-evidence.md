# flo-delegate model evidence

For maintainers of `skills/flo-delegate/models.md`. It doesn't ship: `flo init` copies only `skills/`. Everything here was checked on 2026-12-19 against the sources at the end, and every claim in models.md traces to it.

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

By effort: Intelligence Index score / output tokens per index task. Cost per task is published at max only.

| Model | Low | Medium | High | Xhigh | Max | Cost per task at max |
|---|---|---|---|---|---|---|
| Haiku 5.5 | 17 / 40K | 22 / 70K | 26 / 109K | 31 / 164K | 34 / 281K | $2.28 |
| Luna | 9 / 3.5K | 16 / 24K | 19 / 41K | 21 / 53K | 24 / 90K | $0.27 |
| Terra | 25 / 5.6K | 34 / 14K | 38 / 21K | 41 / 30K | 47 / 66K | $1.08 |
| Sonnet 5.5 | 23 / 27K | 28 / 39K | 38 / 73K | 46 / 152K | 52 / 347K | $12.25 |
| Sol 6.2 | 36 / 8.1K | 48 / 17K | 51 / 24K | 52 / 28K | 54 / 45K | $1.14 |
| Opus 5.5 | 32 / 24K | 45 / 53K | 48 / 73K | 54 / 125K | 55 / 202K | $12.22 |
| Astra 6.3 | 39 / 3.9K | 54 / 9.8K | 58 / 17K | 59 / 24K | 61 / 53K | $8.06 |
| Fable 5.2 | 51 / 46K | 54 / 55K | 58 / 122K | 59 / 199K | 62 / 333K | $32.63 |

Benchmarks at max effort (non-hallucination is AA-Omniscience):

| Model | Terminal-Bench 4.1 | FrontierCode-AA 2.0 | AutomationBench-AA | GDPval-AA (Elo) | AA-Briefcase (Elo) | Non-hallucination |
|---|---|---|---|---|---|---|
| Haiku 5.5 | 33.3% | 34.9% | 45.9% | 1629 | 1567 | 65.8% |
| Luna | 12.6% | 25.2% | 45.9% | 1446 | 1335 | 20.7% |
| Terra | 56.6% | 42.1% | 64.0% | 1476 | 1396 | 65.5% |
| Sonnet 5.5 | 65.2% | 41.9% | 69.3% | 1838 | 1804 | 56.7% |
| Sol 6.2 | 60.1% | 44.4% | 68.9% | 1549 | 1607 | 44.6% |
| Opus 5.5 | 59.1% | 46.9% | 64.7% | 1866 | 1789 | 49.7% |
| Astra 6.3 | 66.2% | — | — | — | 1750 | — |
| Fable 5.2 | 61.6% | 48.8% | 81.3% | 1833 | 1776 | 40.7% |

AA's Astra release page lists only its persistent configuration's sub-benchmark results (Terminal-Bench 4.1 63.6%, FrontierCode-AA 2.0 48.1%, AutomationBench-AA 84.5%, AA-Briefcase 1736, non-hallucination 33.7%), untagged. The max figures above come from AA's evaluation leaderboards (Terminal-Bench 4.1 Max 66.2%, Xhigh 66.7%; AA-Briefcase Max 1750). AA publishes no max result for Astra on the other columns, so models.md leaves them blank rather than mix in persistent results, which ran up to a day per problem.

AA-Briefcase by effort (Elo): Astra max 1750, xhigh 1689, high 1644, medium 1486; Opus max 1789, xhigh 1753, high 1675, medium 1612, low 1276; Fable max 1776, xhigh 1731, high 1672, medium 1617, low 1559.

Output speed (tokens/s, roughly constant across effort): Haiku about 230–260, Sonnet 135–150, Luna 115–140, Opus about 110, Fable about 109, Sol about 63, Astra about 55, Terra about 50. Time to first answer token at high effort: Sonnet 9 s, Astra 13 s, Sol 13 s, Terra 15 s, Haiku 19 s, Fable 22 s, Opus 24 s.

What models.md takes from these:
- **Sonnet vs Sol:** 2.3× (medium) to 7.6× (max) Sol's output tokens at the same effort; $12.25 vs $1.14 per task at max. Sol scores higher on the index at every level; Sonnet leads Terminal-Bench 4.1 and both Elo deliverable tests.
- **Sol vs Opus:** index 54 vs 55 at max for $1.14 vs $12.22.
- **Astra vs Opus:** ahead on the index (61 vs 55 at max, 54 vs 45 at medium) and Terminal-Bench 4.1 (66.2% vs 59.1%), behind on AA-Briefcase (1750 vs 1789 at max, 1486 vs 1612 at medium); $8.06 vs $12.22 per task at max (66%).
- **Astra vs Fable:** same index score from medium up; 5.6× (medium) to 8× (xhigh) fewer output tokens; $8.06 vs $32.63 at max (25%). Fable leads AA-Briefcase (1776 vs 1750).
- **Terra vs Sol:** at medium, 13.7K tokens at $5 against 16.8K at $10, so about 41% of Sol's cost per task, for 34 vs 48 on the index. At max their costs per task are about equal.
- **Haiku vs Luna:** Haiku ahead on the index at every level and far ahead on Terminal-Bench, tied on FrontierCode 1.1 and AutomationBench; about 3× Luna's output tokens per task. Luna has the lowest non-hallucination rate measured.
- **Speed:** Opus is slower than Sonnet and Haiku but faster per token than every GPT model, so models.md doesn't call it slow.

## How plans pay for models

**Claude plans** (Anthropic support articles 11145838, 11647753, 12429409, 17506494; Claude Code docs on costs and the status line):
- Claude Code on Pro, Max and Ultra shares one limit with claude.ai and Claude Desktop. Usage depends on "which Claude model you're chatting with, and the effort level you've selected"; no per-model rate is published.
- Pro and Max have a session limit that resets five hours after the first message, and a weekly limit at a fixed time per account. Verified Ultra accounts have no five-hour limit.
- Max and Ultra have "a separate weekly limit for Fable", and Fable models "use your usage limits faster than other Claude models". Pro had Fable only during the Nov 9–16, 2026 launch offer; since then "Fable models go back to running on usage credits on Pro plans".
- Usage credits are opt-in (Settings > Usage), billed "at standard API rates", up to a monthly spend limit or unlimited. Max and Ultra monthly API credits can't be used in Claude Code.
- `/usage` shows plan usage bars and a breakdown by subagents; the support article says `/status` shows remaining allocation. claude.ai Settings > Usage shows the session and weekly resets.
- The status line JSON carries `rate_limits.five_hour` and `rate_limits.seven_day`, each with `used_percentage` (0–100) and `resets_at` (Unix seconds), only for Pro, Max and Ultra subscribers and only after the first response; each window can be absent. No CLI command, file or environment variable exposes it to an agent.
- With `ANTHROPIC_API_KEY` set, Claude Code bills per token instead of drawing on the plan. A subagent's requests draw on the same usage.
- Not on Anthropic's pages (third-party, limitdex): Max is five times Pro's usage and Ultra ten times.

**ChatGPT plans** (OpenAI help articles 20001625, 12642688, 11369540):
- Credit rates per 1M input / cached / output tokens at standard speed, the same on Plus, Pro and Business: Astra 6.3 200 / 10 / 1,000; Sol 6.2 50 / 2.5 / 250; Terra 6.1 25 / 1.25 / 125; Luna 2.5 / 0.25 / 12.5. That is 25 credits per dollar of API list price for each model. Fast costs 2× on personal plans.
- None of the four is paid-only; only specialised configurations (Astra for Law, GPT-6 Cyber and others) need separate access.
- Plus and Business Standard need room in both the five-hour and weekly windows; Pro and Business Premium have weekly only.
- Past the limit, Plus and Pro can use credits already bought; "You only pay for new credits when you confirm a purchase or use automatic reload." Sessions on an API key are billed separately; plan credits aren't API credits.
- Usage: `/status` in the Codex CLI, chatgpt.com/codex/settings/usage, ChatGPT Settings > Usage. No API for it is documented.
- "Starting in December, Plus, Pro, and Business plans' usage allowance will be shared across ChatGPT and Codex", measured in tokens; rolling out to Plus.
- Owner's observation (2026-12-19): ChatGPT on Plus, and OpenCode signed in with a ChatGPT Plus account, both knew the plan but failed to read usage percentages; Claude Code reported usage when asked.

## Per model, from vendors

- **Haiku 5.5.** Anthropic: for summarization, classification, routing and compaction; "a fast, cost-efficient subagent for coding and well-defined tasks"; computer use for repetitive tasks; "direct edits and small, specific changes that need to apply across many files." "Best suited to more narrowly scoped tasks"; "Sonnet 5.5 and Opus 5.5 remain better choices for complex agentic coding tasks like those measured by Terminal-Bench 4.0" (39.2% vs Sonnet's 70.6%; Luna 16.4%). OSWorld 2.1 72.4% vs Luna 48.9%. First Haiku with effort control. Its updated tokenizer uses slightly more tokens per task.
- **Luna.** OpenAI: "our most efficient model for focused, high-volume tasks." Effort none, low, medium (default), high, xhigh, max; function calling in Chat Completions only at none. 1.05M context, 128K output. OpenAI's pages don't claim strengths in extraction or recall; models.md's "simple, high-volume text work" rests on the positioning and AA's cost per task.
- **Terra.** OpenAI: "a fast, efficient model that combines detailed visual reasoning and precise computer use alongside clearer, more natural writing," for high-volume automation. "For the most complex coding tasks, GPT-6.1 Sol and GPT-6 Astra remain the better choice." Terminal-Bench 4.0 50.3% at max. OpenAI's "over three times faster" than Sol and Astra is task completion on its own Agents' Last Exam; AA measures Terra's tokens/s below Sol's, so models.md doesn't claim speed. Effort none through max, default medium. 1.05M context.
- **Sonnet 5.5.** Anthropic: "strongest at well-scoped everyday tasks, fixing bugs, and creating polished documents, slides, and spreadsheets"; "Opus 5.5 remains clearly stronger at complex, open-ended work requiring sustained judgment"; "complements Opus 5.5 best when running at lower effort settings." Terminal-Bench 4.0 70.6% vs Opus 66.4% (xhigh). At max effort it more often ran a code-review skill that splits work across subagents, which in two cases Cognition examined led to a timeout or edits beyond the task; FrontierCode 46.2% at max vs 52.1% at xhigh. Default effort high on the Claude Platform, medium in Claude Code. Higher-risk cybersecurity falls back to Sonnet 5.
- **Sol 6.2.** OpenAI: "our go-to model for everyday work, from coding to powering agents at scale." Rejects effort none. 1.05M context, 128K output. In two tests GPT-6.2 Astra and Sol were more likely to omit obstacles such as a missing file or an unavailable tool; added instructions reduce this.
- **Opus 5.5.** Anthropic: "particularly good at long and sprawling jobs like codebase-wide migrations and audits"; performs "at the level of Claude Fable 5.1 on most work"; default effort medium; output more than 30% faster than Opus 5. "Most cybersecurity tasks will be re-routed to Opus 4.8." Customers: delegates to subagents effectively, ran unattended for over 18 hours, directed a dozen sessions.
- **Astra 6.3.** OpenAI: flagship "for your hardest work": engineering, visual, audio and video understanding, finance and legal work, persistent mode for hours-long problems. Its table shows it ahead of Opus 5.5 at lower cost on every row (for example Terminal-Bench 4.1 67.3% at $4.40 vs 65.8% at $14.30). Caveats: in some alignment evaluations more likely to continue past warnings or act beyond what was asked; cybersecurity safeguards may block legitimate security work.
- **Fable 5.2.** Anthropic: most capable generally available model, for ambitious, open-ended coding, science and finance; for everyday coding and knowledge work start with Opus 5.5. API guidance: start at high effort, xhigh only where measured. Flagged cybersecurity falls back to Opus 4.8 and biology to Opus 5. 30-day retention required by default.

## Claims dropped from the earlier draft

Checked and found wrong or unsupported: Luna's strength at parsing, factual recall and arithmetic (not on OpenAI's pages, and AA measures it hallucinating the most); Sol having fewer hallucinated facts than Sonnet (AA measures the reverse); Opus being the slowest model; Terra being 3× faster than Sol in general; GPT caches lasting up to 24 hours (12 hours is the longest priced option); Haiku's weakness on long multi-step runs (Anthropic names complex agentic coding instead).

## Sources

- Anthropic: Opus 5.5 https://www.anthropic.com/news/claude-opus-5-5 ; Sonnet 5.5 https://www.anthropic.com/claude-sonnet-5-5 ; Haiku https://www.anthropic.com/claude/haiku and https://www.anthropic.com/claude-haiku-5-5 ; Fable https://anthropic.com/claude/fable ; API reference (model IDs, prices, effort defaults) via the claude-api skill.
- OpenAI: GPT-6 Sol and Luna https://openai.com/index/introducing-gpt-6-sol-and-luna/ ; GPT-6.1 Terra https://openai.com/index/introducing-gpt-6-1-terra/ ; GPT-6.2 Astra and Sol https://openai.com/index/introducing-gpt-6-2-astra-sol/ ; GPT-6.3 Astra https://openai.com/index/introducing-gpt-6-3-astra/ ; model pages https://developers.openai.com/api/docs/models/gpt-6-luna , https://developers.openai.com/api/docs/models/gpt-6.1-terra , https://developers.openai.com/api/docs/models/gpt-6.2-sol .
- Artificial Analysis: https://artificialanalysis.ai/models/releases/ followed by claude-haiku-5-5, claude-sonnet-5-5, claude-opus-5-5, claude-fable-5-2, gpt-6-luna, gpt-6-1-terra, gpt-6-2-sol, gpt-6-3-astra.
- GitHub: models and pricing https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing ; supported models https://docs.github.com/en/copilot/reference/ai-models/supported-models ; model comparison https://docs.github.com/en/copilot/reference/ai-models/model-comparison .
- Anthropic support: https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan , https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work , https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans , https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers ; Claude Code docs https://code.claude.com/docs/en/costs , https://code.claude.com/docs/en/statusline .
- OpenAI help: https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits , https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business , https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan .
- Artificial Analysis leaderboards: https://artificialanalysis.ai/evaluations/terminalbench-4-1 , https://artificialanalysis.ai/evaluations/aa-briefcase .
- CNBC, GPT-6.3 Astra (2026-12-11): https://www.cnbc.com/2026/12/11/openai-announces-gpt-6point3-astra-its-latest-ai-model.html

## Updating models.md

- **A new model ships.** Replace its row and its line in "Choosing within a tier" if the split changes, update the date at the top of models.md, and add its evidence here: AA's page for comparable numbers, the vendor's page for positioning and caveats.
- **Prices change.** Re-check the vendors' pages and GitHub's. The per-token column (1×, 10×, 20×, 40×, 80×) and the long-prompt thresholds are the numbers most likely to need updating.
- **A project's results disagree with models.md.** They win for that project, through its own instructions. If they'd hold for most projects, change models.md and note why here.
