# Proposal

Implements Linear issue **FLO-8** (Make flo-review's repeat reviews cheaper).

## Why

`flo-review` runs each time an agent delivers something to the user. The first review of a delivery needs a reviewer with a fresh context that reads the project for itself: that independence is what the review is for. What comes after that first review costs more than it needs to, and one case isn't covered at all (owner, 2026-12-15).

- **A revision after the user's feedback isn't covered.** The user reads a proposal, asks for changes, and the agent delivers it again. The skill doesn't say whether that gets reviewed. An agent might send every small edit through a full review, or skip a substantial rework because the user has already seen it. flo's own workflow makes revisions common, since a proposal and design doc are updated together as a change is refined.
- **Each re-review round starts over.** After the author fixes what the reviewer found, a fresh reviewer gets the same material and the earlier findings, and reads the whole project again just to check a few fixes. FLO-2 chose this without weighing the alternative. A round's job is to verify the reviewer's own findings and look at what changed. The reviewer from the round before already has the project read, and it has no stake in the author's fixes.
- **A review can stop short of agreement.** The owner wants a review to be an exchange between agents that converges on agreement over time (2026-12-19). The three-round cap cuts that off. After three rounds, review stops even when each round is finding new things about different parts of the work, and what's left is reported as unsettled though nobody disagreed about it. Nothing asks a round to be complete either, so a reviewer could report its first few findings and stop, leaving the rest for later rounds.
- **Briefing can mean retyping.** The skill says to give the reviewer the issue, design and specs "themselves, not your summary of them". An agent can take that as pasting whole documents into the reviewer's prompt, which makes the author pay to write out what the reviewer could open itself.

## What Changes

- **A revision is a delivery, reviewed only on what changed.** When the agent delivers reworked work after the user's feedback, it gets a review of what changed since the last review. The parts the user approved go to the reviewer as settled, and what the feedback asked for counts as the user's decision. A revision needs review only if it could change what the work says or does, not only how it's put. This test replaces "more than wording" for re-review rounds too, since in a design a reworded sentence can change what it commits to.
- **The rounds of one delivery continue the same reviewer.** When the author's fixes call for another round, the reviewer from the round before carries on, given what changed and the findings the author declined, each with how it's shown to be wrong. It verifies each finding and reviews what changed. If the assistant can't continue a subagent, a fresh reviewer gets the same material, the earlier findings and the same account of what changed and what was declined. Every new delivery, a revision included, still starts a fresh reviewer, so a reviewer never judges a new stage after already accepting the earlier ones.
- **Each round is a complete review of its scope** (owner, 2026-12-19). The first review of a delivery reports everything it can show in the whole work, not just its first few findings. Each later round, and a revision's review, covers everything that changed, not a subset.
- **Review goes on until author and reviewer agree, finding by finding** (owner, 2026-12-19). The three-round cap goes. Rounds continue while they find something new, since new findings about different things mean the review is still making progress. A finding is unsettled only when the author and reviewer have each laid out their case on it and still can't agree. It isn't argued further, and the handoff takes it to the user with both cases. Review ends when a round finds nothing new and every finding is either resolved or unsettled.
- **"The user" is whoever the work is handed to** (owner, 2026-12-19). Reviews run between agents, and the agent may be working for another agent, so the one who decides and gets unsettled findings may be a more senior agent and not a person. The skill says so once, near the top.
- **The reviewer judges the user's decisions too** (owner, 2026-12-19). A decision can be wrong. When the reviewer can show one is, it raises that as a question for the user. Approved parts still aren't reviewed again in full.
- **The reviewer is pointed to the documents, not handed copies.** The author tells the reviewer where the request, issue, design and specs are kept, and pastes in only what exists nowhere the reviewer can read, such as the user's request in the conversation. They still go in their original form, never summarized, and the author's reasoning still stays out.

The owner's review of the draft (2026-12-19) splits steps 1 and 2 into sub-sections and tightens the text. It also makes three smaller changes to wording that predates this change: the definition of a design stops listing one planning tool's documents, the reviewer's model for intricate work is "more capable" and no longer "the most capable model you have", and the skill stops telling a design's reviewer what to read first.

The skill keeps its three steps and its short prose, names no assistant's tools, and stays agnostic about workflow. Continuing a reviewer is described in general terms, since each assistant has its own way of doing it, if any.

Bump `flo-ai` to `0.4.0`. This is a minor bump, because ending a review on agreement instead of a round cap changes how the skill behaves.

## Capabilities

### Modified Capabilities

- `flo-review`: the re-review requirement drops its fresh reviewer per round in favor of continuing the round's reviewer where the assistant allows, and drops the three-round cap. New requirements cover what makes a finding unsettled and sends it to the user, each round covering its whole scope, the test for whether a change gets reviewed (could it alter what the work says or does), declined findings going back to the reviewer with their showing, pointing the reviewer to its material rather than pasting it, revisions delivered after the user's feedback, who the user is, and the reviewer judging the user's decisions. The requirement on designs handed over in parts lets the reviewer question a settled decision it can show is wrong. The definition of a design lists no kinds of planning document, and the requirement on judging a design leaves how the reviewer goes about it to the reviewer. The rest stays as it is.

## Impact

`skills/flo-review/SKILL.md` and `openspec/specs/flo-review/spec.md` change, and `package.json`'s version goes to `0.4.0`. The README's one-line description of `flo-review` still holds. `bin/flo.js` and `flo init` don't change. The record's `vision.md` description of `flo-review` gets a line on revisions and on reviews running until they agree, once the change lands. flo's own repo still doesn't use `flo-review`, and adopting it remains a separate decision.
