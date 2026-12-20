# Proposal

Implements Linear issue **FLO-11** (Add a delegation skill).

This change started from a draft of the skill, worked out with the owner, instead of from a proposal (owner, 2026-12-19). The artifacts are written from that draft, which is on this branch.

## Why

Agents hand work to other agents all the time: subagents, new sessions, scheduled runs. Each time they choose a model and a reasoning effort, usually by habit. A subagent with no model set often inherits the parent's, so cheap work runs at the parent's price. A task given to too weak a model comes back wrong, and nobody may notice. The choice is hard to make well, because the models' capability and cost differ by more than an order of magnitude and shift with every release. Per-token price is a poor guide: what matters is cost per finished task, which depends on how many tokens a model spends and on the effort it runs at.

## What Changes

- **A `flo-delegate` skill**, shipped in the `flo-ai` package. When an agent is about to start, retry or escalate another agent, or someone asks which model to use, it has the agent:
  1. **Size the work** to the lowest of five capability levels (Light, Everyday, Strong, Advanced, Frontier) that can reliably do it, from how well-defined it is, whether a mistake would be caught, and what a mistake costs.
  2. **Choose a model at an effort.** Every model at an effort that reaches the level or above is a candidate. The agent checks the candidates on the measurement for this kind of work and takes the lowest cost per task among those that will get it right. It names the model and effort on every delegation, and has another model family review where it can.
  3. **Choose again when it fails,** only when the model's reasoning fell short, never giving the same choice a third attempt: more effort when it ran out of reasoning, the other family's closest choice when it hit a blind spot, a higher level when the work was harder than sized.

  It also gives starting levels for common work, honours a model or effort someone names, and turns repeated lessons into proposed lines for the project's instructions.
- **A model reference, `references/models.md`, shipped with the skill.** The skill names no model. The reference covers the newest model of each Claude and GPT line: prices, vendor positioning and caveats, and independent measurements of every model at every reasoning effort (capability level, cost per task, agentic coding, code a maintainer would merge, professional deliverables, hallucination). It presents evidence and draws no conclusions about which model to pick (owner, 2026-12-19). flo updates it in releases as models change.
- **An exception to flo's rule that skills name no models,** approved by the owner (2026-12-19): the reference names specific models, because choosing among them is the skill's whole job.
- **Plans are mentioned once.** Choosing the right model for the task covers per-token and plan billing alike, so the skill doesn't reason about plans. The one exception is in the reference: don't choose Fable when the session runs on a subscription plan, where it draws on usage credits or a separate, faster-draining limit (owner, 2026-12-19).
- **Out of scope: orchestration** (what to delegate, how to brief, how to check results). The skill covers model selection only (owner, 2026-12-19).
- **Maintainer evidence, not shipped:** `docs/flo-delegate/model-evidence.md` holds the sources and numbers behind every claim in the reference, and `docs/flo-delegate/extract.py` regenerates the measurements.
- **Release:** bump `flo-ai` to `0.6.0` (a new skill on `0.x`).

## Capabilities

### New Capabilities

- `flo-delegate`: the skill and its model reference: when it runs, how the agent sizes work, chooses a model and effort, reviews and chooses again on failure, and what the reference must and mustn't contain.

### Modified Capabilities

- `init`: `flo init` already copies each skill's whole folder, but the spec only describes `SKILL.md`. New requirements make a skill's other files, such as `references/`, part of the copy, and require every relative link in a shipped skill to resolve inside its own folder, so a skill still works once copied.

## Impact

- New: `skills/flo-delegate/SKILL.md`, `skills/flo-delegate/references/models.md`, `docs/flo-delegate/model-evidence.md` with `docs/flo-delegate/extract.py`, which regenerates its measurements, and tests in `test/init.test.js` that the skill ships with its reference and that skill links resolve.
- Changed: `package.json` (version `0.6.0`, and the description, which says flo installs one skill), `README.md` (which says flo ships one skill), and the record's `vision.md`.
- `bin/flo.js` doesn't change: `flo init` and `flo update` already copy whole skill folders.
- flo's own repo doesn't install `flo-delegate`; adopting it is a separate decision, as for `flo-review`.
- Publishing `0.6.0` goes through the existing release workflow when the PR merges.
