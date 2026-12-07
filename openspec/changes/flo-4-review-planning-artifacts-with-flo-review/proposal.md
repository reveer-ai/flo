# Proposal

Implements Linear issue **FLO-4** (Review planning artifacts with flo-review). The issue says "planning", but in PR review the owner settled on "design" for what's reviewed before implementation.

## Why

`flo-review` gets an independent review of an implementation once it's built. The change's design, which came before it, gets no such review: the user is the first to read how the problem was understood, the approach chosen, and the specs and tasks that follow from them. A mistake there is the most expensive kind, because everything after it is built on it. `edda/vision.md` already says designs and specs should be reviewed the same way code is.

## What Changes

`flo-review` will run whenever an agent is about to hand the user something finished (owner, 2026-12-06, in PR review). That's above all a change's design or its implementation. A design here is whatever says what a change is for and how it will be built: a proposal, a design doc, specs, tasks, or whatever else the project uses. An agent's working plan for how it will tackle a task isn't a design and isn't reviewed. The user can also ask for a review of a design or other work, their own included. It's the same skill with the same shape (a fresh reviewer, apply what holds up, hand off).

The reviewer judges a design against the user's request as it was given and against the project as it is. It asks whether the problem is understood and framed right, whether the specs and tasks follow from the approach and cover it, and above all whether the approach is the best solution to the problem: the most elegant, simple and robust one among the realistic alternatives, not just one that would work. When the reviewer thinks there's a better approach, it says what that approach is and why it's better. The implementation review asks the same question of the approach the code takes, which extends its current "does what it was meant to, and simply".

The skill stays agnostic about how a project designs changes. flo doesn't promote a workflow, so the skill names no tool or format. The agent gathers the design from wherever the project keeps it. If what it finds doesn't seem like enough to judge the change by, it shows the user what it found and asks whether that's everything before starting the review.

A design can't be run, so a finding about one is shown differently from a finding about code. It points to the passage and to what that passage contradicts or leaves out: the request, the code, or another part of the design. The rest carries over unchanged. Findings that would change something the user decided go to the user as questions, fixes are re-reviewed until nothing new turns up, and the review stays out of the repository. The review comes before the user's approval of the design and never replaces it.

The skill text stays short and is written as prose. It doesn't name products, and it no longer names models either: the reviewer runs on a model capable enough for the work, and the more complex the work, the more capable the model (owner, 2026-12-06, in PR review).

Bump `flo-ai` to `0.3.0`, since this is new behavior on `0.x`.

Open for the design doc: when a project approves a design in stages, as flo itself approves the proposal before the design doc, should the review run at each stage or once, before implementation? And should one skill cover designs and implementations, or should the design review be its own skill?

## Capabilities

### Modified Capabilities

- `flo-review`: the skill runs whenever an agent hands the user finished work, designs as well as implementations, and when the user asks for a review of their own work. New requirements cover what counts as a design, what the agent gathers and when it asks the user, what the reviewer judges in a design, and how a finding about a design is shown. In the implementation review, the reviewer also judges whether the code's approach is the best one. The reviewer's model is chosen for the work, and the skill names no models. The rest of those requirements stay as they are.

## Impact

`skills/flo-review/SKILL.md` gets rewritten, along with its spec. The README and the `package.json` version change too. `edda/vision.md` will record that flo stays agnostic about how a project works and that its skills name no product, and it will update its description of `flo-review`. `bin/flo.js` and `flo init` don't change. flo's own repo still doesn't use `flo-review`. Adopting it remains a separate decision.
