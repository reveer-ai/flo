# Models

flo manages this file. `flo init` replaces it, so edits here are lost. flo updates it in a release when models change. To limit which models this project uses, or to choose differently, say so in the project's own instructions, which [SKILL.md](SKILL.md) follows.

These are the models to delegate among as of 2026-12-19: the newest release of each Claude and GPT line. Choose only from the ones you can actually run, as SKILL.md describes.

## The models

Cost per task is Artificial Analysis's measured cost to run one task of its Intelligence Index at max effort, input and output included, the one figure measured the same way for all eight.

| Level | Model | In / cached / out per 1M | Cost per task | Strengths | Watch for |
|---|---|---|---|---|---|
| Light | Claude Haiku 5.5 | $0.10 / $0.01 / $0.50 | $2.28 | Anthropic positions it for narrowly scoped work: summaries, classification, focused edits across many files, computer use, subagent tasks. Far ahead of Luna on agentic coding | Anthropic points to Sonnet and Opus for complex agentic coding. Spends about three times Luna's output tokens, and prompts over 100K tokens cost 5×; its measured cost per task exceeds Sol's |
| Light | GPT-6 Luna | $0.10 / $0.01 / $0.50 | $0.27 | OpenAI positions it for focused, high-volume tasks. The lowest cost per task measured | The weakest here with tools and code. The lowest non-hallucination rate measured (21%), so it does best working from source text it's given |
| Everyday | GPT-6.1 Terra | $1 / $0.05 / $5 | $1.08 | OpenAI positions it for well-scoped coding and terminal work, visual reasoning, computer use and clear writing, at high volume. Few output tokens per task | OpenAI says Sol and Astra are the better choice for the most complex coding |
| Strong | Claude Sonnet 5.5 | $2 / $0.10 / $10 | $12.25 | Anthropic positions it for well-scoped everyday tasks, bug fixes and polished documents. Highest Terminal-Bench score here after Astra; on a par with Opus on deliverable quality | Spends two to eight times Sol's output tokens at the same effort. Scores far lower at medium effort than at max. At max it can fan work out to subagents, with timeouts and edits beyond the task, and it scored lower there than at xhigh |
| Strong | GPT-6.2 Sol | $2 / $0.10 / $10 | $1.14 | OpenAI positions it as its everyday model, from coding to running agents. Reasons well on few tokens: 48 on the index at medium effort against 54 at max, and within a point of Opus's index score at about a tenth of the cost per task | Lower than Sonnet and Opus on deliverable quality (documents, reports). Leaves out obstacles, such as a missing file, unless told to report them |
| Advanced | Claude Opus 5.5 | $4 / $0.20 / $20 | $12.22 | Anthropic positions it for complex, open-ended work needing sustained judgment, and long, sprawling work such as codebase-wide migrations and audits. Highest GDPval-AA score here | Flagged cybersecurity work is re-routed to Opus 4.8 |
| Frontier | GPT-6.3 Astra | $8 / $0.40 / $40 | $8.06 | OpenAI positions it for its hardest work: engineering, professional analysis (finance, legal, data), and visual, audio and video input. Highest Terminal-Bench score here. The fewest output tokens per task of the Strong and higher models | Deliverable quality drops at lower effort: well below Opus and Fable at medium. More likely than earlier GPT models to push past warnings or act beyond what was asked. Safeguards can block legitimate security work |
| Frontier | Claude Fable 5.2 | $8 / $0.20 / $40 | $32.63 | Anthropic positions it for ambitious, open-ended work in coding, science and finance, including long autonomous runs, and recommends starting with Opus for everyday coding and knowledge work. Highest index score here | The highest cost per task measured: about four times Astra's. Minutes to first token at high effort. Flagged cybersecurity and biology work is re-routed to Opus 4.8 and Opus 5 |

## Measured results

From Artificial Analysis, which runs every model the same way. The Intelligence Index is a broad reasoning composite. Terminal-Bench 4.1 and FrontierCode-AA 2.0 measure agentic coding. GDPval-AA and AA-Briefcase measure the quality of professional deliverables such as documents and analyses, as Elo ratings. Benchmarks are at max effort; a dash means not measured at max.

| Model | Index, medium | Index, max | Output tokens per task, medium | Terminal-Bench 4.1 | FrontierCode-AA 2.0 | GDPval-AA | AA-Briefcase |
|---|---|---|---|---|---|---|---|
| Haiku 5.5 | 22 | 34 | 70K | 33.3% | 34.9% | 1629 | 1567 |
| Luna | 16 | 24 | 24K | 12.6% | 25.2% | 1446 | 1335 |
| Terra | 34 | 47 | 14K | 56.6% | 42.1% | 1476 | 1396 |
| Sonnet 5.5 | 28 | 52 | 39K | 65.2% | 41.9% | 1838 | 1804 |
| Sol 6.2 | 48 | 54 | 17K | 60.1% | 44.4% | 1549 | 1607 |
| Opus 5.5 | 45 | 55 | 53K | 59.1% | 46.9% | 1866 | 1789 |
| Astra 6.3 | 54 | 61 | 10K | 66.2% | — | — | 1750 |
| Fable 5.2 | 54 | 62 | 55K | 61.6% | 48.8% | 1833 | 1776 |

At medium effort, AA-Briefcase puts Astra at 1486, Opus at 1612 and Fable at 1617.

Per-token price isn't cost per task. Sonnet and Sol charge the same per token, yet Sonnet's cost per task at max is about eleven times Sol's. Astra charges twice Opus's per-token price, yet costs about two-thirds as much per task. Effort multiplies tokens too, and every retry is paid for.

## How plans pay for models

**Per token.** API keys and console accounts pay the list prices above.

**Claude plans (Pro, Max, Ultra).** Claude Code shares one allowance with the Claude apps: a limit that resets five hours after a session starts, and a weekly limit (verified Ultra accounts have the weekly limit only). Haiku, Sonnet and Opus draw on it at rates that depend on the model and effort; Anthropic doesn't publish the rates. On Max and Ultra, Fable has a separate weekly limit and uses it up faster than other models use theirs. On Pro, Fable runs only on usage credits. Usage credits are opt-in, billed at API rates up to a monthly limit the user sets. The user can see their usage with `/usage` or `/status` in Claude Code, or at claude.ai under Settings > Usage. A status line script receives it as `rate_limits` (`five_hour` and `seven_day`, each with `used_percentage` and `resets_at`); there's no documented way for an agent to read it directly.

**ChatGPT plans (Plus, Pro, Business).** All four GPT models draw on the plan's allowance in Codex, at credit rates in proportion to their API prices: 25 credits per dollar of list price, so Astra uses four times Sol's credits for the same tokens. Fast speed costs twice as much. Plus and Business Standard have a five-hour and a weekly limit; Pro and Business Premium have a weekly limit only. Past the limit, Codex can use credits the user has already bought; buying more needs their confirmation. The user can see their usage with `/status` in Codex, at chatgpt.com/codex/settings/usage, or in ChatGPT under Settings > Usage. Since December 2026 the allowance is being shared across ChatGPT and Codex and measured in tokens, rolling out to Plus. Other clients signed in with a ChatGPT plan draw on the same allowance.

## Prices that change with use

Cached input costs 2.5–10% of fresh input, so a follow-up to an agent that still holds its context is far cheaper than a new agent that re-reads everything. Writing to the cache costs extra: Claude models keep it five minutes, or an hour at a higher write price; GPT models keep it 30 minutes, or 12 hours at a higher write price. The cache only hits while the start of the prompt is unchanged.

Price rises with prompt size. Above 100K tokens, Haiku costs 5× as much. Above 272K, Luna, Terra, Sol and Astra cost 2× on input and 1.5× on output, for the whole request. Sonnet, Opus and Fable stay flat. An agent's prompt grows with every file it reads, so a long session crosses these thresholds sooner than you'd expect.

## Reasoning effort

Claude models take low, medium, high, xhigh and max. Haiku and Opus default to medium; Sonnet defaults to high on the API and medium in Claude Code. Anthropic recommends starting Fable at high and using xhigh only where it measurably helps. GPT models take low through max and default to medium; Luna and Terra also take none, and Sol rejects it. Astra also has a persistent mode that works a single problem for hours, up to a day; none of the results above use it.
