# Design

## Context

`flo-review` (`0.2.1`) runs once an implementation is finished. A fresh subagent on a frontier-class model reviews the work against what it was meant to do, without seeing the implementer's reasoning. The implementer applies what holds up, fixes are re-reviewed until nothing new turns up (three rounds at most), and the work is handed off the way the project hands off work. See proposal.md for why a change's design should get the same treatment.

A change's design here is whatever says what the change is for and how it will be built: a proposal, a design doc, specs, tasks, or whatever else a project uses. flo doesn't promote a workflow (`edda/vision.md`), and projects keep designs in many forms: a folder of documents per change, an issue, a pull request description, a single doc, or only the conversation. The skill can't assume any of them, and it names no product or format. Its text is short prose rather than lists.

## Goals / Non-Goals

**Goals:**
- Before a change's design reaches the user, have it reviewed for whether the problem is framed right, whether the approach is the best one, and whether the rest of the design follows from it.
- Hold implementations to the same bar on approach.
- Keep one short skill that works in any project, however it designs changes.

**Non-Goals:**
- Reviewing an agent's working plan for how it will tackle a task. That isn't a design, and the owner doesn't want it reviewed (2026-12-06). The skill doesn't say so, since the owner found that too specific.
- Reviewing anything that isn't part of a change, such as a roadmap or the project's standing specs.
- Writing or restructuring the design for the user. The reviewer reports and the author applies, as with code.
- Adopting `flo-review` in flo's own repo, which is still a separate decision.

## Decisions

**One trigger: an agent handing over finished work** (owner, 2026-12-06, in PR review). flo's workflow is agent-led, so `flo-review` runs whenever an agent is about to hand the user something finished. Above all, that means a change's design or its implementation, but it covers anything else the user will rely on. Earlier drafts named two moments, and the owner reframed them as this single one. Starting a fresh reviewer, briefing it, applying findings, re-reviewing and handing off are the same for any work. Only what the reviewer judges, and how it shows a finding, differ between a design and code, and that's one paragraph each. *Alternative:* a separate skill for reviewing designs. Rejected, because it would repeat most of `flo-review`'s text, and the two copies would drift apart.

**"Design", not "plan" or "planning"** (owner, 2026-12-06, in PR review). Designs and implementations are what the owner wants reviewed. "Plan" suggested an agent's working plan for a problem, the least important kind of work and not one worth a review. The skill says "design" for the whole of what a change is for and how it will be built, and "design doc" when it means the document. *Alternative:* "change intent". Rejected, because it's less familiar and doesn't cover the approach.

**A design handed over in parts is reviewed part by part.** If a project approves a design in stages, as flo approves the proposal before the design doc, each stage is reviewed before it's handed over. Earlier approved stages go to the reviewer as settled context. The reviewer raises a conflict with them as a question and doesn't reopen them. Before implementation starts, any part of the design that hasn't been reviewed yet is reviewed, such as specs and tasks that never go to the user on their own. If a project hands over its design whole, all of this comes down to one review of the whole design, before implementation. *Alternative:* review the whole design at once, before implementation, in every project. That was the owner's first leaning. Rejected (owner, 2026-12-04), because in a project that approves in stages, the user would approve the earlier stages unreviewed. The earliest stage, the framing, is where a mistake costs the most, and by implementation time a finding against it could only be a question about something already approved. Most of the whole-design view that a single review would give is kept, because each review checks the new stage against the settled ones. *Alternative:* review the whole design at every stage. Rejected, because it reopens what the user already settled and repeats work.

**The user can have their own work reviewed** (owner, 2026-12-06, in PR review). When the user asks for a review of a design or other work, their own included, the agent runs the same review. For the user's own work, the agent checks each finding and brings the user the ones that hold up, but changes the work only if the user asks. The user wrote it, so changing it unasked would take a decision away from them.

**The agent gathers the design and asks when it's short.** Usually the agent wrote the design and knows where it lives. It gathers three things in the form they were written. First, what the change is for: the user's request, and the issue if there is one. Second, the design to review, wherever the project keeps it, including anything that exists only in the conversation. Third, what's already settled: approved earlier stages, and the project's existing specs or decisions the design builds on. If it can't find what the change is for, or the design points to parts it can't find, it tells the user what it found and asks whether that's everything before starting the reviewer. If no one can answer, it reviews what it has and says so in the handoff. *Alternative:* list where to look. Rejected, because any list names particular workflows and goes stale.

**What the reviewer judges in a design.** It reads the parts of the project the design touches, so it judges the design against the project as it is and not as the design describes it. Three questions, in order of weight. Is this the right problem, understood correctly? Is the approach the best solution: the most elegant, simple and robust of the realistic alternatives, with doing less counted as one of them? And does the rest of the design (specs, tasks, whatever the project uses) follow from the approach, cover it, and add nothing it doesn't need?

**The implementation review gains the same question of approach.** "Does what it was meant to, and simply" becomes: does what it was meant to, in the best way, meaning the most elegant, simple and robust one. Where the approach came from an approved design, the reviewer judges how well the code carries it out, and raises doubts about the approach itself as a question.

**How a finding about a design is shown.** A design can't be run, so a finding points to the passage and to what it contradicts or leaves out: the request, the code, or another part of the design. A finding that there's a better approach must say what that approach is, and why it's better, in concrete terms. A vague "consider X" isn't a finding. The reviewer still changes nothing, and a disagreement with something the user decided is still a question. Findings about code are still reproduced, as before.

**The reviewer's model is chosen for the work, and the skill names none** (owner, 2026-12-06, in PR review). FLO-2 set the bar by naming two frontier models as examples. That bar was too high for simple work, where a fast, everyday model can review well, and named models age and may not be in the suite a project uses at all. The skill now asks for a model capable enough for the work: the more complex the work and the project, the more capable the model. A review on a model below what the work called for is reported at the top of the handoff, as before. *Alternative:* keep the named examples. Rejected for those reasons.

**Everything after the review carries over.** Whoever wrote the work checks each finding, fixes what holds up, declines only what it can show is wrong, and sends questions about the user's decisions to the user. If fixes change more than wording, they're re-reviewed, up to three rounds. A missing or weaker review is stated at the top of the handoff. The handoff follows the project's own norms for handing over work. The review appears only in the handoff and is never written into the repository.

**The skill text.** It's rewritten as prose, organized as before: get a review, apply what holds up, hand off. The step for getting a review says when to get one, then gives a short paragraph each for what the reviewer judges in a design and in an implementation. The reviewer's current bullet list becomes sentences. As with FLO-2, the wording is drafted in the PR and refined with the owner.

**Release and record.** `flo-ai` goes to `0.3.0`. `edda/vision.md`'s description of `flo-review` and the README cover designs as well as implementations. The tests in `test/init.test.js` check the skill's shape and name, so they need no change.

## Risks / Trade-offs

- [The reviewer pushes alternatives for their own sake] → A better-approach finding must say concretely what's better and why. Anything that would replace an approach the user chose goes to the user as a question.
- [A review at each stage of a design adds time and tokens] → Each review covers only the new stage, with earlier stages treated as settled.
- [Without a named bar, an agent picks too weak a reviewer for complex work] → The skill ties the choice to the work's complexity, and a reviewer below what the work called for is stated at the top of the handoff.
- [Asking whether the design is complete interrupts the user] → The agent asks only when it can't find what the change is for, or the design points to parts it can't find.
- [An agent treats its working plan as a design and reviews it] → The skill defines a design as what a change is for and how it will be built, which a working plan isn't. The skill doesn't add an explicit exclusion, which the owner found too specific.
- [One description for every kind of finished work triggers less reliably] → It names designs and implementations outright. If it misfires in use, splitting the skill is a contained follow-up.

## Migration Plan

None. Rerunning `flo init` replaces the installed skill with the new one. `0.3.0` releases through the existing workflow when the PR merges.
