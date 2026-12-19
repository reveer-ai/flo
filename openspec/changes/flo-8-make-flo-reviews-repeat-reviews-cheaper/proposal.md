# Proposal

Implements Linear issue **FLO-8** (Make flo-review's repeat reviews cheaper).

## Why

`flo-review` runs each time an agent delivers something to the user. The first review of a delivery needs a reviewer with a fresh context that reads the project for itself: that independence is what the review is for. What comes after that first review costs more than it needs to, and one case isn't covered at all (owner, 2026-12-15).

- **A revision after the user's feedback isn't covered.** The user reads a proposal, asks for changes, and the agent delivers it again. The skill doesn't say whether that gets reviewed. An agent might send every small edit through a full review, or skip a substantial rework because the user has already seen it. flo's own workflow makes revisions common, since a proposal and design doc are updated together as a change is refined.
- **Each re-review round starts over.** After the author fixes what the reviewer found, a fresh reviewer gets the same material and the earlier findings, and reads the whole project again just to check a few fixes. FLO-2 chose this without weighing the alternative. A round's job is to verify the reviewer's own findings and look at what changed. The reviewer from the round before already has the project read, and it has no stake in the author's fixes.
- **Briefing can mean retyping.** The skill says to give the reviewer the issue, design and specs "themselves, not your summary of them". An agent can take that as pasting whole documents into the reviewer's prompt, which makes the author pay to write out what the reviewer could open itself.

## What Changes

- **A revision is a delivery, reviewed only on what changed.** When the agent delivers reworked work after the user's feedback, it gets a review of what changed since the last review. The user's feedback and the parts the user approved go to the reviewer as settled. A revision needs review only if it could change what the work says or does, not only how it's put. This test replaces "more than wording" for re-review rounds too, since in a design a reworded sentence can change what it commits to.
- **The rounds of one delivery continue the same reviewer.** When the author's fixes call for another round, the reviewer from the round before carries on, given what changed and the findings the author declined, each with how it's shown to be wrong. It verifies each finding and reviews what changed. If the assistant can't continue a subagent, a fresh reviewer gets the same material, the earlier findings and the same account of what changed and what was declined. Every new delivery, a revision included, still starts a fresh reviewer, so a reviewer never judges a new stage after already accepting the earlier ones. Rounds stop when nothing new turns up, or after three, as now.
- **The reviewer is pointed to the documents, not handed copies.** The author tells the reviewer where the request, issue, design and specs are kept, and pastes in only what exists nowhere the reviewer can read, such as the user's request in the conversation. They still go in their original form, never summarized, and the author's reasoning still stays out.

The skill keeps its shape and its short prose, names no assistant's tools, and stays agnostic about workflow. Continuing a reviewer is described in general terms, since each assistant has its own way of doing it, if any.

Bump `flo-ai` to `0.3.1`. This is a patch: it fills a gap and tightens the cost of existing behavior, without adding a new kind of review.

## Capabilities

### Modified Capabilities

- `flo-review`: the re-review requirement drops its fresh reviewer per round in favor of continuing the round's reviewer where the assistant allows, sends declined findings back with their showing, and decides on another round by whether a change could alter what the work says or does. The briefing requirement says to point the reviewer to documents rather than paste them. A new requirement covers revisions delivered after the user's feedback. The rest stays as it is.

## Impact

`skills/flo-review/SKILL.md` and `openspec/specs/flo-review/spec.md` change, and `package.json`'s version goes to `0.3.1`. The README's one-line description of `flo-review` still holds. `bin/flo.js` and `flo init` don't change. The record's `vision.md` description of `flo-review` gets a line on revisions once the change lands. flo's own repo still doesn't use `flo-review`, and adopting it remains a separate decision.
