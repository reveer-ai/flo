# Models

flo manages this file. `flo init` replaces it, so edits here are lost. flo updates it in a release when models change. To limit which models this project uses, or to choose differently, say so in the project's own instructions, which [SKILL.md](SKILL.md) follows.

These are the models to delegate among, by tier, as of 2026-12-19: the newest release of each Claude and GPT line. Choose only from the ones you can actually run, as SKILL.md describes.

| Tier | Model | In / cached / out per 1M | Per token | Strengths | Watch for |
|---|---|---|---|---|---|
| Light | Claude Haiku 5.5 | $0.10 / $0.01 / $0.50 | 1× | Narrowly scoped work with tools: search, summaries, focused edits across many files, running checks, computer use. Far ahead of Luna at agentic and coding work | Complex agentic coding, where Sonnet and Opus are far ahead. Uses about three times Luna's output tokens per task |
| Light | GPT-6 Luna | $0.10 / $0.01 / $0.50 | 1× | Simple, high-volume text work such as classification, routing and extraction, and large inputs. The cheapest per task of these models | Far weaker than Haiku with tools and code. Hallucinates the most of these models, so give it the source text instead of asking it to recall facts |
| Everyday | GPT-6.1 Terra | $1 / $0.05 / $5 | 10× | Well-scoped implementation and terminal work that tests check; visual reasoning and computer use, such as UI from screenshots; clear writing. At medium effort, less than half Sol's cost per task | The most complex coding, by OpenAI's own account |
| Strong | Claude Sonnet 5.5 | $2 / $0.10 / $10 | 20× | Changing things over many tool steps: implementing, debugging, refactoring. Top score here on an independent terminal-coding benchmark. Polished documents | Token-hungry: two to eight times Sol's output tokens at the same effort. At max effort it can fan work out to subagents, with timeouts and edits beyond the task, and it scored lower than at xhigh |
| Strong | GPT-6.2 Sol | $2 / $0.10 / $10 | 20× | Inspecting and answering: review, investigation, analysis. The most cost-efficient reasoning here: on an independent index it matched Opus at a tenth of the cost per task | Behind Sonnet and Opus on polished deliverables such as documents and reports. Leaves out obstacles, such as a missing file, unless told to report them |
| Advanced | Claude Opus 5.5 | $4 / $0.20 / $20 | 40× | Open-ended or high-stakes judgment: architecture, hard root causes, cross-cutting changes, large plans, long sprawling work such as codebase-wide migrations and audits | Wasted where judgment isn't the bottleneck. Flagged cybersecurity work is re-routed to Opus 4.8 |
| Frontier | GPT-6.3 Astra | $8 / $0.40 / $40 | 80× | The hardest agentic coding and terminal work, professional analysis (finance, legal, data), and visual, audio and video input. So token-efficient that it costs less per task than Opus | Behind Sonnet, Opus and Fable on polished deliverables. More likely than earlier GPT models to push past warnings or act beyond what was asked. Safeguards can block legitimate security work |
| Frontier | Claude Fable 5.2 | $8 / $0.20 / $40 | 80× | Long-horizon autonomous work: substantial coding runs, deep codebase research, ambitious technical and scientific problems | Very token-hungry: about four times Astra's cost per task at the same score, and minutes to first token at high effort. Flagged cybersecurity and biology work is re-routed to Opus 4.8 and Opus 5 |

Per-token price isn't cost per task. How many tokens a model spends matters as much: on one independent index at max effort, Opus and Sonnet cost about $12 a task, Astra about $8 and Sol about $1, though Sonnet and Sol charge the same per token. Reasoning effort multiplies tokens too, and every retry is paid for.

## Choosing within a tier

- **Light:** Haiku for anything with tools or code. Luna for simple text work at volume and for large inputs, where it costs far less per task.
- **Strong:** Sonnet builds, Sol checks. Sonnet takes work that changes things over many tool steps, and polished documents. Sol takes review, investigation, analysis and diagnosis, at a fraction of Sonnet's cost per task. Above 272K tokens per request, prefer Sonnet.
- **Advanced:** Opus, for building and checking alike. Where you can run Astra, weigh it here too: independent tests put it ahead of Opus on coding and reasoning at about two-thirds of Opus's cost per task, though behind it on polished deliverables.
- **Frontier:** Astra by default. It matches Fable on independent tests at about a quarter of the cost per task. Choose Fable for long autonomous runs and deep research, where its persistence pays, and for polished deliverables. Fable costs more per task than Opus, so make sure Opus wouldn't do.

The two families review each other. Sol reviews what Claude models wrote; Sonnet or Opus reviews what GPT models wrote. For high-stakes work, Opus reviews and Sol adds a second review. Frontier work gets the other Frontier model as its reviewer when the stakes justify the price, and otherwise Opus or Sol.

## Prices that change with use

Cached input costs 2.5–10% of fresh input, so a follow-up to an agent that still holds its context is far cheaper than a new agent that re-reads everything. Writing to the cache costs extra: Claude models keep it five minutes, or an hour at a higher write price; GPT models keep it 30 minutes, or 12 hours at a higher write price. The cache only hits while the start of the prompt is unchanged.

Price rises with prompt size. Above 100K tokens, Haiku costs 5× as much. Above 272K, Luna, Terra, Sol and Astra cost 2× on input and 1.5× on output, for the whole request. Sonnet, Opus and Fable stay flat. An agent's prompt grows with every file it reads, so a long Haiku session crosses 100K sooner than you'd expect.

## Reasoning effort

Claude models take low, medium, high, xhigh and max. Haiku and Opus default to medium; Sonnet defaults to high on the API and medium in Claude Code. Start Fable at high: its gains above that are uneven, so use xhigh only where it measurably helps. GPT models take low through max and default to medium; Luna and Terra also take none, which suits pure classification, and Sol rejects it. Astra also has a persistent mode that works a single problem for hours, up to a day; keep it for problems that warrant that.
