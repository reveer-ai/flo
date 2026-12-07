# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: The skill runs when an implementation is finished`
- TO: `### Requirement: The skill runs on planning and on finished implementations`

- FROM: `### Requirement: The implementer applies what holds up`
- TO: `### Requirement: The author applies what holds up`

- FROM: `### Requirement: A fresh subagent on a frontier-class model reviews the work`
- TO: `### Requirement: A fresh subagent on a model suited to the change reviews the work`

## MODIFIED Requirements

### Requirement: The skill runs on planning and on finished implementations

flo SHALL ship a skill named `flo-review` as a `SKILL.md` with `name` and `description` frontmatter. Its description SHALL name both moments it's used: when a change's planning is about to be delivered to the user or implementation is about to start, and when an implementation is finished, before the work is handed to the user. The skill SHALL say that flo manages it and that `flo init` replaces local edits.

#### Scenario: Planning is ready for the user

- **GIVEN** a project where `flo-review` is installed
- **WHEN** an agent has written planning for a change and is about to deliver it to the user
- **THEN** the skill's description matches that moment, and it runs before the planning is handed over

#### Scenario: An agent finishes implementing

- **GIVEN** a project where `flo-review` is installed
- **WHEN** an agent finishes implementing something the user asked for
- **THEN** the skill's description matches that moment, and it runs before the agent hands the work over

#### Scenario: Marked as managed by flo

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it says flo manages the file and that `flo init` overwrites changes to it

### Requirement: A fresh subagent on a model suited to the change reviews the work

The skill SHALL have the author start a review subagent with a fresh context, on a model capable enough for the change: the more complex the change and the project, the more capable the model. The skill SHALL NOT name particular models. The reviewer's model MAY be the author's own.

#### Scenario: Reviewer meets the bar

- **WHEN** the agent starts the review
- **THEN** the reviewer runs in a new context, on a model the agent judges capable enough for the change and the project

#### Scenario: Same model as the implementer

- **GIVEN** the author runs on a model capable enough for the change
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

If the agent can't start a reviewer capable enough for the change, it SHALL NOT skip the review silently. The handoff SHALL open by saying the review didn't run, or that it ran on a less capable model than the change called for, and which one.

#### Scenario: No subagents available

- **WHEN** the coding assistant can't start a subagent
- **THEN** the handoff's first line says the work wasn't reviewed

#### Scenario: Only a weaker model available

- **WHEN** the review runs on a model less capable than the change called for
- **THEN** the handoff opens by saying so and naming that model

### Requirement: The reviewer sees the goal and the work, not the reasoning

The reviewer SHALL be given what the work was meant to do as written: the user's request, and any issue, spec or design, not a summary. For an implementation, it SHALL also get where the changes are and how the project checks its work. For planning, it SHALL also get the planning under review and the planning already settled. It SHALL NOT be given its author's case for why the work is right.

#### Scenario: Briefing the reviewer

- **WHEN** the implementer briefs the reviewer
- **THEN** the reviewer gets the request and any issue, design and specs as they are written, the location of the changes and the project's checks, and no argument for the implementation

#### Scenario: Briefing the reviewer on planning

- **WHEN** the planner briefs the reviewer
- **THEN** the reviewer gets the request and any issue as written, the planning under review, and the planning already approved, with no argument for the plan beyond what the plan itself says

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

The agent that wrote the work under review, whether planning or an implementation, SHALL check each finding and fix the ones that hold up. It MAY decline a finding only when it can show the finding is wrong, and SHALL mention it briefly in the handoff. A finding that would change something the user decided SHALL go to the user as a question, unapplied.

#### Scenario: A valid finding

- **WHEN** a finding holds up
- **THEN** the author fixes it, in the code or in the planning

#### Scenario: A wrong finding

- **WHEN** the author can show a finding is wrong
- **THEN** it leaves it unfixed, and the handoff mentions it in a few words

#### Scenario: A finding against the user's decision

- **WHEN** a finding would change something the user decided, such as an approach the user already approved
- **THEN** the author doesn't apply it, and the handoff asks the user

## ADDED Requirements

### Requirement: A finding about planning or an approach is concrete

In planning, a finding SHALL point to the passage and to what it contradicts or leaves out: the request, the code, or another part of the plan. A finding, in planning or in code, that a better approach exists SHALL say what that approach is and, in concrete terms, why it's better.

#### Scenario: A finding about a plan

- **WHEN** the reviewer reports a finding in planning
- **THEN** the report quotes or points to the passage and names what it contradicts or leaves out

#### Scenario: A better approach

- **WHEN** the reviewer believes a better approach exists
- **THEN** the finding describes that approach and why it's better concretely, and a bare suggestion to consider something else isn't reported


### Requirement: The skill depends on no single workflow

The skill SHALL work however a project plans and tracks its work. It SHALL NOT name a planning tool, product or document format, and it SHALL find the planning for a change wherever the project keeps it, including planning that exists only in the conversation.

#### Scenario: Planning kept in an issue

- **GIVEN** a project whose planning for a change is written in its issue tracker and a pull request description
- **WHEN** the skill reviews that change's planning
- **THEN** it gathers the planning from those places, and no step assumes a particular folder or format

#### Scenario: Reading the skill

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it names no planning or tracking product

### Requirement: Planning is reviewed each time it's delivered, and before implementation

The skill SHALL have planning reviewed each time it's delivered to the user, covering what's new since the last review, with planning already approved given to the reviewer as settled. Before implementation starts, any planning not yet reviewed SHALL be reviewed. The reviewer SHALL NOT reopen settled planning, and SHALL raise a conflict with it as a question.

#### Scenario: A project that approves planning in stages

- **GIVEN** a project where the user approves a proposal before a design is written
- **WHEN** the agent hands the proposal to the user, and later the design
- **THEN** each is reviewed before it's handed over, and the design's reviewer gets the approved proposal as settled

#### Scenario: A project with a single plan

- **GIVEN** a project where the whole plan goes to the user once, before implementation
- **WHEN** the agent is about to hand it over
- **THEN** the whole plan is reviewed once

#### Scenario: Planning that gets no approval of its own

- **GIVEN** specs and tasks written after the last approval, with no approval of their own
- **WHEN** implementation is about to start
- **THEN** they are reviewed first

#### Scenario: A conflict with settled planning

- **WHEN** the reviewer finds that the new planning conflicts with planning the user already approved
- **THEN** it reports the conflict as a question, and doesn't propose changing what was approved

### Requirement: The agent gathers the planning and asks when it falls short

Before starting a plan review, the agent SHALL gather what the change is for in its original words, the planning to review, and the planning already settled. If it can't find what the change is for, or the planning refers to parts it can't find, it SHALL tell the user what it found and ask whether that's everything before starting the reviewer. If no one can answer, it SHALL review what it has and say so in the handoff.

#### Scenario: Everything is found

- **WHEN** the agent finds the request, the planning and what's settled
- **THEN** it starts the reviewer without asking the user

#### Scenario: Planning refers to a missing part

- **GIVEN** a design that refers to requirements the agent can't find
- **WHEN** the agent gathers the planning
- **THEN** it tells the user what it found and asks whether that's everything, before the review starts

#### Scenario: No one can answer

- **GIVEN** the agent is running without a user to ask
- **WHEN** what it gathered falls short
- **THEN** it reviews what it has, and the handoff says what was missing

### Requirement: The reviewer judges a plan's framing, approach and consistency

In planning, the reviewer SHALL read the parts of the project the plan touches and judge, in order of weight: whether the plan addresses the right problem and understands it correctly; whether its approach is the best solution, meaning the most elegant, simple and robust of the realistic alternatives, with doing less counted as one; and whether the rest of the plan follows from the approach, covers it, and adds nothing it doesn't need.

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

In an implementation, the reviewer SHALL judge whether the work does what it was meant to in the best way, meaning the most elegant, simple and robust one. It SHALL also judge whether the work holds up when things fail, breaks nothing that worked, and has tests that would fail without it. Where the approach came from planning the user approved, the reviewer SHALL judge how well the code carries it out, and SHALL raise doubts about the approach itself as a question.

#### Scenario: A clearly better implementation

- **WHEN** the reviewer sees a simpler or more robust way to do what the code does
- **THEN** it reports that way and why it's better

#### Scenario: An approved approach

- **GIVEN** the code follows an approach the user approved in planning
- **WHEN** the reviewer doubts the approach itself
- **THEN** it raises the doubt as a question for the user, not as a fix
