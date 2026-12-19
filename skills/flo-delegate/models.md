# Models

flo manages this file. `flo init` replaces it, so edits here are lost. flo updates it in a release when models change. To limit which models this project uses, or to choose differently, say so in the project's own instructions, which [SKILL.md](SKILL.md) follows.

These are the models to delegate among, by tier, as of 2026-12-19: the newest release of each Claude and GPT line. Choose only from the ones you can actually run, as SKILL.md describes.

| Tier | Model | In / cached / out per 1M | Per token | Strengths | Watch for |
|---|---|---|---|---|---|
| Light | Claude Haiku 5.5 | $0.10 / $0.01 / $0.50 | 1× | Fast, well-defined work with tools: search, summaries, mechanical edits, running checks. Far stronger than Luna at agentic and coding work | Long multi-step runs and ambiguity |
| Light | GPT-6 Luna | $0.10 / $0.01 / $0.50 | 1× | Large inputs, extraction and parsing, factual recall, arithmetic | Much weaker than Haiku with tools and code |
| Everyday | GPT-6.1 Terra | $1 / $0.05 / $5 | 10× | Well-scoped implementation and terminal work that tests check; UI from screenshots; plain writing. About 3× faster than Sol | The most complex coding, by OpenAI's own account |
| Strong | Claude Sonnet 5.5 | $2 / $0.10 / $10 | 20× | Changing things over many tool steps: implementing, debugging, refactoring. Polished documents | Token-hungry: often 3–10× Sol's cost per task. At max effort it splits work into subagents and strays out of scope |
| Strong | GPT-6.2 Sol | $2 / $0.10 / $10 | 20× | Inspecting and answering: review, investigation, analysis. Very token-efficient, with fewer hallucinated facts | Weaker than Sonnet over long agentic coding runs. Leaves out obstacles, such as a missing file, unless told to report them |
| Advanced | Claude Opus 5.5 | $4 / $0.20 / $20 | 40× | Open-ended or high-stakes judgment: architecture, hard root causes, cross-cutting changes, large plans, long autonomous runs. | Slow; wasted where judgment isn't the bottleneck. Flagged cybersecurity work is re-routed to Opus 4.8 |
| Frontier | GPT-6.3 Astra | $8 / $0.40 / $40 | 80× | The hardest agentic coding and terminal work, professional analysis (finance, legal, data), and visual, audio and video input. So token-efficient that its cost per task is closer to Opus's than to Fable's | More likely than earlier GPT models to push past warnings or act beyond what was asked. Safeguards can block legitimate security work |
| Frontier | Claude Fable 5.2 | $8 / $0.20 / $40 | 80× | Long-horizon autonomous work: substantial coding runs, deep codebase research, ambitious technical and scientific problems. Hallucinates less than Astra on an independent test | Very token-hungry and slow: several times Astra's cost per task at the same score, and minutes to first token at high effort. Flagged cybersecurity and biology work is re-routed to Opus 4.8 and Opus 5 |

Per-token price isn't cost per task. How many tokens a model spends matters as much: on one independent index, Fable and Astra scored alike at every effort level from medium up, yet Fable used six to eight times the output tokens. Reasoning effort multiplies tokens too, and every retry is paid for.

## Choosing within a tier

- **Light:** Haiku by default. Luna for requests over about 100K tokens, and for pure extraction, parsing, factual recall or arithmetic, where it is as good or better.
- **Strong:** Sonnet builds, Sol checks. Sonnet takes work that changes things over many tool steps, and polished documents. Sol takes review, investigation, analysis and diagnosis, at a fraction of Sonnet's token cost. Above 272K tokens per request, prefer Sonnet.
- **Advanced:** Opus, for building and checking alike.
- **Frontier:** Astra by default. It matches Fable on independent scores at a quarter of the cost per task or less. Choose Fable for long autonomous runs and deep research, where its persistence pays, and when admitting uncertainty matters more than cost. Before reaching for either, ask whether Opus would do: they cost more per task, and Fable far more.

The two families review each other. Sol reviews what Claude models wrote; Sonnet or Opus reviews what GPT models wrote. For high-stakes work, Opus reviews and Sol adds a second review. Frontier work gets the other Frontier model as its reviewer when the stakes justify the price, and otherwise Opus or Sol.

## Prices that change with use

Cached input costs 5–10% of fresh input, so a follow-up to an agent that still holds its context is far cheaper than a new agent that re-reads everything. Claude models keep the cache about five minutes after its last use, or an hour where the harness pays for that; GPT models can keep it up to 24 hours. The cache only hits while the start of the prompt is unchanged.

Price rises with prompt size. Above 100K tokens, Haiku costs 5× as much. Above 272K, Luna, Terra, Sol and Astra cost about 2× on input and 1.5× on output. Sonnet, Opus and Fable stay flat. An agent's prompt grows with every file it reads, so a long Haiku session crosses 100K sooner than you'd expect.

## Reasoning effort

Claude models take low, medium, high, xhigh and max. Haiku and Opus default to medium. Start Fable at high: its gains above that are uneven, so use xhigh only where it measurably helps. GPT models take none, low, medium, high, xhigh and max, and Luna's none suits pure classification. Astra also has a persistent mode that works a single problem for hours, up to a day; keep it for problems that warrant that.
