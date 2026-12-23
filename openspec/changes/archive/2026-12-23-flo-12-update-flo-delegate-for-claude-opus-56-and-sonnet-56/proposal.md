# Proposal

Implements Linear issue **FLO-12** (Update flo-delegate for Claude Opus 5.6 and Sonnet 5.6).

## Why

Claude Opus 5.6 and Claude Sonnet 5.6 came out on 2026-12-21 and replace the 5.5 models as the newest of their lines. `flo-delegate` still measures the 5.5 models, so an agent following it chooses from evidence that no longer describes what it runs. The difference is large: at medium effort, Opus goes from 45 to 59 on Artificial Analysis's (AA's) Intelligence Index and from $2.91 to $1.62 a task.

The new measurements also contradict the skill itself. `SKILL.md` says more effort makes a model more capable, and that an agent which ran out of reasoning should get more effort. On AA's measure of mergeable code, Opus 5.6 scores 54% at low and 51% at max, at eight times the cost per task. Following the skill there would pay more for nothing.

## What Changes

- **The model reference covers the 5.6 models.** Their prices, positioning, caveats, fallbacks and effort defaults replace the 5.5 models'. Every measurement and level list is regenerated from AA's data. The rest of the lineup was checked and hasn't changed.
- **The reference adds CursorBench 4.1 and says how the three coding benchmarks differ.** CursorBench is the only source besides AA that scores every model here at every effort. It disagrees with FrontierCode-AA about which of the strongest models codes best, so each benchmark's description says what work it covers and how it's graded, and the agent uses the one closest to its own work. Levels and costs still come from AA alone.
- **The spec gains a rule for where Frontier starts, so it moves with the models.** The line goes in the widest gap a little below the best score, and is set again at every update. It gives 56 for the 5.6 models, so the boundaries don't change. What reaches each level does: every Opus effort is now Frontier, and Sonnet runs from Strong to Frontier.
- **The skill stops assuming that effort buys capability.** It says effort always costs more and sometimes adds nothing. After a failure from running out of reasoning, the agent raises the effort only to one that measures clearly higher on that kind of work, and otherwise treats the work as harder than sized. The reference tells the agent to read across a model's row to see what a step up buys.
- **The reference says what happens without a fallback.** Work that a safeguard re-routes to an older model is refused when the harness has no fallback set up.
- **The maintainers' evidence and `extract.py` follow the new lineup**, and `extract.py` reads CursorBench too.

Bump `flo-ai` to `0.6.1`, a patch: the change keeps an existing skill current and corrects it.

## Capabilities

### Modified Capabilities

- `flo-delegate`: what the agent chooses is judged knowing that effort may add cost without capability; after running out of reasoning, the agent raises effort only where that measures higher; the reference says how effort defaults and safety fallbacks behave; and the Frontier level moves as the strongest models improve.

## Impact

`skills/flo-delegate/SKILL.md`, `skills/flo-delegate/references/models.md`, `docs/flo-delegate/`, `openspec/specs/flo-delegate/spec.md` (when archived) and `package.json`. `bin/flo.js`, `flo init`, the tests and the README don't change. Projects get the update with `flo update`.
