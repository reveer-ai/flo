# flo-delegate model evidence

For maintainers of `skills/flo-delegate/models.md`. It doesn't ship: `flo init` copies only `skills/`. Checked 2026-12-19.

Most benchmark numbers are vendor-reported, and vendors run their own harnesses and effort levels, so cross-vendor comparisons are directional. Independent results are marked.

## Status of this file

- **Prices:** all eight models checked against GitHub's models-and-pricing page on 2026-12-19, which bills at vendor list price.
- **Lineup:** no Claude or GPT release since 2026-12-07 other than GPT-6.3 Astra (2026-12-11). Claude Fable 5.2 (2026-11-09) predates that but wasn't in the earlier draft. GitHub Copilot lists GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna as the newest of each GPT line.
- **Fable 5.2 and GPT-6.3 Astra:** profiled from primary sources below.
- **Haiku 5.5, Luna, Terra, Sonnet 5.5, Sol, Opus 5.5:** strengths and weaknesses carried over from the earlier draft (checked 2026-12-07) and not re-checked here. Re-verify before the change lands.

## Claude Fable 5.2

Released 2026-11-09; successor to Fable 5.1 (2026-09-01). API ID `claude-fable-5-2`. $8 / $40 per 1M, cache reads $0.20 (down from $10 / $50). Fast mode $16 / $80. 1M context, 128K output.

- **Positioning.** Anthropic: its most capable generally available model, for ambitious, open-ended work in coding, scientific research and finance; for everyday coding and knowledge work it recommends starting with Opus 5.5. GitHub: "Long-horizon, autonomous coding and knowledge-work"; best for "substantial, long-running coding tasks, including deep codebase research."
- **Vendor benchmarks** (against Opus 5.5): FrontierCode 2.0 49.1% (xhigh) vs 45.5%; FrontierSWE v2 69.9% vs 62.3%; Terminal-Bench-Science 0.1 74.6% vs 58.7%; OSWorld 2.1 89.3% vs 87.2%; Humanity's Last Exam with tools 74.2% vs 67.7%; Remote Labor Index 41.3% vs 21.3%. Trails Opus 5.5 on AA-Briefcase Elo (1785 vs 1800).
- **Independent (Artificial Analysis):** Intelligence Index 62 at max, 59 xhigh, 58 high, 54 medium, 51 low (same page: Opus 5.5 55, Sonnet 5.5 52, Haiku 5.5 34). Output tokens per task 333K at max, 122K at high, 55K at medium. $32.63 per index task at max. 51 minutes per task at max; time to first answer token 254 s at max, 22 s at high. About 109 tokens/s. Omniscience non-hallucination rate 40.7%.
- **Effort.** Anthropic's API guidance: start at high; gains above it are uneven, so use xhigh only where measured, and max rarely.
- **Caveats.** Flagged cybersecurity work falls back to Opus 4.8 and biology to Opus 5; API callers configure the fallback. 30-day retention required by default. Customers report long unattended runs (a 10–12 hour audit with about 170 reviewer agents) and coordinating faster models.

## GPT-6.3 Astra

Released 2026-12-11, a month after GPT-6.2 Astra (2026-11-17/18). API ID `gpt-6.3-astra`. $8 / $0.40 cached / $40 per 1M up to 272K input; $16 / $0.80 / $60 above. Prices unchanged from GPT-6.2 Astra.

- **Positioning.** OpenAI: its flagship "for your hardest work": software and hardware engineering, visual, audio and video understanding, professional work (finance, legal), and long-running tasks through persistent mode (hours, up to a day per problem). GitHub: "Agentic coding, long-running tasks, and terminal work." OpenAI positions GPT-6.2 Sol as the everyday model beneath it.
- **Vendor benchmarks** (OpenAI's table, cost per task in brackets): Terminal-Bench 4.1 67.3% ($4.40) vs Opus 5.5 65.8% ($14.30) and Fable 5.2 65.8% ($49.98); FrontierCode-AA 2.0 48.4% ($7.78) vs Opus 46.9% ($13.46) and Fable 48.8% ($43.37); Vals Index 71.7% ($15.94) vs Opus 68.6% ($24.93) and Fable 70.4% ($17.93); Vals Code Migration 89.6% vs Opus 80.5% and Fable 85.8%. Cheaper per task than Opus 5.5 on every row OpenAI reports.
- **Independent (Artificial Analysis):** Intelligence Index 61 at max, 59 xhigh, 58 high, 54 medium, 39 low. Output tokens per task 52.6K at max, 17.1K at high, 9.8K at medium. $8.06 per index task at max. 16 minutes per task at max; time to first answer token 152 s at max, 13 s at high, 3 s at medium. About 55 tokens/s. Omniscience non-hallucination rate 33.7% (persistent variant). Terminal-Bench 4.1 63.6%.
- **Fable comparison.** Same index scores from medium effort up, with six to eight times fewer output tokens at the same per-token price: about a quarter of Fable's cost per task at max. Fable hallucinates less on Omniscience (40.7% vs 33.7%).
- **Caveats.** In some alignment evaluations it was more likely to continue past warnings or take actions beyond what the user asked (mainly lower severity, per OpenAI). Cybersecurity safeguards may block legitimate security work. GPT-6.2 Astra and Sol were more likely to leave out obstacles such as a missing file; OpenAI says instructions reduce this.

## Sources

- Anthropic, Claude Fable 5.2: https://anthropic.com/claude/fable
- OpenAI, GPT-6.3 Astra: https://openai.com/index/introducing-gpt-6-3-astra/
- OpenAI, GPT-6.2 Astra and Sol: https://openai.com/index/introducing-gpt-6-2-astra-sol/
- CNBC, GPT-6.3 Astra announcement (2026-12-11): https://www.cnbc.com/2026/12/11/openai-announces-gpt-6point3-astra-its-latest-ai-model.html
- Artificial Analysis, Claude Fable 5.2: https://artificialanalysis.ai/models/releases/claude-fable-5-2
- Artificial Analysis, GPT-6.3 Astra: https://artificialanalysis.ai/models/releases/gpt-6-3-astra
- GitHub, models and pricing: https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing
- GitHub, supported models: https://docs.github.com/en/copilot/reference/ai-models/supported-models
- GitHub, model comparison: https://docs.github.com/en/copilot/reference/ai-models/model-comparison
- Anthropic's API reference (Claude model IDs, prices, effort guidance), via the claude-api skill, cached 2026-11-03

## Updating models.md

- **A new model ships.** Update its row, its line in "Choosing within a tier" if the split changes, and the date at the top of models.md. Add its evidence here with sources.
- **Prices change.** Re-check the vendors' pages and GitHub's. The per-token column (1×, 10×, 20×, 40×, 80×) and the long-context thresholds are the numbers most likely to need updating.
- **The project's results disagree with models.md.** They win for that project, through its own instructions. If they'd hold for most projects, change models.md and note why here.
