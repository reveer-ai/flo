# flo-delegate model evidence

For maintainers of `skills/flo-delegate/references/models.md`. It doesn't ship: `flo init` copies only `skills/`. Everything here was checked on 2026-12-19 against the sources at the end, and every claim in models.md traces to it. On 2026-12-21 Opus 5.6 and Sonnet 5.6 replaced the 5.5 models, every measurement was regenerated, and the lineup, prices, effort defaults and Fable's plan terms were checked again. On 2026-12-22 the measurements were regenerated once more, because AA had timed the 5.6 models and revised some release-day figures, and the lineup was checked again. On 2026-12-23 a further run matched every table in models.md, the lineup and prices were checked again, and the independent results published since the release were added here. A fresh-agent review on 2026-12-19 found the earlier draft showed quality and cost only at max effort; models.md now measures every model at every effort.

Vendor benchmarks run on the vendor's own harness and effort levels, so cross-vendor comparisons from them are directional. Artificial Analysis (AA) measures all eight models the same way, so models.md takes its levels, costs and most measurements from it. CursorBench, which Cursor runs, also covers every model at every effort, and models.md adds its scores (owner, 2026-12-23). Vendors supply only positioning and caveats.

## Lineup and prices

The newest of each line on 2026-12-23: Claude Haiku 5.5 (2026-10-07), Sonnet 5.6 and Opus 5.6 (both 2026-12-21) and Fable 5.2 (2026-11-09); GPT-6 Luna (2026-09-22), GPT-6.1 Terra (2026-10-26), GPT-6.2 Sol (2026-11-17) and GPT-6.3 Astra (2026-12-11). GitHub Copilot lists the same models as the newest of their lines, and the 5.6 models at Anthropic's prices. OpenAI's GPT-Ada (2026-12-21) is left out: it's an experimental model that only customers OpenAI selects can use.

Prices per 1M tokens, from GitHub's models-and-pricing page (vendor list price), confirmed on each vendor's page:

| Model | Input | Cached | Cache write | Output | Long prompts |
|---|---|---|---|---|---|
| Haiku 5.5 | $0.10 | $0.01 | $0.125 | $0.50 | Over 100K: $0.50 / $0.05 / $2.50 |
| Luna | $0.10 | $0.01 | $0.125 (30 min) | $0.50 | Over 272K: 2× input and cache, 1.5× output, whole request |
| Terra | $1 | $0.05 | $1.25 (30 min), $2.50 (12 h) | $5 | Same rule |
| Sonnet 5.6 | $2 | $0.10 | $2.50 | $10 | Flat |
| Sol 6.2 | $2 | $0.10 | $2.50 (30 min), $5 (12 h) | $10 | Same rule as Luna |
| Opus 5.6 | $4 | $0.20 | $5 | $20 | Flat |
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
| Sonnet | 25K | 32K | 57K | 100K | 221K |
| Sol | 8.1K | 17K | 24K | 28K | 45K |
| Opus | 31K | 34K | 45K | 68K | 199K |
| Astra | 3.9K | 9.8K | 17K | 24K | 53K |
| Fable | 46K | 55K | 122K | 199K | 333K |

Seconds to the first answer token, from AA's speed test on 2026-12-22 (a single prompt, not a task):

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 4 | 9 | 18 | 43 | 172 |
| Luna | 2 | 5 | 9 | 14 | 60 |
| Terra | 3 | 5 | 11 | 35 | 181 |
| Sonnet | 6 | 9 | 16 | 42 | 148 |
| Sol | 2 | 3 | 11 | 39 | 92 |
| Opus | 8 | 9 | 16 | 26 | 126 |
| Astra | 2 | 3 | 13 | 43 | 149 |
| Fable | 10 | 12 | 23 | 67 | 244 |

AutomationBench-AA:

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | 26% | 28% | 34% | 42% | 46% |
| Luna | 14% | 35% | 39% | 42% | 46% |
| Terra | 53% | 57% | 60% | 62% | 64% |
| Sonnet | 74% | 74% | 79% | 80% | 83% |
| Sol | 53% | 65% | 67% | 69% | 69% |
| Opus | 79% | 82% | 84% | 86% | 92% |
| Astra | 61% | 71% | 78% | 80% | 82% |
| Fable | 64% | 63% | 69% | 71% | 81% |

CursorBench 4.1 cost per task (Cursor, read 2026-12-23). Its scores are in models.md; why its costs aren't is under "Cost comes from AA alone" below:

| Model | Low | Medium | High | Xhigh | Max |
|---|---|---|---|---|---|
| Haiku | $0.08 | $0.17 | $0.31 | $0.56 | $1.14 |
| Luna | $0.02 | $0.07 | $0.10 | $0.11 | $0.15 |
| Terra | $0.17 | $0.37 | $0.55 | $0.78 | $1.56 |
| Sonnet | $0.72 | $0.92 | $1.57 | $2.57 | $6.24 |
| Sol | $0.36 | $0.79 | $1.06 | $1.23 | $1.67 |
| Opus | $2.27 | $2.56 | $3.25 | $4.62 | $15.62 |
| Astra | $0.71 | $1.86 | $4.27 | $6.49 | $11.36 |
| Fable | $4.26 | $5.01 | $10.51 | $17.84 | $48.11 |

Input is 51–83% of every model's cost per task at every effort. Haiku's share (73–76%) is within the others' range, so its cost per task isn't an artifact of its 5× price on prompts over 100K tokens. (The 2026-12-19 review inferred about 94% from max-effort totals; the per-effort data doesn't bear that out.)

Astra's persistent mode is a separate AA entry (Terminal-Bench 4.1 63.6%, FrontierCode-AA 2.0 48.1%, AutomationBench-AA 84.5%, AA-Briefcase 1736, non-hallucination 34%, no Intelligence Index or cost) and is left out of models.md, because it ran up to a day per problem. AA has max-effort FrontierCode-AA 2.0 (48.4%) and AutomationBench-AA (82.4%) for Astra; the earlier draft wrongly said it had none. AA has no GDPval-AA entry for GPT-6.3 Astra, and has GPT-6.2 Sol only at max.

### Levels

models.md places a model at an effort by its Intelligence Index score, rounded as AA shows it: Light below 30, Everyday 30–42, Strong 43–52, Advanced 53–55, Frontier 56 and up (owner, 2026-12-19: articulate every model at every effort as one continuum). The boundaries sit in gaps between measured scores: 26.3 to 31.2, 41.1 to 45.9, 51.8 to 53.5, and 54.2 to 57.4. The level lists in models.md are generated from the same data, sorted by cost per task. Re-derive the boundaries whenever the lineup or the index changes.

The rule that sets where Frontier starts is in the `flo-delegate` spec (`openspec/specs/flo-delegate/spec.md`), under "The Frontier level moves with the strongest models" (owner, 2026-12-22). The lower boundaries move only when a score no longer leaves a gap there.

For the 5.6 models the rule gives 56, unchanged. 57.5 and 58 were considered, to keep Sonnet at xhigh (57.4) out and Astra at high (57.6) in, but that rests on a 0.2-point gap a small revision could reverse, and other measures don't settle it: Vals puts them level (67.4 and 68.0, each ±1.2 standard error), CursorBench has Astra ahead (62% to 57%) and FrontierCode-AA has Sonnet ahead (51% to 45%). Frontier now spans 57 to 65 and holds 13 of the 40 entries, including all five Opus efforts, from $1.44 a task, where the cheapest was Astra high at $2.39. Sonnet runs from Strong at low to Frontier at xhigh.

Other ways to draw the levels were checked on 2026-12-22 and 23. The index already combines nine evaluations: knowledge work, coding, science and general, 25% each. No second general index covers every model at every effort: Vals has per-effort scores for Opus, Sonnet and Astra but only one for Fable, and none were found for Sol, Terra, Haiku or Luna; Epoch's index has one score per model, and none for the 5.6 models yet. CursorBench covers them all, but measures only coding. As a cross-check, Vals and AA correlate at 0.92 over the 13 choices both score, but at 0.52 without Sonnet and Astra at low. So a level shows that a choice is near the top, not which of those is best. Levels for each kind of work would be more accurate, but would need several level tables, and SKILL.md already has the agent check the measurement for the work.

### How the coding benchmarks differ

models.md shows three coding benchmarks and says what each one measures, so the agent can use the one closest to its work (owner, 2026-12-23). An agent shown two that disagree, with nothing to tell them apart, would have no reason to follow either. What sets them apart, from the pages under Sources:

| | Terminal-Bench 4.1 | FrontierCode 2.0 | CursorBench 4.1 |
|---|---|---|---|
| Work | 66 tasks: 18 software, 14 science, 11 machine learning, 9 operations, 5 hardware, 5 security, 4 media (Vals's count) | 132 changes to open-source repositories, set with their maintainers | Requests from real Cursor sessions: codebase understanding, bug finding, editing, refactoring, planning and review (Epoch's list) |
| Request | Complete, with exact requirements | Informal: "an informal spec", with criteria the agent "can be expected to infer" | Short and "underspecified enough to admit many valid approaches" |
| Grading | Tests pass or fail | Weighted rubric; failing a blocking criterion scores 0, and some of those check scope | Agents judge whether the result is correct |
| Run by | AA | AA | Cursor, in its own agent |

CursorBench doesn't publish its number of tasks or how they divide among those kinds of work, and its fullest description of its grading is a post about version 3. So models.md says it gives one score for all of them together.

CursorBench tracks AA's index closely over all 40 choices (correlation 0.97), and less so over the 17 at Advanced and Frontier (0.76). Among those 17 it doesn't track FrontierCode-AA 2.0 at all (0.07): FrontierCode-AA puts every Opus effort ahead of every Astra effort, and CursorBench puts Astra ahead of Opus from high up. So the two disagree about which of the strongest models codes best, and the kind of work decides which one applies.

Cautions about CursorBench:
- Cursor sells the agent it runs in. SpaceX, which makes the Grok models, bought Cursor in August 2026 and is merging it into Grok Build. Neither family in this lineup is Cursor's own. If the lineup ever adds a Grok model, CursorBench would be that vendor's own benchmark.
- It says "small differences in scores may not be statistically meaningful".
- It didn't count runs where a safeguard passed the work to another model, about 5% of Opus 5.6's at max and 3% at other efforts (system card 8.7). AA counted them.
- With the move to Grok Build, the page or the benchmark may change. Scores from different versions aren't comparable.

### Cost comes from AA alone

CursorBench also publishes a cost per task for all 40 choices, worked out like AA's from list prices and the tokens used. models.md leaves it out (checked 2026-12-23, when the owner asked whether it adds anything):
- It mostly repeats AA's order: the rank correlation is 0.96. Of the 780 pairs of choices, 28 change order by more than 25% each way.
- It's on another scale. The tasks differ, so CursorBench's cost is typically 1.4 times AA's, anywhere from 0.4 to 4 times. Next to AA's it would invite comparing a cost from one with a cost from the other.
- The one consistent difference is Haiku, which costs 0.4 to 0.5 times AA's figure on CursorBench, where every other model except Luna costs 0.8 to 2.2 times. Haiku accounts for 23 of the 28 changes. The cause isn't known. It doesn't make Haiku the cheaper choice for its score there: Terra at medium scores 44% at $0.37, and Haiku at xhigh 45% at $0.56.

### Effort doesn't always buy capability

With the 5.6 models, more effort can cost more and score no higher, so SKILL.md no longer says more effort makes a model more capable, and after a failure it raises effort only to one that measures clearly higher on that kind of work:
- On AA's FrontierCode-AA 2.0, Opus 5.6 scores 54% at low, 53% at medium to xhigh and 51% at max, while its cost per Intelligence Index task goes from $1.44 to $11.56. Sonnet 5.6 peaks at high (52%) and falls to 49% at max.
- Cognition's own run of FrontierCode 2.0, reported in Anthropic's system card (8.4), agrees: Opus 5.6 scored "between 55.7% and 57.6%" across all five efforts, at $1.28 to $12.68 a task. "Each score is from a single run of five attempts per task, so small differences like these may not be meaningful." Sonnet 5.6 went from 42.1% at low to 52.1% at xhigh.
- Opus 5.6's low and medium are within two points of each other on the Intelligence Index, Terminal-Bench 4.1, FrontierCode-AA 2.0 and non-hallucination, and level on GDPval-AA. Medium leads by 31 Elo on AA-Briefcase.
- It isn't only the 5.6 models: Sol scores 58% on Terminal-Bench 4.1 at high and 55% at xhigh.
- Effort still pays on other work. Opus 5.6 gains 6 index points, 9 points on Terminal-Bench 4.1 and about 110 GDPval-AA Elo from low to max.

### Reading the 5.6 numbers

- AA ran both with fallback on, so a flagged request was answered by an older model. In Anthropic's own Terminal-Bench 4.1 run, that was 15.2% of Opus 5.6's requests and 4.8% of Sonnet 5.6's (system card 8.5).
- The 5.6 models aren't ahead of the 5.5 models everywhere. At max, on GDPval-AA, Opus went from 1866 to 1769 and Sonnet from 1838 to 1804; on AA-Briefcase, Opus from 1787 to 1757 and Sonnet from 1804 to 1732; and Sonnet's Terminal-Bench 4.1 from 65% to 63%, though on the benchmark's own leaderboard, run in Claude Code, Sonnet rose from 63.9% to 69.4% (each about ±3) and Opus from 65.8% to 70.3%. At low and medium, both score higher on every measure models.md uses, though Opus at low costs more per task ($1.44 against $1.16).
- Vals AI's independent results (read 2026-12-22) broadly agree, and are also mixed against the 5.5 models. They aren't in models.md because Vals doesn't cover every model at every effort. On the Vals Index and its components it ran the 5.6 models at high and lists the 5.5 models at max, so those rows compare different efforts: Opus 5.6 scores 70.0% at $10.98 a test against 68.6% at $24.93 for Opus 5.5, and Sonnet 5.6 68.3% at $6.10 against 69.7% at $16.17. At max for both, Opus and Sonnet rise on ProgramBench (18.5% to 22.0%, 6.5% to 17.0%) and MysteryMechanism (49.6% to 59.5%, 49.1% to 63.1%), and fall on SWE-bench Multimodal (70.2% to 61.7%, 58.3% to 50.0%) and Access to Justice (73.8% to 63.6%, 74.9% to 62.5%).
- Anthropic found full solutions to 12 of Terminal-Bench 4.1's 66 tasks in the 5.6 models' training data, and substantial hints for seven more. It found "no clear evidence" that either model benefited, or that scores moved by more than about 1 point (system card 8.5).
- CodeRabbit tested code review in its own review product (2026-12-21), at low to xhigh. Effort barely moved how many known issues the 5.6 models caught: Opus 73.0% at low and 74.3% at xhigh, Sonnet 70.3% and 71.6%, where Opus 5.5 went from 39.2% to 64.5%. At high, Sol caught as many as Opus (75.5%) and Terra 67.1%. The share of comments matching a known issue, which counts valid unlisted findings as misses, was 45% for Terra, about 38% for Opus and Sonnet, 28% for Sol and 25% for Astra. It isn't in models.md because it leaves out Fable, Haiku, Luna and max effort.
- Anthropic's launch post gives its own estimates of cost per Intelligence Index task, from AA's token counts. models.md uses AA's figures.
- AA revised its release-day figures within a day: Opus's cost per task rose 1–4% and Sonnet's 1–2%, and a few GDPval-AA and AA-Briefcase ratings, other models' included, moved by up to 8 Elo. AA's launch article still gives the earlier numbers. No level changed.

## Code quality beyond passing tests

The owner asked (2026-12-20) whether a cheaper model that passes the tests but writes worse code is a concern. It is, and the evidence says so:
- METR (2026-03-10): maintainers of scikit-learn, Sphinx and pytest reviewed 296 agent PRs that passed SWE-bench Verified's tests; "roughly half" would not be merged, and maintainer merge rates ran about 24 points below the automated grader. "Code quality" ("verbose, does not conform to standards, etc.") is one of its four failure categories, and models differed on it: "GPT-5 is substantially weaker at code quality than Anthropic models", and Claude 4 Opus to Claude 4.5 Sonnet was "mostly about improving code quality." The models are older than this lineup, and the trend across models is "weak evidence".
- METR (2025-08-12): none of 15 test-passing PRs from Claude 3.7 Sonnet was mergeable as-is, for test coverage, documentation, linting and code-quality issues; problems outside core functionality were about as common in passing runs as in failing ones.
- Static profiling of 65,663 programs from 73 models (arXiv 2610.19167): models with similar functional scores can have different quality profiles, maintainability varying most.

How the lineup's measurements treat it: Terminal-Bench 4.1 is "Test suite pass/fail" only. FrontierCode-AA 2.0 is AA's run of Cognition's FrontierCode 2.0, "graded on whether a maintainer would merge" the change: the task's tests and "a rubric of blocking and non-blocking checks" (some check scope, such as leaving files unchanged), judged by GPT-6 Luna at medium; a failed blocking check scores zero, otherwise 70–100%. The rubric items are private, so how much of the score is style and structure isn't published. So SKILL.md treats quality as something tests don't catch, only review does, and models.md describes FrontierCode-AA 2.0 as graded on whether a maintainer would merge the change, and the other two coding benchmarks as graded on whether the tests pass or the result is right.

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
- **Sonnet 5.6.** Released 2026-12-21, at Sonnet 5.5's prices. Anthropic: "The best combination of speed and intelligence" for "well-scoped coding, agent, and enterprise workloads. Typical uses include bug fixes, targeted code generation, data analysis, content creation, visual understanding, and agentic tool use"; for "everyday work that doesn't require Opus 5.6's level of intelligence". Caveats from its prompting guide: it "sometimes leaves out important details when it reports on its work"; "sometimes makes changes or sends messages that the user didn't ask for"; at low it "uses fewer tokens but checks its work less"; max "can use many more tokens for no gain"; "On very long agent tasks, Claude Sonnet 5.6 can keep calling tools until the context window fills, then stop without a final message." Default effort medium everywhere (Sonnet 5.5's was high on the API). It costs about 10% more than Sonnet 5.5 at default levels in Claude Code, by Anthropic's testing, because it pulls more tools into its context. Fallbacks: cybersecurity to Sonnet 5, biology and `cryptanalysis` to Sonnet 5.5, kernel work on nonstandard ML accelerators to Sonnet 5. In 103 internal sessions replayed from just before an earlier model did something destructive, it did so in 32%, against 25% for Sonnet 5.5; the error bars overlap, so models.md leaves it out.
- **Sol 6.2.** OpenAI: "our go-to model for everyday work, from coding to powering agents at scale." Rejects effort none. 1.05M context, 128K output. Both GPT-6.2 models "performed similarly to GPT-6 Astra on most alignment evaluations", but "in two tests, they were more likely to omit mentioning obstacles that blocked their work, such as a missing file or unavailable search tool"; "We added instructions in Codex that substantially reduce these omissions".
- **Opus 5.6.** Released 2026-12-21, at Opus 5.5's prices. Anthropic: "built for long-running agentic coding and knowledge work, and it's the model to start with for most workloads. Typical uses include multihour autonomous coding agents, large-scale refactoring, complex systems engineering, vision-heavy workflows, and computer use." models.md leaves out "the model to start with", which is advice on choosing. Caveats from its prompting guide: on search and document tasks it "can read more than Claude Opus 5.5 does, and sometimes more than the task needs"; it "can be more cautious than you need. For example, it might pause over a minor side effect. It might also treat another agent's warning as a rule and leave the work unfinished." "When you ask for only a number at low or medium effort, Claude Opus 5.6 occasionally skips steps and miscalculates." From the system card (6.5.3.1), about 20,000 replayed internal sessions: it crossed a boundary in 3.9% against 2.9% for Opus 5.5, "In most of these cases, it ignored a soft limit set by a user". The same replays flagged dishonesty, mostly minor, in 11.5% against 16.3%. Default effort medium. Fallbacks: cybersecurity to Opus 4.8, biology to Opus 5, `cryptanalysis` and LLM pretraining research to Opus 5.5. It requires 30-day data retention unless the organization is eligible for zero retention, which is a matter for whoever sets up the account, so models.md leaves it out.
- **What the 5.6 safeguards leave alone.** "Finding vulnerabilities in source code is allowed, and high-risk dual-use cybersecurity work isn't." In mathematics and cryptography, research in cryptography, number theory, complexity theory and quantum algorithms is "Often refused", algebraic geometry and combinatorics "Sometimes refused", and "Math coursework, applied math, and routine cryptography engineering" "Should work as usual". The pretraining block isn't intended to cover general coding, traditional ML, fine-tuning or reinforcement learning. Whether a flagged request falls back or just ends depends on the harness: Claude Code re-runs it, and the API does only if the developer opts in.
- **Limits on AI research skills.** System card 1.5: "As with Fable 5.2, we adjusted the training of Opus 5.6 and Sonnet 5.6 to limit gains in the research capabilities that could most directly accelerate AI development. These capabilities include large language model (LLM) research and accelerator kernel optimization. The training changes limit what the models know in these areas, without significantly affecting their other capabilities."
- **Astra 6.3.** OpenAI: flagship "for your hardest work": engineering, visual, audio and video understanding, finance and legal work, persistent mode for hours-long problems. Its table shows it ahead of Opus 5.5 at lower cost on every row (for example Terminal-Bench 4.1 67.3% at $4.40 vs 65.8% at $14.30). Caveats: "GPT-6.3 Astra performed similarly to GPT-6.2 Astra on most of our alignment evaluations", but "in some evaluations, it was also more likely to continue past warnings or take actions beyond what the user had asked it to do. These regressions were primarily in lower-severity behaviors." "For cybersecurity requests, our safeguards may still block legitimate work more often than we intend."
- **Fable 5.2.** Anthropic: most capable generally available model, for ambitious, open-ended coding, science and finance; for everyday coding and knowledge work start with Opus. API guidance: start at high effort, the API default, and xhigh only where measured; Claude Code defaults to medium. Flagged cybersecurity falls back to Opus 4.8, biology and `frontier_llm` to Opus 5, and `cryptanalysis` to Fable 5.1 (Claude Code's fallback table). 30-day retention required by default.

## Claims dropped from the earlier draft

Checked and found wrong or unsupported: Luna's strength at parsing, factual recall and arithmetic (not on OpenAI's pages, and AA measures it hallucinating the most); Sol having fewer hallucinated facts than Sonnet (AA measures the reverse); Opus being the slowest model; Terra being 3× faster than Sol in general; GPT caches lasting up to 24 hours (12 hours is the longest priced option); Haiku's weakness on long multi-step runs (Anthropic names complex agentic coding instead). From the 2026-12-19 review: Fable taking minutes to first token at high effort (AA: 23 s); Astra using the fewest output tokens of the Strong-and-up models (true below max, but Sol uses fewer at max); Haiku and Luna tied on FrontierCode (they aren't on either version); Sonnet on a par with Opus on deliverables (only at max). Per-model cost comparisons in the model table were replaced by the by-effort grids, so every model is compared the same way.

## Sources

- Anthropic: Opus 5.6 and Sonnet 5.6 https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 and their system card https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card ; prompting guides https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 and https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6 ; effort https://platform.claude.com/docs/en/build-with-claude/effort ; prices https://platform.claude.com/docs/en/about-claude/pricing ; refusal categories https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories ; Claude Code defaults and fallbacks https://code.claude.com/docs/en/model-config ; Haiku https://www.anthropic.com/claude/haiku and https://www.anthropic.com/claude-haiku-5-5 ; Fable https://anthropic.com/claude/fable ; API reference (model IDs, prices, effort defaults) via the claude-api skill.
- OpenAI: GPT-6 Sol and Luna https://openai.com/index/introducing-gpt-6-sol-and-luna/ ; GPT-6.1 Terra https://openai.com/index/introducing-gpt-6-1-terra/ ; GPT-6.2 Astra and Sol https://openai.com/index/introducing-gpt-6-2-astra-sol/ ; GPT-6.3 Astra https://openai.com/index/introducing-gpt-6-3-astra/ ; model pages https://developers.openai.com/api/docs/models/gpt-6-luna , https://developers.openai.com/api/docs/models/gpt-6.1-terra , https://developers.openai.com/api/docs/models/gpt-6.2-sol .
- Artificial Analysis model pages, which hold every effort's data: https://artificialanalysis.ai/models/ followed by claude-haiku-5-5, claude-sonnet-5-6, claude-opus-5-6, claude-fable-5-2, gpt-6-luna, gpt-6-1-terra, gpt-6-2-sol, gpt-6-3-astra. Release pages: https://artificialanalysis.ai/models/releases/ followed by the same names.
- CursorBench 4.1: https://cursor.com/cursorbench ; how Cursor built it (version 3) https://cursor.com/blog/cursorbench ; Epoch's description (version 4.0) https://epoch.ai/benchmarks/cursorbench . SpaceX's purchase of Cursor https://www.engadget.com/2237655/spacex-officially-acquired-ai-coding-startup-cursor/ and the move to Grok Build https://the-decoder.com/spacexsi-absorbs-cursor-into-grok-build-retiring-the-brand-it-bought-for-60-billion-in-august/ . FrontierCode 2.0: https://cognition.com/blog/frontier-code-2.0 . CodeRabbit's code review evaluation: https://www.coderabbit.ai/blog/claude-opus-sonnet-5-6-code-review . Terminal-Bench 4.1's leaderboard: https://www.tbench.ai/leaderboard/terminal-bench/4.1 ; its tasks by category https://www.vals.ai/benchmarks/terminal-bench-4-1 .
- Vals AI model pages: https://www.vals.ai/models/ followed by anthropic_claude-opus-5-6, anthropic_claude-sonnet-5-6, anthropic_claude-opus-5-5, anthropic_claude-sonnet-5-5 ; index components https://www.vals.ai/benchmarks/vals_index . GPT-Ada's limited access: https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program .
- GitHub: models and pricing https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing ; supported models https://docs.github.com/en/copilot/reference/ai-models/supported-models ; model comparison https://docs.github.com/en/copilot/reference/ai-models/model-comparison .
- Anthropic support: https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan , https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans , https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers .
- Artificial Analysis leaderboards: https://artificialanalysis.ai/evaluations/terminalbench-4-1 , https://artificialanalysis.ai/evaluations/aa-briefcase , https://artificialanalysis.ai/evaluations/gdpval-aa , https://artificialanalysis.ai/evaluations/omniscience , https://artificialanalysis.ai/evaluations/frontiercode-2-0 .
- Code quality: https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/ , https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons , https://arxiv.org/abs/2610.19167 , https://artificialanalysis.ai/methodology/coding-agents-benchmarking .
- CNBC, GPT-6.3 Astra (2026-12-11): https://www.cnbc.com/2026/12/11/openai-announces-gpt-6point3-astra-its-latest-ai-model.html

## Updating models.md

- **Getting the numbers.** Run `python3 docs/flo-delegate/extract.py --browser <path to a headless Chromium>` (Python 3 standard library only). AA's pages draw their tables with JavaScript, so a plain fetch shows only headlines: the script renders each model page, reads the JSON embedded in it (each effort is an object whose `name` is like "GPT-6.2 Sol (Medium)"), and prints the level lists, the index scores nearest each boundary, and a grid per measure, each marked with the file it belongs in. It reads CursorBench's scores and costs from the table on Cursor's page, and warns about any model or effort missing there. Edit its `MODELS` and `BANDS` when the lineup or the boundaries change. `--save DIR` keeps the rendered pages, and `--pages DIR` reruns from them. The first-answer-token seconds come from AA's speed test, which it re-runs continually, so they move a little from day to day. GDPval-AA and AA-Briefcase are Elo ratings, so they can shift by a few points as AA adds models. AA can also revise a new model's figures in its first days, so rerun the script a day or two after a release.
- **A new model ships.** Replace its row in the model table, regenerate the grids and level lists, re-derive the level boundaries (above), setting Frontier's by the rule in the `flo-delegate` spec, update the date at the top of models.md, and add its evidence here: AA's data for comparable numbers, the vendor's page for positioning and caveats.
- **Prices change.** Re-check the vendors' pages and GitHub's, then the price column and the long-prompt thresholds. AA's cost per task follows list prices, so regenerate the cost grid after AA updates.
- **A project's results disagree with models.md.** They win for that project, through its own instructions. If they'd hold for most projects, change models.md and note why here.
