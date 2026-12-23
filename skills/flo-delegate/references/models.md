# Models

flo manages this file. `flo init` replaces it, so edits here are lost. flo updates it in a release when models change. To limit which models this project uses, or to choose differently, say so in the project's own instructions, which [SKILL.md](../SKILL.md) follows.

These are the models to delegate among as of 2026-12-23: the newest release of each Claude and GPT line. Choose only from the ones you can actually run, as SKILL.md describes.

The levels, costs and measurements here come from Artificial Analysis (AA), except CursorBench, which Cursor runs. Each runs the models the same way at each reasoning effort.

## The models

| Model | In / cached / out per 1M | Positioning | Watch for |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 / $0.01 / $0.50 | Anthropic positions it for narrowly scoped work: summaries, classification, routing, focused edits across many files, computer use, subagent tasks | Anthropic points to Sonnet and Opus for complex agentic coding. Prompts over 100K tokens cost 5× as much |
| GPT-6 Luna | $0.10 / $0.01 / $0.50 | OpenAI positions it for focused, high-volume tasks | In Chat Completions it calls functions only at effort none |
| GPT-6.1 Terra | $1 / $0.05 / $5 | OpenAI positions it for high-volume automation: coding and terminal work, visual reasoning, computer use, clear writing | OpenAI says Sol and Astra are the better choice for the most complex coding |
| Claude Sonnet 5.6 | $2 / $0.10 / $10 | Anthropic positions it for well-scoped coding, agent and enterprise work: bug fixes, targeted code generation, data analysis, content creation | Anthropic says it sometimes leaves important details out of its reports, and sometimes makes changes nobody asked for. At low it checks its work less; at max it can use many more tokens for no gain. On very long tasks it can keep calling tools until its context fills, then stop without a final message. Higher-risk cybersecurity work falls back to Sonnet 5, and biology, cryptography research and some mathematics research to Sonnet 5.5; finding bugs and routine cryptography engineering are meant to be unaffected |
| GPT-6.2 Sol | $2 / $0.10 / $10 | OpenAI positions it as its everyday model, from coding to running agents at scale | In two of OpenAI's tests it was more likely than GPT-6 Astra to leave out obstacles that blocked its work, such as a missing file. OpenAI says instructions it added in Codex substantially reduce this. Rejects effort none |
| Claude Opus 5.6 | $4 / $0.20 / $20 | Anthropic positions it for long-running agentic coding and knowledge work, such as multihour autonomous coding, large-scale refactoring and complex systems engineering, and for vision-heavy work and computer use | Anthropic says it can read more than a search or document task needs, and can be overcautious: pausing over a minor side effect, or taking another agent's warning as a rule and leaving work unfinished. Asked for only a number at low or medium, it occasionally skips steps and miscalculates. In replays of Anthropic's own agent sessions it crossed limits, mostly soft ones the user had set, slightly more often than Opus 5.5 (3.9% against 2.9%). Higher-risk cybersecurity work falls back to Opus 4.8, biology to Opus 5, and cryptography research, some mathematics research and LLM pretraining research to Opus 5.5; finding bugs and routine cryptography engineering are meant to be unaffected. Anthropic limited what it learned about LLM research and optimizing accelerator kernels, as it did for Sonnet 5.6 and Fable 5.2 |
| GPT-6.3 Astra | $8 / $0.40 / $40 | OpenAI positions it for its hardest work: engineering, professional analysis such as finance and legal, and visual, audio and video input | In some of OpenAI's alignment evaluations it was more likely than GPT-6.2 Astra to continue past warnings or take actions beyond what was asked, mostly lower-severity behaviors; it performed similarly on most. Its cybersecurity safeguards may block legitimate security work |
| Claude Fable 5.2 | $8 / $0.20 / $40 | Anthropic positions it for ambitious, open-ended work in coding, science and finance, including long autonomous runs, and recommends starting with Opus for everyday coding and knowledge work | Flagged cybersecurity work is re-routed to Opus 4.8, biology and research on developing LLMs to Opus 5, and research on breaking widely used cryptography to Fable 5.1. Don't choose it when the session runs on a subscription plan rather than paying per token: on a plan it draws on usage credits or a separate, faster-draining limit. If you can't tell, ask before choosing it |

Where a harness has no fallback set up, work described above as falling back or re-routed is refused instead.

## Levels

A model at an effort reaches the level its Intelligence Index score falls in: Light below 30, Everyday 30 to 42, Strong 43 to 52, Advanced 53 to 55, Frontier 56 and up. Each level lists what reaches it, cheapest per task first. Higher levels are candidates for lower-level work too.

| Level | Model and effort, with cost per task |
|---|---|
| Light | Luna low $0.005, Luna medium $0.05, Terra low $0.08, Luna high $0.11, Luna xhigh $0.16, Haiku low $0.18, Luna max $0.27, Haiku medium $0.46, Haiku high $0.84 |
| Everyday | Terra medium $0.20, Sol low $0.22, Terra high $0.31, Astra low $0.41, Terra xhigh $0.46, Haiku xhigh $1.33, Haiku max $2.28 |
| Strong | Sol medium $0.47, Sonnet low $0.56, Sol high $0.65, Sol xhigh $0.73, Sonnet medium $0.74, Terra max $1.08, Fable low $3.74 |
| Advanced | Sol max $1.14, Astra medium $1.20, Sonnet high $1.42, Fable medium $4.61 |
| Frontier | Opus low $1.44, Opus medium $1.62, Opus high $2.20, Astra high $2.39, Sonnet xhigh $2.83, Astra xhigh $3.37, Opus xhigh $3.48, Sonnet max $7.89, Astra max $8.06, Fable high $11.00, Opus max $11.56, Fable xhigh $18.26, Fable max $32.63 |

The index is a broad composite. For a kind of work one of the measurements below covers, compare candidates on that too: a model at an effort that scores there like a level above can stand in for it, and one that trails the rest of its level by a wide margin counts as a level lower for that work.

## Measurements by effort

Which measurement fits which work:
- **Terminal-Bench 4.1:** long technical tasks in a terminal, with exact requirements. 18 of its 66 tasks are software; the rest span science, machine learning, operations, security, hardware and media. Graded only on whether the tests pass.
- **FrontierCode-AA 2.0:** changes to real open-source repositories, from informal requests. Graded on whether a maintainer would merge them: whether the change works, handles cases the request didn't mention and stays in scope. Extra code can lower the score.
- **CursorBench 4.1:** short, often ambiguous requests from real Cursor sessions, covering codebase understanding, bug finding, planning, refactoring and review as well as edits. Graded by agents on whether the result is right. Run by Cursor in its own agent, with one score for all of these together.
- **GDPval-AA and AA-Briefcase:** the quality of professional deliverables such as documents, analyses and spreadsheets, as Elo ratings. A 100-point gap means the higher one is preferred about 64% of the time.
- **Non-hallucination:** on AA-Omniscience's knowledge questions, how often a model that doesn't know the answer declines rather than makes one up. It matters most when nobody will check the output against a source.

A dash means it hasn't been measured.

### Intelligence Index

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 17 | 22 | 26 | 31 | 34 |
| Luna | 9 | 16 | 19 | 21 | 24 |
| Terra | 25 | 34 | 38 | 41 | 47 |
| Sonnet | 46 | 49 | 54 | 57 | 59 |
| Sol | 36 | 48 | 51 | 52 | 54 |
| Opus | 59 | 59 | 61 | 62 | 65 |
| Astra | 39 | 54 | 58 | 59 | 61 |
| Fable | 51 | 54 | 58 | 59 | 62 |

### Cost per task

AA's cost to run one Intelligence Index task, input and output, at list prices with caching. Its tasks are long agentic runs, so use it to compare models and efforts, not to predict a bill. Where prompts stay short, models with long-prompt surcharges cost relatively less than shown.

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | $0.18 | $0.46 | $0.84 | $1.33 | $2.28 |
| Luna | $0.005 | $0.05 | $0.11 | $0.16 | $0.27 |
| Terra | $0.08 | $0.20 | $0.31 | $0.46 | $1.08 |
| Sonnet | $0.56 | $0.74 | $1.42 | $2.83 | $7.89 |
| Sol | $0.22 | $0.47 | $0.65 | $0.73 | $1.14 |
| Opus | $1.44 | $1.62 | $2.20 | $3.48 | $11.56 |
| Astra | $0.41 | $1.20 | $2.39 | $3.37 | $8.06 |
| Fable | $3.74 | $4.61 | $11.00 | $18.26 | $32.63 |

### Terminal-Bench 4.1

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 13% | 15% | 23% | 29% | 33% |
| Luna | 0% | 3% | 5% | 8% | 13% |
| Terra | 15% | 32% | 43% | 46% | 57% |
| Sonnet | 46% | 52% | 57% | 62% | 63% |
| Sol | 38% | 54% | 58% | 55% | 60% |
| Opus | 65% | 66% | 68% | 69% | 73% |
| Astra | 48% | 61% | 64% | 67% | 66% |
| Fable | 55% | 55% | 60% | 62% | 62% |

### FrontierCode-AA 2.0

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 8% | 16% | 23% | 30% | 35% |
| Luna | 2% | 13% | 19% | 18% | 25% |
| Terra | 24% | 35% | 37% | 37% | 42% |
| Sonnet | 45% | 48% | 52% | 51% | 49% |
| Sol | 31% | 41% | 40% | 43% | 44% |
| Opus | 54% | 53% | 53% | 53% | 51% |
| Astra | 23% | 45% | 45% | 45% | 48% |
| Fable | 38% | 41% | 49% | 48% | 49% |

### CursorBench 4.1

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 28% | 34% | 38% | 45% | 48% |
| Luna | 16% | 26% | 29% | 31% | 33% |
| Terra | 35% | 44% | 47% | 49% | 55% |
| Sonnet | 49% | 51% | 54% | 57% | 59% |
| Sol | 38% | 51% | 53% | 54% | 57% |
| Opus | 59% | 59% | 61% | 61% | 64% |
| Astra | 45% | 57% | 62% | 64% | 68% |
| Fable | 53% | 54% | 57% | 59% | 61% |

### GDPval-AA

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 1136 | 1288 | 1430 | 1529 | 1632 |
| Luna | 1046 | 1277 | 1358 | 1384 | 1451 |
| Terra | 1210 | 1329 | 1354 | 1418 | 1481 |
| Sonnet | 1568 | 1612 | 1712 | 1754 | 1804 |
| Sol | — | — | — | — | 1552 |
| Opus | 1658 | 1659 | 1685 | 1720 | 1769 |
| Astra | — | — | — | — | — |
| Fable | 1550 | 1595 | 1719 | 1762 | 1833 |

### AA-Briefcase

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 1108 | 1361 | 1434 | 1516 | 1567 |
| Luna | 744 | 1096 | 1182 | 1233 | 1334 |
| Terra | 1031 | 1193 | 1265 | 1329 | 1396 |
| Sonnet | 1427 | 1496 | 1604 | 1665 | 1731 |
| Sol | 1229 | 1491 | 1539 | 1571 | 1607 |
| Opus | 1615 | 1646 | 1677 | 1700 | 1757 |
| Astra | 1167 | 1486 | 1645 | 1687 | 1748 |
| Fable | 1556 | 1615 | 1672 | 1731 | 1778 |

### Non-hallucination

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 60% | 60% | 61% | 61% | 66% |
| Luna | 15% | 15% | 15% | 16% | 21% |
| Terra | 58% | 60% | 63% | 63% | 65% |
| Sonnet | 58% | 57% | 61% | 61% | 65% |
| Sol | 34% | 39% | 40% | 44% | 45% |
| Opus | 64% | 65% | 65% | 64% | 69% |
| Astra | 49% | 50% | 47% | 42% | 36% |
| Fable | 44% | 42% | 42% | 40% | 41% |

## Prices that change with use

Cached input costs 2.5–10% of fresh input, so a follow-up to an agent that still holds its context is far cheaper than a new agent that re-reads everything. Writing to the cache costs extra: Claude models keep it five minutes, or an hour at a higher write price; GPT models keep it 30 minutes, or 12 hours at a higher write price. The cache only hits while the start of the prompt is unchanged.

Price rises with prompt size. Above 100K tokens, Haiku costs 5× as much. Above 272K, Luna, Terra, Sol and Astra cost 2× on input and 1.5× on output, for the whole request. Sonnet, Opus and Fable stay flat. An agent's prompt grows with every file it reads, so a long session crosses these thresholds sooner than you'd expect.

## Reasoning effort

Claude models take low, medium, high, xhigh and max. Haiku, Sonnet and Opus default to medium; Fable defaults to high on the API and medium in Claude Code. Anthropic recommends starting Fable at high and using xhigh only where it measurably helps. GPT models take low through max and default to medium; Luna and Terra also take none, and Sol rejects it. Astra also has a persistent mode that works a single problem for hours, up to a day; none of the measurements here use it.

Higher effort always costs more, but doesn't always score higher: read across a model's row in the measurement for the work to see what a step up buys. The same effort name isn't the same amount of thinking on two models.

Higher effort takes longer too. On AA's speed test, the first answer token takes 3 to 12 seconds at medium and 1 to 4 minutes at max.
