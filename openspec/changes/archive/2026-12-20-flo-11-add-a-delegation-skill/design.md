# Design

## Context

flo is at `0.5.0` and ships one skill, `flo-review`. `flo init` copies each folder under the package's `skills/` into `.agents/skills/` recursively, and `flo update` reruns it. See proposal.md for motivation.

Constraints:

- Nothing flo ships may depend on one coding assistant (`openspec/config.yaml`). Assistants differ in how they start subagents and set their model, and some can't set effort.
- flo's skills don't name products, workflows or models (record, `vision.md`). The owner made an exception for this skill's model reference (proposal.md).
- Models change every few weeks. Vendor benchmarks run on each vendor's own harness and effort levels, so they don't compare across vendors.
- The draft on this branch went through a fresh-agent review and several rounds with the owner (2026-12-19 and 2026-12-20). The decisions below record where it landed and why.

## Goals / Non-Goals

**Goals:**
- An agent that follows the skill picks the cheapest model and effort that will get the work right, from evidence, in any assistant.
- The skill itself doesn't go stale: everything that changes with a release lives in the reference.

**Non-Goals:**
- Orchestration: what to delegate, how to brief an agent, how to check its results (owner, 2026-12-19).
- Reasoning about billing, beyond the one Fable rule.
- Models other than the newest of each Claude and GPT line, to start (owner, 2026-12-19).
- Installing `flo-delegate` in flo's own repo.

## Decisions

### The skill and its reference

**A model-agnostic skill and a shipped model reference** (owner, 2026-12-19). `SKILL.md` says how to choose; `references/models.md` holds the models, prices and measurements. A release that changes models touches only the reference. The reference sits in `references/`, the Agent Skills layout for documents a skill loads on demand (owner, 2026-12-20), and the skill links to it relatively, so the link holds wherever `flo init` copies the folder. *Alternative:* models named in the skill. Rejected, because every release would rewrite the guidance along with the data.

**The reference presents evidence and draws no conclusions** (owner, 2026-12-19). It gives prices, each vendor's positioning and caveats in the vendor's terms, and measurements; it never says which model builds and which checks, or which is worth its cost. A correct reading of the evidence should get there unaided: for example, that Opus and GPT-6.3 Astra end up chosen in similar situations, while Fable is rarely worth its cost. *Alternative:* prescriptions per tier, as in the inspiration draft. Rejected: prescriptions go stale silently and encode one reader's judgment, and the evidence showed several were wrong, such as Sonnet being on a par with Opus, which holds only at max effort.

**Independent measurements, all from one source.** Artificial Analysis (AA) runs every model at every effort the same way, so its numbers compare across vendors. Vendor pages supply positioning and caveats only. Results from long-running modes such as Astra's persistent mode are left out, because a run of up to a day per problem isn't comparable (owner, 2026-12-19).

### Choosing

**Two rules: right first, then cheapest to a correct, finished result.** Cost per task, not per token: a model that spends ten times the tokens at the same price costs ten times as much, and a retry or an unnoticed mistake costs more than any price difference.

**Levels describe capability, not cost, and any level at or above the need is a candidate.** An early draft chose the level first and the model within it, which kept Astra out whenever Opus was enough, though Astra costs less per task. Making every higher level a candidate lets cost decide.

**What the agent chooses is a model at an effort** (owner, 2026-12-20). A review showed that max-effort evidence misleads at the efforts agents actually use, because models lose capability at lower effort by very different amounts: Sonnet's index falls from 52 at max to 28 at medium, Sol's only from 54 to 48. So the reference measures each model at each effort, and a level is a range of AA's Intelligence Index: Light below 30, Everyday 30–42, Strong 43–52, Advanced 53–55, Frontier 56 and up. The boundaries sit in gaps between measured scores, so no model at an effort lies within a point of one. Each level lists what reaches it, cheapest first. *Alternative:* a level per model, with effort as a separate step. Rejected, because the same model spans three or four levels across its efforts.

**The index sets the level; the measurement for the kind of work refines it.** A model at an effort that scores like the level above on the work's own measurement can stand in for it, and one that trails its level by a wide margin counts a level lower. This is how domain differences show without being stated: on deliverables Sonnet at high stands in for Strong, and on agentic coding Astra at medium competes for Advanced.

**Tests prove behavior, not quality** (owner's question, 2026-12-20). METR found about half of test-passing agent PRs wouldn't be merged by maintainers, code quality among the reasons, and models differ on it. So the skill counts code that works but is verbose, tangled or out of scope as a mistake only review catches; trying a cheap model first covers only what its check covers; and the reference says FrontierCode-AA 2.0, graded on whether a maintainer would merge the change, is the measurement that reflects quality, unlike Terminal-Bench's pass/fail.

**Review from the other family, at the level the work needed.** Models of one family share blind spots. Where only one family can run, a fresh agent reviews instead.

**On failure, the next choice depends on how it failed.** More effort on the same model when it ran out of reasoning; the other family's closest choice, even a level lower, when it hit a blind spot; a higher level when the work was harder than sized. Never a third attempt at the same failure. An earlier draft only raised the level, which sent every failed Astra to Fable; now a failed Astra can fall back to Opus at high effort (owner, 2026-12-20).

**The agent chooses only among models it can run, and honours named ones.** Any harness that can start subagents knows which models it can use, so the skill doesn't ask the user (owner, 2026-12-20). A named model or effort is used, with everyday words mapped to the nearest effort ("extra" is xhigh). A model the reference doesn't list is placed against the listed ones by comparable measurements.

**The one plan rule lives in Fable's entry in the reference** (owner, 2026-12-19). On Claude's Pro plan, Fable runs only on usage credits billed at API rates; on Max and Ultra, it has a separate weekly limit that drains faster. Assistants know when they run on a plan, and where they can't tell, the agent asks before choosing Fable. A user who names Fable gets it.

**Defaults for common work and learning from outcomes.** A table gives a starting level and when to move up for about twenty common kinds of work. Consequential choices get one line in the agent's report, and a pattern that holds becomes a proposed line for the project's instructions, which outrank the skill.

### Packaging and tests

**`flo init` is unchanged.** It already copies whole skill folders. The `init` spec gains that requirement explicitly, and a requirement that every relative link in a shipped skill resolves inside its folder, so a copied skill never points at a file the copy lacks.

**Tests** (in `test/init.test.js`): flo ships `flo-delegate` with `references/models.md`, and every relative link in every shipped skill resolves inside the skill. The existing fresh-project test already checks the installed copy matches the package's whole folder.

**The evidence file is for maintainers and doesn't ship.** `docs/flo-delegate/model-evidence.md` traces each claim to its source and explains how to regenerate the measurements: AA draws its tables with JavaScript, so `docs/flo-delegate/extract.py` renders each model page in a headless browser and reads the data embedded in it. The numbers are generated, not copied by hand, and the script is committed so the next update can rerun it.

**Release `0.6.0`:** a new skill is new behavior on `0.x`. The README and `package.json` description stop saying flo ships one skill.

## Risks / Trade-offs

- [The reference goes stale as models ship] → It's dated, flo updates it in releases, and the evidence file says how to regenerate it. A project's own results outrank it through the project's instructions.
- [AA's tasks are long agentic runs, so its cost per task doesn't match a short task's bill] → The reference says to use it to compare, not to predict a bill, and that models with long-prompt surcharges cost relatively less on short prompts.
- [The Intelligence Index is a composite, and the level boundaries depend on its version] → The work's own measurement refines the level, and the evidence file says to re-derive the boundaries whenever the lineup or the index changes.
- [Some assistants can't set a subagent's model or effort] → The agent chooses among what it can set; the reference shows every effort, so an agent held to a default can still read the right column.
- [The skill is long for a flo skill, about 1,500 words, a third of them the defaults table] → An agent looks up a row of the table rather than reading it through, and the reference loads only when the agent follows the link.
- [Naming models ties the shipped files to two vendors' lineups] → Only the reference names them, and it starts with the newest of each line, as the owner chose.

## Migration Plan

None: this adds a skill. Projects get it with `flo init` or `flo update` once `0.6.0` is published. Rolling back means releasing a version without it; `flo init` removes nothing it no longer ships, so a project would delete `.agents/skills/flo-delegate/` by hand.
