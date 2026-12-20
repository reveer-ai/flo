# flo-review Specification

## Purpose

The `flo-review` skill that flo ships: what it has an agent do before handing the user finished work, above all a change's design or its implementation, so an independent agent reviews the work before the user sees it. It also covers reviewing work the user asks to have reviewed, their own included.

## Requirements

### Requirement: The skill runs whenever an agent hands over finished work

flo SHALL ship a skill named `flo-review` as a `SKILL.md` with `name` and `description` frontmatter. Its description SHALL say to use it whenever an agent is about to hand the user something finished, above all a change's design or its implementation, before implementing a design that hasn't all been reviewed, and when the user asks for a review of a design or other work. The skill SHALL say that flo manages it and that `flo init` replaces local edits.

#### Scenario: A design is ready for the user

- **GIVEN** a project where `flo-review` is installed
- **WHEN** an agent has written a design for a change and is about to hand it to the user
- **THEN** the skill's description matches that moment, and it runs before the design is handed over

#### Scenario: An agent finishes implementing

- **GIVEN** a project where `flo-review` is installed
- **WHEN** an agent finishes implementing something the user asked for
- **THEN** the skill's description matches that moment, and it runs before the agent hands the work over

#### Scenario: The user asks for a review

- **GIVEN** a project where `flo-review` is installed
- **WHEN** the user asks the agent to review a design they wrote
- **THEN** the skill's description matches that request, and the agent runs the review on that design

#### Scenario: Marked as managed by flo

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it says flo manages the file and that `flo init` overwrites changes to it

### Requirement: The skill depends on no single coding assistant

The skill SHALL work in any coding assistant that reads skills, such as Claude Code, Codex or OpenCode. It SHALL NOT rely on one assistant's tools, commands or way of starting subagents.

#### Scenario: Read in another assistant

- **WHEN** the skill is followed in Codex or OpenCode instead of Claude Code
- **THEN** every step can be carried out there, and no step names a tool only one assistant has

### Requirement: A subagent that didn't write the work, on a model suited to it, reviews it

The skill SHALL have the agent use a review subagent that didn't write the work, with its own context, on a model capable enough for the work: the more complex the work and the project, the more capable the model. The skill SHALL NOT name particular models. The reviewer's model MAY be the agent's own.

#### Scenario: Reviewer meets the bar

- **WHEN** the agent starts the review
- **THEN** the reviewer runs in a context of its own, on a model the agent judges capable enough for the work and the project

#### Scenario: Same model as the implementer

- **GIVEN** the agent runs on a model capable enough for the work
- **WHEN** it starts a reviewer on that same model with a fresh context
- **THEN** that satisfies the skill

#### Scenario: A small change

- **GIVEN** a small change in a simple project
- **WHEN** the agent starts the reviewer on a fast, everyday model
- **THEN** that satisfies the skill

#### Scenario: No models named

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it names no particular model

### Requirement: The reviewer sees the goal and the work, not the reasoning

The reviewer SHALL be given what the work was meant to do as written: the user's request, and any issue, spec or design doc, not a summary. For an implementation, it SHALL also get where the changes are and how the project checks its work. For a design, it SHALL also get the design and what's already settled. It SHALL NOT be given anyone's case for why the work is right.

#### Scenario: Briefing the reviewer

- **WHEN** the implementer briefs the reviewer
- **THEN** the reviewer gets the request and any issue, design and specs as they are written, the location of the changes and the project's checks, and no argument for the implementation

#### Scenario: Briefing the reviewer on a design

- **WHEN** the agent briefs the reviewer on a design
- **THEN** the reviewer gets the request and any issue as written, the design, and what the user already approved, with no argument for the design beyond what the design itself says

### Requirement: The reviewer checks and reports without changing anything

The reviewer SHALL change no files, and every finding SHALL be shown, not suspected. In an implementation, it SHALL run the project's checks and reproduce each finding before reporting it, saying where it is and how to show it. The reviewer SHALL raise a disagreement with something the user decided as a question, not as a fix.

#### Scenario: A finding is reported

- **WHEN** the reviewer reports a finding in an implementation
- **THEN** the report says where it is and how to show it

#### Scenario: A suspicion can't be shown

- **WHEN** the reviewer can't reproduce or point to something it suspects
- **THEN** it leaves it out of the findings

#### Scenario: Checks the reviewer couldn't run

- **WHEN** a project check can't be run
- **THEN** the report says which check didn't run

#### Scenario: A decision the user made

- **WHEN** the reviewer disagrees with something the user decided
- **THEN** it reports it as a question for the user, not as a fix

### Requirement: The author applies what holds up

The agent that wrote the work under review, whether a design or an implementation, SHALL check each finding and fix the ones that hold up. It MAY decline a finding only when it can show the finding is wrong, and SHALL mention it briefly in the handoff. A finding that would change something the user decided SHALL go to the user as a question, unapplied.

#### Scenario: A valid finding

- **WHEN** a finding holds up
- **THEN** the author fixes it, in the code or in the design

#### Scenario: A wrong finding

- **WHEN** the author can show a finding is wrong
- **THEN** it leaves it unfixed, and the handoff mentions it in a few words

#### Scenario: A finding against the user's decision

- **WHEN** a finding would change something the user decided, such as an approach the user already approved
- **THEN** the author doesn't apply it, and the handoff asks the user

### Requirement: Fixes are re-reviewed until nothing new is found

After fixes that need review, the round's reviewer SHALL carry on: it verifies each earlier finding, then reviews what changed, without reopening what was settled. If it can't be continued, a fresh reviewer SHALL do the same, given the original material, the earlier findings and what changed. Rounds SHALL have no fixed limit, and review SHALL end when a round finds nothing new and every finding is resolved or unsettled.

#### Scenario: Fixes changed code

- **WHEN** the implementer's fixes change what the code does
- **THEN** the reviewer from the round before verifies the earlier findings and reviews the changes since

#### Scenario: The reviewer can't be continued

- **GIVEN** the coding assistant can't send a subagent another message, or the reviewer is gone
- **WHEN** fixes need another round
- **THEN** a fresh reviewer gets the original material, the earlier findings and what changed, and does the same

#### Scenario: Only wording changed

- **WHEN** the fixes change only how the work is put, not what it says or does
- **THEN** no further review round is needed

#### Scenario: Review won't settle

- **WHEN** the author and reviewer have each laid out their case on a finding and still can't agree
- **THEN** that finding isn't argued further, the handoff gives it to the user, and review of everything else goes on

#### Scenario: New findings in every round

- **GIVEN** each round finds something new, each time about a different part of the work
- **WHEN** a third round still finds something new
- **THEN** review continues, and none of those findings is reported as unsettled

### Requirement: A missing review is reported

If the agent can't start a reviewer capable enough for the work, it SHALL NOT skip the review silently. The handoff SHALL open by saying the review didn't run, or that it ran on a less capable model than the work called for, and which one.

#### Scenario: No subagents available

- **WHEN** the coding assistant can't start a subagent
- **THEN** the handoff's first line says the work wasn't reviewed

#### Scenario: Only a weaker model available

- **WHEN** the review runs on a model less capable than the work called for
- **THEN** the handoff opens by saying so and naming that model

### Requirement: The handoff follows the project's norms

If the project's instructions say how to hand off work, the agent SHALL hand off that way. If they don't, it SHALL end with a report as short as it can be that says what was done, what was and wasn't verified, and what needs the user's decision, with one line on what the review caught and anything declined.

#### Scenario: The project has handoff norms

- **GIVEN** the project's `AGENTS.md` says to end with a pull request description for review
- **WHEN** the review has settled
- **THEN** the agent hands off through the pull request description

#### Scenario: The project has none

- **GIVEN** the project's instructions and records say nothing about handing off work
- **WHEN** the review has settled
- **THEN** the agent ends with the default report

### Requirement: The review stays out of the repository

The review's findings and their resolutions SHALL appear in the handoff only. The skill SHALL NOT have them written into the project's files.

#### Scenario: After the review

- **WHEN** the handoff is done
- **THEN** no file in the project holds the review

### Requirement: A design is what a change is for and how it will be built

The skill SHALL treat as a design whatever says what a change is for and how it will be built, in whatever form and however many parts the project keeps it. It SHALL NOT list particular kinds of planning document.

#### Scenario: Specs and tasks are part of the design

- **GIVEN** a change with an approved proposal, and specs and tasks written since
- **WHEN** the agent decides what to review before implementing
- **THEN** it treats the specs and tasks as part of the change's design

### Requirement: The user's own work is reviewed on request

When the user asks for a review of a design or other work, including work they wrote, the agent SHALL run the same review on it. For the user's own work, the agent SHALL check each finding and bring the user the ones that hold up, and SHALL NOT change the work unless the user asks it to.

#### Scenario: The user's own design

- **GIVEN** a design the user wrote
- **WHEN** the user asks the agent to review it
- **THEN** a fresh reviewer reviews it, and the agent brings the user the findings that hold up without editing the design

#### Scenario: The user asks for fixes too

- **GIVEN** the user asked the agent to review their design and fix what's found
- **WHEN** findings hold up
- **THEN** the agent applies them, as it would to its own work

### Requirement: A finding about a design or an approach is concrete

In a design, a finding SHALL point to the passage and to what it contradicts or leaves out: the request, the code, or another part of the design. A finding, in a design or in code, that a better approach exists SHALL say what that approach is and, in concrete terms, why it's better.

#### Scenario: A finding about a design

- **WHEN** the reviewer reports a finding in a design
- **THEN** the report quotes or points to the passage and names what it contradicts or leaves out

#### Scenario: A better approach

- **WHEN** the reviewer believes a better approach exists
- **THEN** the finding describes that approach and why it's better concretely, and a bare suggestion to consider something else isn't reported

### Requirement: The skill depends on no single workflow

The skill SHALL work however a project plans and tracks its work. It SHALL NOT name a planning tool, product or document format, and it SHALL find a design wherever the project keeps it, including a design that exists only in the conversation.

#### Scenario: A design kept in an issue

- **GIVEN** a project whose design for a change is written in its issue tracker and a pull request description
- **WHEN** the skill reviews that design
- **THEN** it gathers the design from those places, and no step assumes a particular folder or format

#### Scenario: Reading the skill

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it names no planning or tracking product

### Requirement: A design is reviewed as each part is handed over, and before implementation

When a design is handed to the user in parts, each part SHALL be reviewed as it's handed over, with what the user already approved given to the reviewer as settled. Before implementing a design, the agent SHALL make sure all of it has been reviewed, including parts never handed over on their own. The reviewer SHALL NOT review settled parts again, and SHALL raise as a question a conflict with them, or a settled decision it can show is wrong.

#### Scenario: A design handed over in stages

- **GIVEN** a project where the user approves a proposal before a design doc is written
- **WHEN** the agent hands the proposal to the user, and later the design doc
- **THEN** each is reviewed before it's handed over, and the design doc's reviewer gets the approved proposal as settled

#### Scenario: A design handed over whole

- **GIVEN** a project where the whole design goes to the user at once
- **WHEN** the agent is about to hand it over
- **THEN** the whole design is reviewed once

#### Scenario: Parts never handed over on their own

- **GIVEN** specs and tasks written after the last approval, with no approval of their own
- **WHEN** implementation is about to start
- **THEN** they are reviewed first

#### Scenario: A conflict with settled parts

- **WHEN** the reviewer finds that the new part conflicts with parts the user already approved
- **THEN** it reports the conflict as a question, and doesn't propose changing what was approved

### Requirement: The agent gathers the design and asks when it falls short

Before starting a design review, the agent SHALL gather what the work is for in its original words, the design, and what's already settled. It SHALL also look for anything else that bears on the work and include what's relevant. If it can't find what the work is for, or the design refers to parts it can't find, it SHALL tell the user what it found and ask whether that's everything before starting the reviewer. If no one can answer, it SHALL review what it has and say so in the handoff.

#### Scenario: Everything is found

- **WHEN** the agent finds the request, the design and what's settled
- **THEN** it starts the reviewer without asking the user

#### Scenario: The design refers to a missing part

- **GIVEN** a design doc that refers to requirements the agent can't find
- **WHEN** the agent gathers the design
- **THEN** it tells the user what it found and asks whether that's everything, before the review starts

#### Scenario: No one can answer

- **GIVEN** the agent is running without a user to ask
- **WHEN** what it gathered falls short
- **THEN** it reviews what it has, and the handoff says what was missing

#### Scenario: Supporting material

- **GIVEN** a decision recorded elsewhere in the project bears on the design
- **WHEN** the agent gathers material for the reviewer
- **THEN** it points the reviewer to that decision too

### Requirement: The reviewer judges a design's framing, approach and consistency

In a design, the reviewer SHALL judge whether the design addresses the right problem and understands it correctly; whether its approach is the best solution, meaning one that builds on how the project works, or changes it for the better, and is the most elegant, simple and robust of the realistic alternatives, doing less included; and whether the rest of the design follows from the approach, covers it, and adds nothing it doesn't need. How it goes about this SHALL be its own call.

#### Scenario: The problem is misframed

- **GIVEN** a design whose stated problem differs from what the user's request asks for
- **WHEN** the reviewer reviews it
- **THEN** it reports the mismatch, pointing to the request and the passage

#### Scenario: A design that misdescribes the code

- **GIVEN** a design that relies on the code behaving in a way it doesn't
- **WHEN** the reviewer reviews it
- **THEN** it reports the passage and what the code actually does

#### Scenario: A workable but weaker approach

- **GIVEN** a design whose approach would work, but a simpler one would solve the same problem as well
- **WHEN** the reviewer reviews it
- **THEN** it reports the simpler approach and why it's better

#### Scenario: Tasks that don't cover the approach

- **GIVEN** tasks that leave out part of the approach the design sets out
- **WHEN** the reviewer reviews them
- **THEN** it reports the part of the approach no task covers

#### Scenario: An approach at odds with the project

- **GIVEN** a design that does something the project already does, in a different way, for no reason the design gives
- **WHEN** the reviewer reviews it
- **THEN** it reports the mismatch, pointing to how the project already does it

### Requirement: The reviewer judges an implementation's approach

In an implementation, the reviewer SHALL judge whether the work does what it was meant to in the best way, as defined for a design. It SHALL also judge whether the work holds up when things fail, breaks nothing that worked, and has tests that would fail without it. Where the approach came from an approved design, it SHALL judge how well the code carries it out, and raise doubts about the approach as a question.

#### Scenario: A clearly better implementation

- **WHEN** the reviewer sees a simpler or more robust way to do what the code does
- **THEN** it reports that way and why it's better

#### Scenario: An approved approach

- **GIVEN** the code follows an approach the user approved in its design
- **WHEN** the reviewer doubts the approach itself
- **THEN** it raises the doubt as a question for the user, not as a fix

### Requirement: Reviewers are reused when that makes sense

The agent SHALL continue a reviewer it already has when what that reviewer knows helps, giving it only what it doesn't already have. It SHALL start a fresh reviewer when there's none, when the work is separate enough that what a reviewer knows wouldn't help, or when part of the work is better judged without it, and that part MAY go to a reviewer of its own. When a reviewer it would continue can't be reached, it SHALL start a fresh one and give it what the old one had.

#### Scenario: A revision with its reviewer at hand

- **GIVEN** the reviewer of a proposal can still be reached
- **WHEN** the agent reworks the proposal after the user's feedback
- **THEN** it continues that reviewer, giving it the feedback and what changed

#### Scenario: Unrelated work

- **WHEN** the agent delivers work unrelated to anything a reviewer has seen
- **THEN** it starts a fresh reviewer

#### Scenario: A part better judged apart

- **GIVEN** part of the work would be judged better by a reviewer that hasn't seen the rest
- **WHEN** the agent gets the review
- **THEN** that part goes to a reviewer of its own

#### Scenario: A reviewer that can't be reached

- **GIVEN** the coding assistant can't send a subagent another message, or the reviewer is gone
- **WHEN** the agent would continue it
- **THEN** it starts a fresh reviewer and gives it what the old one had

### Requirement: The user is whoever the work is handed to

Throughout the skill, the user SHALL mean whoever the agent will hand the work to, whether a person or another agent. Decisions, questions and unsettled findings the skill sends to the user SHALL go to them.

#### Scenario: Work done for another agent

- **GIVEN** an agent was given its task by another agent, and will hand the work back to it
- **WHEN** a finding is unsettled, or would change something already decided
- **THEN** it goes to the agent that gave the task

#### Scenario: Work done for a person

- **WHEN** the agent is doing work for a person
- **THEN** that person is the user, as before

### Requirement: The reviewer judges the user's decisions too

The reviewer SHALL judge the user's decisions as it judges the rest of the work. When it can show a decision is wrong, it SHALL raise that as a question for the user, never as a fix.

#### Scenario: A decision that doesn't hold up

- **GIVEN** the user decided on an approach
- **WHEN** the reviewer can show the decision doesn't hold up
- **THEN** it reports why, as a question for the user, and proposes no change to it

#### Scenario: A decision it merely doubts

- **WHEN** the reviewer doubts a decision but can't show it's wrong
- **THEN** it doesn't report it

### Requirement: Each review round covers its whole scope

Each round SHALL report every finding it can show within its scope in one report, rather than stopping at its first findings. The first review of a delivery SHALL cover the whole work. Each later round, and a revision's review, SHALL cover everything that changed since the last review.

#### Scenario: Findings early in the first review

- **GIVEN** the reviewer has found two problems early in its first review
- **WHEN** it continues
- **THEN** it reviews the rest of the work and reports every finding it can show in one report

#### Scenario: A later round

- **GIVEN** the author's fixes changed some passages in answer to findings, and others along the way
- **WHEN** the next round reviews what changed
- **THEN** it covers all of the changes, not only those made in answer to its findings

### Requirement: Only a finding the author and reviewer can't agree on is unsettled

A finding SHALL be unsettled only when the author and reviewer have each laid out their case on it and still can't agree. It SHALL NOT be argued further, and the handoff SHALL take it to the user with both cases. A finding about a different issue SHALL NOT make the review unsettled.

#### Scenario: Each side has laid out its case

- **GIVEN** the author declined a finding with a showing, and the reviewer answered that the showing doesn't hold
- **WHEN** the author still holds that the finding is wrong
- **THEN** the finding is unsettled, and the handoff takes it to the user with both cases

#### Scenario: The author accepts the reviewer's answer

- **WHEN** the reviewer answers a declined finding's showing and the author accepts the answer
- **THEN** the author fixes the finding, and it isn't unsettled

#### Scenario: A fix that hasn't worked yet

- **GIVEN** the reviewer reports that a fix doesn't resolve its finding
- **WHEN** the author agrees and fixes it again
- **THEN** the finding isn't unsettled, and the next round checks the new fix

### Requirement: The reviewer is pointed to its material, not handed copies

The author SHALL point the reviewer to where its material is kept, so the reviewer reads it there. It SHALL paste in only what the reviewer can't open, word for word, never a summary.

#### Scenario: Material the reviewer can open

- **GIVEN** the issue, design and specs are kept where the reviewer can read them
- **WHEN** the author briefs the reviewer
- **THEN** the briefing says where they are, and doesn't copy them into the reviewer's prompt

#### Scenario: Material only in the conversation

- **GIVEN** the user's request exists only in the conversation with the author
- **WHEN** the author briefs the reviewer
- **THEN** the briefing includes the request in the user's own words, not a summary of it

#### Scenario: What changed in a later round

- **GIVEN** the changes since the last review exist as a diff or files the reviewer can read
- **WHEN** the author starts the next round or a revision's review
- **THEN** it points the reviewer to them rather than copying them out

### Requirement: A change after a review is reviewed if it changes what the work says or does

A change made to work after it was reviewed, whether a fix or a revision, SHALL be reviewed if it could change what the work says or does, not only how it's put. When the author can't tell, it SHALL review.

#### Scenario: A reworded passage that commits to something else

- **GIVEN** a design whose sentence the author rewords so the design now promises less than before
- **WHEN** the author decides whether the change needs review
- **THEN** it's reviewed, because what the design says changed

#### Scenario: Fixed typos

- **WHEN** a change only fixes typos and phrasing without changing what any passage means
- **THEN** it isn't reviewed

#### Scenario: The author isn't sure

- **WHEN** the author can't tell whether a change alters what the work says or does
- **THEN** it's reviewed

### Requirement: Declined findings go back to the reviewer with their showing

In each later round, the author SHALL give the reviewer what changed, every finding it declined and how each one is shown to be wrong, and no argument for its fixes. The reviewer SHALL check each showing, and SHALL report a declined finding again only when the showing doesn't hold, saying why.

#### Scenario: A showing that holds

- **GIVEN** the author declined a finding and showed the code already handles the case
- **WHEN** the next round checks the showing and it holds
- **THEN** the reviewer doesn't report the finding again

#### Scenario: A showing that doesn't hold

- **WHEN** the reviewer checks a declined finding's showing and finds it doesn't hold
- **THEN** it reports the finding again, saying why the showing fails

#### Scenario: What the author sends

- **WHEN** the author starts the next round
- **THEN** the reviewer gets what changed and the declined findings with their showing, and nothing arguing that the fixes are right

### Requirement: A revision after the user's feedback is reviewed on what changed

When the agent delivers reworked work after the user's feedback, and the change needs review, a reviewer chosen as for any review SHALL review it. It SHALL get the original material if it doesn't have it, the user's feedback in their own words and what changed since the last review. It SHALL judge the changes and how they fit the rest of the work, and SHALL NOT review unchanged parts again. What the feedback asked for SHALL count as the user's decision.

#### Scenario: The user asks for changes to a proposal

- **GIVEN** the user read a proposal and asked for changes
- **WHEN** the agent is about to deliver the reworked proposal
- **THEN** the reviewer gets the user's feedback as they gave it and what changed, and the original material if it doesn't have it, and reviews the changes

#### Scenario: A change that clashes with an unchanged part

- **WHEN** the reworked part contradicts a part of the work that didn't change
- **THEN** the reviewer reports the contradiction, pointing to both passages

#### Scenario: Unchanged parts

- **WHEN** the reviewer reviews a revision
- **THEN** it doesn't report findings about parts that didn't change, except where a change conflicts with them

#### Scenario: Disagreeing with what the user asked for

- **GIVEN** the user's feedback asked for a specific change
- **WHEN** the reviewer believes that change is wrong
- **THEN** it raises it as a question for the user, not as a fix

#### Scenario: The earlier review's findings

- **WHEN** the agent briefs a fresh reviewer of a revision
- **THEN** it doesn't give it the findings of the review before the user saw the work

#### Scenario: A revision that changes only how the work is put

- **WHEN** the user's feedback leads only to changes in phrasing that don't alter what the work says
- **THEN** the revision is delivered without a review
