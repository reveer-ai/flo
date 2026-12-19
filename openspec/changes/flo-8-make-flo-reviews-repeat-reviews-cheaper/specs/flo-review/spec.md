# Spec Delta

## MODIFIED Requirements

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

### Requirement: A design is what a change is for and how it will be built

The skill SHALL treat as a design whatever says what a change is for and how it will be built, in whatever form and however many parts the project keeps it. It SHALL NOT list particular kinds of planning document.

#### Scenario: Specs and tasks are part of the design

- **GIVEN** a change with an approved proposal, and specs and tasks written since
- **WHEN** the agent decides what to review before implementing
- **THEN** it treats the specs and tasks as part of the change's design

### Requirement: The reviewer judges a design's framing, approach and consistency

In a design, the reviewer SHALL judge, in order of weight: whether the design addresses the right problem and understands it correctly; whether its approach is the best solution, meaning the most elegant, simple and robust of the realistic alternatives, with doing less counted as one; and whether the rest of the design follows from the approach, covers it, and adds nothing it doesn't need. The skill SHALL leave how the reviewer goes about it to the reviewer.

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

## ADDED Requirements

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

When the agent delivers reworked work after the user's feedback, and the change needs review, a fresh reviewer SHALL review it. It SHALL get the original material, the user's feedback in their own words and what changed since the last review. It SHALL judge the changes and how they fit the rest of the work, and SHALL NOT review unchanged parts again. What the feedback asked for SHALL count as the user's decision.

#### Scenario: The user asks for changes to a proposal

- **GIVEN** the user read a proposal and asked for changes
- **WHEN** the agent is about to deliver the reworked proposal
- **THEN** a fresh reviewer gets the original material, the user's feedback as they gave it and what changed, and reviews the changes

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

- **WHEN** the agent briefs the reviewer of a revision
- **THEN** it doesn't give it the findings of the review before the user saw the work

#### Scenario: A revision that changes only how the work is put

- **WHEN** the user's feedback leads only to changes in phrasing that don't alter what the work says
- **THEN** the revision is delivered without a review
