# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: The skill runs when an implementation is finished`
- TO: `### Requirement: The skill runs whenever an agent hands over finished work`

- FROM: `### Requirement: The implementer applies what holds up`
- TO: `### Requirement: The author applies what holds up`

- FROM: `### Requirement: A fresh subagent on a frontier-class model reviews the work`
- TO: `### Requirement: A fresh subagent on a model suited to the work reviews it`

## MODIFIED Requirements

### Requirement: The skill runs whenever an agent hands over finished work

flo SHALL ship a skill named `flo-review` as a `SKILL.md` with `name` and `description` frontmatter. Its description SHALL say to use it whenever an agent is about to hand the user something finished, such as a plan, a design or an implementation, before implementing a plan that hasn't all been reviewed, and when the user asks for a review of a plan or other work. The skill SHALL say that flo manages it and that `flo init` replaces local edits.

#### Scenario: A plan is ready for the user

- **GIVEN** a project where `flo-review` is installed
- **WHEN** an agent has written a plan for a change and is about to hand it to the user
- **THEN** the skill's description matches that moment, and it runs before the plan is handed over

#### Scenario: An agent finishes implementing

- **GIVEN** a project where `flo-review` is installed
- **WHEN** an agent finishes implementing something the user asked for
- **THEN** the skill's description matches that moment, and it runs before the agent hands the work over

#### Scenario: The user asks for a review

- **GIVEN** a project where `flo-review` is installed
- **WHEN** the user asks the agent to review a plan they wrote
- **THEN** the skill's description matches that request, and the agent runs the review on that plan

#### Scenario: Marked as managed by flo

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it says flo manages the file and that `flo init` overwrites changes to it

### Requirement: A fresh subagent on a model suited to the work reviews it

The skill SHALL have the agent start a review subagent with a fresh context, on a model capable enough for the work: the more complex the work and the project, the more capable the model. The skill SHALL NOT name particular models. The reviewer's model MAY be the agent's own.

#### Scenario: Reviewer meets the bar

- **WHEN** the agent starts the review
- **THEN** the reviewer runs in a new context, on a model the agent judges capable enough for the work and the project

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

### Requirement: A missing review is reported

If the agent can't start a reviewer capable enough for the work, it SHALL NOT skip the review silently. The handoff SHALL open by saying the review didn't run, or that it ran on a less capable model than the work called for, and which one.

#### Scenario: No subagents available

- **WHEN** the coding assistant can't start a subagent
- **THEN** the handoff's first line says the work wasn't reviewed

#### Scenario: Only a weaker model available

- **WHEN** the review runs on a model less capable than the work called for
- **THEN** the handoff opens by saying so and naming that model

### Requirement: The reviewer sees the goal and the work, not the reasoning

The reviewer SHALL be given what the work was meant to do as written: the user's request, and any issue, spec or design, not a summary. For an implementation, it SHALL also get where the changes are and how the project checks its work. For a plan, it SHALL also get the plan and what's already settled. It SHALL NOT be given anyone's case for why the work is right.

#### Scenario: Briefing the reviewer

- **WHEN** the implementer briefs the reviewer
- **THEN** the reviewer gets the request and any issue, design and specs as they are written, the location of the changes and the project's checks, and no argument for the implementation

#### Scenario: Briefing the reviewer on a plan

- **WHEN** the agent briefs the reviewer on a plan
- **THEN** the reviewer gets the request and any issue as written, the plan, and what the user already approved, with no argument for the plan beyond what the plan itself says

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

The agent that wrote the work under review, whether a plan or an implementation, SHALL check each finding and fix the ones that hold up. It MAY decline a finding only when it can show the finding is wrong, and SHALL mention it briefly in the handoff. A finding that would change something the user decided SHALL go to the user as a question, unapplied.

#### Scenario: A valid finding

- **WHEN** a finding holds up
- **THEN** the author fixes it, in the code or in the plan

#### Scenario: A wrong finding

- **WHEN** the author can show a finding is wrong
- **THEN** it leaves it unfixed, and the handoff mentions it in a few words

#### Scenario: A finding against the user's decision

- **WHEN** a finding would change something the user decided, such as an approach the user already approved
- **THEN** the author doesn't apply it, and the handoff asks the user

## ADDED Requirements

### Requirement: The user's own work is reviewed on request

When the user asks for a review of a plan or other work, including work they wrote, the agent SHALL run the same review on it. For the user's own work, the agent SHALL check each finding and bring the user the ones that hold up, and SHALL NOT change the work unless the user asks it to.

#### Scenario: The user's own plan

- **GIVEN** a plan the user wrote
- **WHEN** the user asks the agent to review it
- **THEN** a fresh reviewer reviews it, and the agent brings the user the findings that hold up without editing the plan

#### Scenario: The user asks for fixes too

- **GIVEN** the user asked the agent to review their plan and fix what's found
- **WHEN** findings hold up
- **THEN** the agent applies them, as it would to its own work

### Requirement: A finding about a plan or an approach is concrete

In a plan, a finding SHALL point to the passage and to what it contradicts or leaves out: the request, the code, or another part of the plan. A finding, in a plan or in code, that a better approach exists SHALL say what that approach is and, in concrete terms, why it's better.

#### Scenario: A finding about a plan

- **WHEN** the reviewer reports a finding in a plan
- **THEN** the report quotes or points to the passage and names what it contradicts or leaves out

#### Scenario: A better approach

- **WHEN** the reviewer believes a better approach exists
- **THEN** the finding describes that approach and why it's better concretely, and a bare suggestion to consider something else isn't reported

### Requirement: The skill depends on no single workflow

The skill SHALL work however a project plans and tracks its work. It SHALL NOT name a planning tool, product or document format, and it SHALL find a plan wherever the project keeps it, including a plan that exists only in the conversation.

#### Scenario: A plan kept in an issue

- **GIVEN** a project whose plan for a change is written in its issue tracker and a pull request description
- **WHEN** the skill reviews that plan
- **THEN** it gathers the plan from those places, and no step assumes a particular folder or format

#### Scenario: Reading the skill

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it names no planning or tracking product

### Requirement: A plan is reviewed as each part is handed over, and before implementation

When a plan is handed to the user in parts, each part SHALL be reviewed as it's handed over, with what the user already approved given to the reviewer as settled. Before implementing a plan, the agent SHALL make sure all of it has been reviewed, including parts never handed over on their own. The reviewer SHALL NOT reopen settled parts, and SHALL raise a conflict with them as a question.

#### Scenario: A plan handed over in stages

- **GIVEN** a project where the user approves a proposal before a design is written
- **WHEN** the agent hands the proposal to the user, and later the design
- **THEN** each is reviewed before it's handed over, and the design's reviewer gets the approved proposal as settled

#### Scenario: A plan handed over whole

- **GIVEN** a project where the whole plan goes to the user at once
- **WHEN** the agent is about to hand it over
- **THEN** the whole plan is reviewed once

#### Scenario: Parts never handed over on their own

- **GIVEN** specs and tasks written after the last approval, with no approval of their own
- **WHEN** implementation is about to start
- **THEN** they are reviewed first

#### Scenario: A conflict with settled parts

- **WHEN** the reviewer finds that the new part conflicts with parts the user already approved
- **THEN** it reports the conflict as a question, and doesn't propose changing what was approved

### Requirement: The agent gathers the plan and asks when it falls short

Before starting a plan review, the agent SHALL gather what the work is for in its original words, the plan, and what's already settled. If it can't find what the work is for, or the plan refers to parts it can't find, it SHALL tell the user what it found and ask whether that's everything before starting the reviewer. If no one can answer, it SHALL review what it has and say so in the handoff.

#### Scenario: Everything is found

- **WHEN** the agent finds the request, the plan and what's settled
- **THEN** it starts the reviewer without asking the user

#### Scenario: The plan refers to a missing part

- **GIVEN** a design that refers to requirements the agent can't find
- **WHEN** the agent gathers the plan
- **THEN** it tells the user what it found and asks whether that's everything, before the review starts

#### Scenario: No one can answer

- **GIVEN** the agent is running without a user to ask
- **WHEN** what it gathered falls short
- **THEN** it reviews what it has, and the handoff says what was missing

### Requirement: The reviewer judges a plan's framing, approach and consistency

In a plan, the reviewer SHALL read the parts of the project the plan touches and judge, in order of weight: whether the plan addresses the right problem and understands it correctly; whether its approach is the best solution, meaning the most elegant, simple and robust of the realistic alternatives, with doing less counted as one; and whether the rest of the plan follows from the approach, covers it, and adds nothing it doesn't need.

#### Scenario: The problem is misframed

- **GIVEN** a plan whose stated problem differs from what the user's request asks for
- **WHEN** the reviewer reviews it
- **THEN** it reports the mismatch, pointing to the request and the passage

#### Scenario: A plan that misdescribes the code

- **GIVEN** a plan that relies on the code behaving in a way it doesn't
- **WHEN** the reviewer reads the code the plan touches
- **THEN** it reports the passage and what the code actually does

#### Scenario: A workable but weaker approach

- **GIVEN** a plan whose approach would work, but a simpler one would solve the same problem as well
- **WHEN** the reviewer reviews it
- **THEN** it reports the simpler approach and why it's better

#### Scenario: Tasks that don't cover the design

- **GIVEN** tasks that leave out part of the design
- **WHEN** the reviewer reviews them
- **THEN** it reports the part of the design no task covers

### Requirement: The reviewer judges an implementation's approach

In an implementation, the reviewer SHALL judge whether the work does what it was meant to in the best way, meaning the most elegant, simple and robust one. It SHALL also judge whether the work holds up when things fail, breaks nothing that worked, and has tests that would fail without it. Where the approach came from a plan the user approved, the reviewer SHALL judge how well the code carries it out, and SHALL raise doubts about the approach itself as a question.

#### Scenario: A clearly better implementation

- **WHEN** the reviewer sees a simpler or more robust way to do what the code does
- **THEN** it reports that way and why it's better

#### Scenario: An approved approach

- **GIVEN** the code follows an approach the user approved in its plan
- **WHEN** the reviewer doubts the approach itself
- **THEN** it raises the doubt as a question for the user, not as a fix
