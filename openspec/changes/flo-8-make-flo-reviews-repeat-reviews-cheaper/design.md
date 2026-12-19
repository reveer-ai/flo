# Design

## Context

`flo-review` (`0.3.0`) runs whenever an agent is about to hand the user something finished. Step 1 starts a reviewer with a fresh context and briefs it with what the work was meant to do, given "themselves, not your summary of them". Step 2 has the author apply what holds up. Then "if your fixes changed more than wording, start a fresh reviewer with the same material and the earlier findings", for up to three rounds. Step 3 hands off. See proposal.md for where this costs more than it needs to, and for the gap around revisions.

The constraints are the ones the skill already has. It names no assistant, tool, model or workflow, it's short prose, and every step has to be possible in any coding assistant that reads skills. Some assistants can send a subagent a follow-up message and others can only start new ones.

## Goals / Non-Goals

**Goals:**
- A review never reads more of the project than its job needs, and it never loses the independence that makes it worth running.
- Every revision the user receives has been reviewed, in proportion to what changed.

**Non-Goals:**
- Changing what the reviewer judges, how a finding is shown, or how findings are applied. Only when a review runs, who runs it and what it's given change.
- Sharing one reviewer across deliveries.
- Measuring the token savings. The skill can't measure anything, and the savings follow from not reading what was already read.

## Decisions

**One test decides whether a change needs review: did it change what the work says or does?** Re-review rounds and revisions both need a line between a change worth reviewing and one that isn't. "More than wording" is too loose for a design, where a reworded sentence can change what it commits to. The skill will use a single test in both places: a change needs review if it could change what the work says or does, and not only how it's put. When the author isn't sure, it reviews. This settles the proposal's open question. *Alternative:* keep "more than wording". Rejected, because in a design, wording is the work. *Alternative:* a size threshold, such as a number of lines. Rejected, because a one-word change to a requirement can matter more than a rewritten paragraph.

**A revision is a new delivery, reviewed only on what changed** (owner, 2026-12-15). When the author delivers reworked work after the user's feedback, and the change passes that test, a fresh reviewer reviews it. The reviewer gets the work's original material as in step 1, plus the user's feedback in their own words and what changed since the last review. It judges the changes, and how they fit with the rest of the work. It doesn't reopen the parts that didn't change, since they've already been reviewed, and it doesn't reopen what the user approved. Where the user's feedback asked for something specific, that's the user's decision. If the reviewer disagrees with it, it raises a question rather than proposing a fix, as with any other decision the user made. The earlier review's findings don't go to the new reviewer, because they were settled before the user saw the work. Applying findings, rounds and handoff then work as for any delivery. *Alternative:* continue the reviewer from the delivery being revised. Rejected (owner, 2026-12-15). That reviewer already accepted the version the user pushed back on, and it may not exist anymore, since revisions often come in a later session. *Alternative:* a full review of the whole work again. Rejected, because it repeats reading and judging that already happened.

**The rounds of one delivery continue the same reviewer.** After the author applies findings and the changes pass the test, the author sends the round's reviewer three things: what changed, which findings it declined, and how each declined one is shown to be wrong. The reviewer verifies each finding against the work, reviews what changed, and reports anything new. It reports under the same rules as before, with every finding shown and not suspected. If the assistant can't continue a subagent, or the reviewer can't be reached, a fresh reviewer gets the step 1 material, the earlier findings and the same three things. The three-round cap counts rounds either way. *Alternative:* a fresh reviewer every round, as now. Rejected, because it re-reads the whole project to verify a handful of findings, and a fresh reviewer has no advantage in checking findings it didn't make. *Alternative:* the author verifies its own fixes. Rejected, because the fixes are new work that nobody independent has seen.

**Declined findings go back to the reviewer with their showing.** Today the skill says nothing about declined findings in a later round, so a fresh reviewer would re-report them and use up a round. A decline is allowed only when the author can show the finding is wrong, so the showing is something the reviewer can check, not a case for the work. It isn't the author's reasoning, which still stays out. *Alternative:* leave declined findings out. Rejected, because the reviewer then either repeats them or can't tell whether they were fixed.

**The reviewer is pointed to documents, not handed copies.** The briefing names where the request, issue, design, specs and changes are kept, and the reviewer reads them itself. The author pastes only what the reviewer can't open, such as the user's request in this conversation, or feedback the user gave in chat. Pasted material is still the original words, never a summary. Revisions and rounds follow the same rule, so "what changed" is given as a pointer, such as a diff or the files, wherever one exists. *Alternative:* paste everything, so the reviewer sees exactly what the author meant it to see. Rejected, because the reviewer reads the files anyway when it reads the project, and pasting makes the author pay to write out what's already there.

**The skill text.** The changes stay inside the existing three steps. In step 1, the briefing paragraph gains "point, don't paste", and a short paragraph covers revisions. Step 2's re-review paragraph is rewritten around continuing the reviewer, with the fresh reviewer as the fallback, and around declined findings and the single test. The frontmatter description doesn't change, since a revision is already "finished work" about to be handed over. As in FLO-2 and FLO-4, the wording is drafted in the PR and refined with the owner.

**Release and record.** `flo-ai` goes to `0.3.1`. Once the change lands, the description of `flo-review` in the record's `vision.md` gets a line on revisions and continued rounds. The README doesn't change. `test/init.test.js` checks only the skill's name and shape, so the tests need no change.

## Risks / Trade-offs

- [A continued reviewer anchors on its own findings and waves fixes through, or insists on them] → It verifies each finding against the work, under the same rule that every finding is shown. A decline comes with a showing it has to answer. The three-round cap still hands an unsettled disagreement to the user.
- [The author's message to a continued reviewer slides into arguing for its fixes] → The skill limits it to what changed and the showing for each decline, and repeats that the author's reasoning stays out.
- [Reviewing a revision only on what changed misses a problem in how the change interacts with unchanged parts] → The reviewer judges how the changes fit with the rest of the work, and it reads whatever unchanged parts it needs to.
- [An author calls a substantive change wording-only to skip a review] → The test asks whether the change could alter what the work says or does, and when unsure, the author reviews.
- [Pointing to documents fails when the reviewer can't read where they're kept, such as a tracker it has no access to] → The author pastes whatever the reviewer can't open, so "point, don't paste" never leaves the reviewer without the material.

## Migration Plan

None. Rerunning `flo init` replaces the installed skill. `0.3.1` releases through the existing workflow when the PR merges.
