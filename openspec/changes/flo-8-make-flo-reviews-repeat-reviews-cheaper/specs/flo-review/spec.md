# Spec Delta

## MODIFIED Requirements

### Requirement: Fixes are re-reviewed until nothing new is found

After fixes that need review, the reviewer of the round before SHALL carry on. It SHALL verify each earlier finding and then review what changed, without reopening what was settled. If the assistant can't continue that reviewer, a fresh reviewer SHALL do the same, given the original material, the earlier findings and what changed. Review SHALL stop when a review finds nothing new, and after three rounds at most, whichever reviewer ran them.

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

- **WHEN** the third round still finds something new
- **THEN** the agent stops reviewing and the handoff lists what's still open

## ADDED Requirements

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

When the agent delivers reworked work after the user's feedback, and the change needs review, a fresh reviewer SHALL review it. It SHALL get the original material, the user's feedback in their own words and what changed since the last review. It SHALL judge the changes and how they fit the rest of the work, and SHALL NOT reopen unchanged parts or what the user approved.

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
