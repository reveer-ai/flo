# What flo is

Stated by the project owner on 2026-11-21, and corrected in FLO-1's proposal review the same day. This is the product definition so far; work should trace back to it.

flo is for workflow: it will handle the entire workflow for developing agentic software, as the owner sees makes sense. It isn't only about reviewing agentic work (owner, 2026-11-21, correcting an earlier framing).

Review is the idea flo started from: an agent should spin out a review agent before code goes to a human for review, and designs and specs should get reviewed the same way. That's one part of the workflow, not the whole of it.

flo doesn't promote a workflow (owner, 2026-12-04). Each project plans and tracks its work its own way, and flo's skills fit around that: they find what they need in the project and ask the user when they can't. The skills don't name particular products, workflows or models (models added 2026-12-06, since projects may use any suite), and their text is short prose rather than lists. The delegation skill (FLO-11) is an exception: it names specific models, because choosing among them is its whole job (owner, 2026-12-19). The skill stays model-agnostic, and a model reference file shipped with it names the models: to start, the newest of each Claude and GPT line (owner, 2026-12-19). flo updates that file in releases as models change. The skill is `flo-delegate` (owner, 2026-12-19) and, for now, covers only model selection: choosing a subagent's model and reasoning effort, and escalating when it fails. Orchestration (what to delegate, briefing, checking results) is left out (owner, 2026-12-19). The owner wants it evidence-driven (2026-12-19): the model reference conveys measured evidence accurately and leaves the choice to the agent, with no prescriptions such as which model builds and which checks, and nothing stated outright that a correct reading of the evidence should conclude on its own (for example, that Opus and GPT-6.3 Astra get used similarly while Fable is rarely worth its cost). A model's capability level must not make it look costlier than it is. Results from long-running modes such as Astra's persistent mode stay out of the comparisons. Choosing the right model for the task covers per-token and plan billing alike, so the skill doesn't reason about plans. The one exception: don't choose Fable when the session runs on a subscription plan, where it uses usage credits; that rule lives in the model reference, the skill's only mention of plans (owner, 2026-12-19, replacing a broader plan-billing section the same day). The draft is `skills/flo-delegate/` on FLO-11's branch, with maintainers' evidence in `docs/flo-delegate/`, outside what ships.

FLO-1 set up the repository and shipped an empty package. FLO-2 to FLO-4 built the first skill, `flo-review`, which is flo's only skill as of `0.5.0`. FLO-8 extended it (see below). [ideas.md](ideas.md) collects other possibilities that aren't decided yet.

## Worktree isolation

The owner wants worktree isolation as part of flo itself (2026-12-15). A flo session can read, investigate, and discuss in the main checkout. Once there is a concrete change to make, or investigation requires a write to the checkout or its Git index, the session moves into a dedicated worktree before writing. This includes proposals and experimental edits. A session can resume in the task's existing worktree if no other session is writing there.

Carry over the conversation and findings. If edits already exist, move only those known to belong to the task and leave unrelated changes alone. If the session cannot establish a safe worktree or distinguish the task's edits, it pauses.

When the harness already creates a worktree for the session's task, flo follows the harness's setup and works there, even if the harness uses a different path (owner, 2026-12-15). Worktrees created by flo live under `.flo/worktrees/` at the project root, with one directory per task branch. Git must ignore `/.flo/worktrees/`. How flo enforces these rules is still open.

## What it ships as

An npm package, **`flo-ai`**, whose command is **`flo`**. The npm name `flo` belongs to an unrelated package, so `npx flo` won't run flo; it has to be `npx flo-ai`.

flo ships skills, and `flo init` installs them: it copies them into the project's `.agents/skills/`, and if `.claude/skills/` exists, it symlinks them there to the `.agents/skills/` copies (owner, 2026-11-21). Rerunning it replaces them with the running version's copies.

`flo update` updates flo itself to the latest version on npm, using npm only (owner, FLO-10, 2026-12-19). It updates the global `flo` command if that's what's running, the project's `flo-ai` dependency in `package.json` and npm's lockfile (keeping a `^`, `~` or exact version's style, and leaving any other spec alone), and the project's flo skills, by running the new version's `flo init`, in that order. It first appeared in `0.4.0`. Besides `init` and `update`, the command answers only `--help` and `--version`.

Every skill flo ships is named `flo-<name>` (owner, 2026-11-22), so a project can tell which skills in its skills folders flo manages. A test in `test/init.test.js` enforces it.

The first skill is **`flo-review`**: FLO-2 shipped it in `0.2.0` as `peer-review`, and FLO-3 renamed it in `0.2.1`, with no cleanup of old installs since nobody had used flo yet. flo's workflow is agent-led (owner, 2026-12-06), so `flo-review` runs whenever an agent is about to hand the user something finished. Above all, that's a change's design or its implementation, which are what the owner wants reviewed. A design is whatever says what a change is for and how it will be built (a proposal, a design doc, specs, tasks). The owner doesn't mean an agent's working plan for a task, though the skill leaves that unsaid as too specific (owner, 2026-12-06). An agent that didn't write it, on a model capable enough for the work, reviews it before the user sees it. The author applies what holds up, and the work goes to the user following the project's own handoff norms. The user can also ask for a review of their own work, and then the agent brings them the findings instead of changing it. FLO-4 (`0.3.0`) extended it from finished implementations to all of this. A design handed over in parts is reviewed part by part, with what's already approved treated as settled, and anything still unreviewed is reviewed before implementation starts (owner, 2026-12-04). Both reviews ask whether the approach is the best one, not just one that works. FLO-8 (`0.5.0`: its own bump to `0.4.0` collided with FLO-10's, so it shipped in a follow-up PR) made reviews an exchange between agents that converges on agreement (owner, 2026-12-19). Reviewers are continued when what they know helps, including across revisions, and are pointed to their material instead of handed copies. A revision after the user's feedback is reviewed on what changed. Each round is complete, and rounds go on until author and reviewer agree, with no cap. Only a finding they still can't agree on once each has laid out its case goes to the user. The user is whoever the work is handed to, a person or another agent, and the reviewer may question the user's decisions too. flo's own repo doesn't use it yet; adopting it would change [workflow.md](workflow.md), which is a separate decision.

## Prior art for scoping

Each of the owner's projects has worked out its own version of this workflow by hand. Read these when flo is scoped:

- `../jen/.agents/skills/review-change/` and `../jen/.agents/skills/deliver-change/`: skills to review a change on its pull request, then hand it to the maintainer.
- `../edda/edda/conventions.md` ("Hand work to Josh for review before anything else") and `../edda/edda/ideas.md` (ending implementation with a handoff for review, listed as an idea).

flo's own [workflow.md](workflow.md) is how flo is built, not yet what flo prescribes.
