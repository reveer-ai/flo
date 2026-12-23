# flo-delegate model evidence

For maintainers of `skills/flo-delegate/references/models.md`: why it says what it does, where its claims come from, and how to update it. It doesn't ship. Last checked 2026-12-23.

Keep this file to what supports the current models.md. Replace what's out of date rather than adding to it. Alternatives and history belong in the OpenSpec change that made the decision.

## Measurements

[Artificial Analysis](https://artificialanalysis.ai/methodology/intelligence-benchmarking) (AA) supplies the levels, the costs and every measurement except CursorBench. It runs all eight models the same way at every effort. Vendors' own benchmarks use different harnesses and efforts, so vendors supply only positioning and caveats.

[CursorBench](https://cursor.com/cursorbench) is the only other source found that scores every model at every effort. models.md uses its scores and not its costs, which rank the choices almost as AA's do but on a different scale.

What to know when reading them:
- **Fallbacks:** AA ran the Claude models with fallback on, so an older model answered flagged requests. In Anthropic's own Terminal-Bench 4.1 run that was 15.2% of Opus's requests and 4.8% of Sonnet's ([system card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card) 8.5). CursorBench left those runs out.
- **Training data:** Anthropic found full solutions to 12 of Terminal-Bench 4.1's 66 tasks in the 5.6 models' training data, and no clear evidence that they raised the scores (system card 8.5).
- **Gaps:** AA has no GDPval-AA result for Astra, and has Sol's only at max. Astra's persistent mode is left out because it can work on one problem for hours.
- **Who runs CursorBench:** Cursor sells the agent it runs in, and belongs to [SpaceX](https://www.engadget.com/2237655/spacex-officially-acquired-ai-coding-startup-cursor/), which makes the Grok models. If Grok ever joins the lineup, this becomes a vendor's own benchmark.
- **Non-hallucination** is 1 minus AA-Omniscience's hallucination rate, which is wrong answers as a share of all answers that weren't correct.

### The coding benchmarks measure different work

They disagree about the strongest models: FrontierCode-AA puts every Opus effort ahead of every Astra effort, and CursorBench puts Astra ahead from high up. So models.md describes the work and grading of each, and the agent uses the one closest to its task. The descriptions come from:
- **Terminal-Bench 4.1:** [Vals's breakdown of its tasks](https://www.vals.ai/benchmarks/terminal-bench-4-1).
- **FrontierCode 2.0:** [Cognition's post](https://cognition.com/blog/frontier-code-2.0), and AA's methodology for how it runs it.
- **CursorBench 4.1:** [Epoch's list of its kinds of work](https://epoch.ai/benchmarks/cursorbench), and [Cursor's post on how it's built and graded](https://cursor.com/blog/cursorbench), which covers version 3. Cursor doesn't publish how the tasks divide among those kinds.

### Passing tests isn't the same as good code

Maintainers would not have merged about half of 296 agent PRs that passed SWE-bench Verified's tests, and models differed on code quality ([METR](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/)). So SKILL.md treats quality as something only review catches, and models.md includes FrontierCode-AA, which grades whether a maintainer would merge the change.

### More effort doesn't always score higher

On FrontierCode-AA, Opus scores 54% at low and 51% at max, at eight times the cost per task. Cognition's own run is just as flat, at 55.7% to 57.6% across the five efforts (system card 8.4). On Terminal-Bench 4.1 the same step gains Opus about 9 points. So SKILL.md raises effort only to one that measures clearly higher on the kind of work.

## Levels

A level is a range of AA's Intelligence Index, rounded as AA shows it. The index combines knowledge work, coding, science and general ability, so a level shows roughly how capable a choice is overall, not which is best at one kind of work. For that, SKILL.md has the agent check the measurement for the work.

Each boundary sits in a gap between scores, so a small revision doesn't move a choice across it: 26.3 to 31.2 for Everyday, 41.1 to 45.9 for Strong, 51.8 to 53.5 for Advanced and 54.2 to 57.4 for Frontier. Frontier's start follows the rule in the `flo-delegate` spec, under "The Frontier level moves with the strongest models".

## Models and prices

The lineup is the newest of each Claude and GPT line that anyone can use. That leaves out OpenAI's GPT-Ada, which is [limited to customers OpenAI selects](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program).

Where the facts that apply to every model come from:
- **Prices, caching and long prompts:** [Anthropic's pricing](https://platform.claude.com/docs/en/about-claude/pricing), and OpenAI's page for each model. [GitHub's pricing page](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing) lists them all together.
- **Effort defaults:** [Anthropic's effort guide](https://platform.claude.com/docs/en/build-with-claude/effort), [Claude Code's model settings](https://code.claude.com/docs/en/model-config) and OpenAI's page for each model.
- **Work that falls back:** the fallback table in Claude Code's model settings, and [Anthropic's refusal categories](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories) for what the safeguards leave alone.

Where each model's positioning and caveats come from:
- **Haiku 5.5:** its [product page](https://www.anthropic.com/claude/haiku) and [launch post](https://www.anthropic.com/claude-haiku-5-5).
- **Luna:** its [model page](https://developers.openai.com/api/docs/models/gpt-6-luna).
- **Terra:** its [launch post](https://openai.com/index/introducing-gpt-6-1-terra/) and [model page](https://developers.openai.com/api/docs/models/gpt-6.1-terra).
- **Sonnet 5.6:** positioning from [Anthropic's guide to choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model). Caveats from its [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6), and from the effort guide for low and max.
- **Sol:** its [launch post](https://openai.com/index/introducing-gpt-6-2-astra-sol/) and [model page](https://developers.openai.com/api/docs/models/gpt-6.2-sol).
- **Opus 5.6:** positioning from the same guide to choosing a model. Caveats from its [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), and from the system card for crossed limits (6.5.3.1, about 20,000 replayed sessions) and limited AI research skills (1.5).
- **Astra:** its [launch post](https://openai.com/index/introducing-gpt-6-3-astra/) and [model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra).
- **Fable 5.2:** its [product page](https://anthropic.com/claude/fable), and the effort guide for where to start.

## Fable on subscription plans

models.md keeps Fable off plans because it costs a plan more than other models do. On Pro it runs only on [usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans), billed at API rates. On Max and Ultra it has a [separate weekly limit](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan) and [uses limits faster](https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers). Anthropic documents no way for an agent to tell whether a session is on a plan, so models.md has it ask when it can't.

## Updating models.md

Run `python3 docs/flo-delegate/extract.py --browser <path to a headless Chromium>`. It prints the level lists, the scores on either side of each boundary, and every table in models.md, ready to paste. It also prints first-token times, which models.md gives only as a range. `--save DIR` keeps the pages it read, and `--pages DIR` reruns from them.

- **A new model ships:** update `MODELS` in `extract.py`, set the boundaries again in `BANDS` (Frontier's by the spec's rule), and regenerate everything. Replace the model's row and the date in models.md, and its sources and figures here. AA often revises a new model's numbers in its first days, so run it again a day or two later.
- **Prices change:** update the price column and long-prompt thresholds from the vendors' pages, and regenerate the costs once AA has caught up.
- **A project's results disagree with models.md:** they win for that project, through its own instructions. If they'd hold for most projects, change models.md.
