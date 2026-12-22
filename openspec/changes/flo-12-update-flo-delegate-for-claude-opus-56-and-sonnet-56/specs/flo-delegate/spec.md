# Spec Delta

## MODIFIED Requirements

### Requirement: The agent chooses a model at an effort

The skill SHALL treat a model at a reasoning effort as the thing chosen, judged from the reference's measurements for that model at that effort, not from the model's name or reputation. It SHALL say that more effort always costs more and may add no capability, depending on the model and the kind of work. The agent SHALL name both the model and the effort on every delegation, and check the model that actually ran when the harness reports it.

#### Scenario: Delegating

- **WHEN** the agent starts a subagent
- **THEN** it sets both the model and the effort, rather than leaving either to a default or to inheritance

#### Scenario: A fallback swapped the model

- **GIVEN** the harness reports that a different model ran, after a fallback or a safety re-route
- **WHEN** the agent reads the result
- **THEN** it notices the swap and judges the result knowing which model produced it

#### Scenario: More effort adds nothing

- **GIVEN** a model that measures no higher at a higher effort on this kind of work
- **WHEN** the agent chooses between the two efforts
- **THEN** it takes the cheaper one

### Requirement: The next choice depends on how it failed

After a failure, the skill SHALL have the agent raise the effort on the same model when it ran out of reasoning, to one that measures clearly higher on the kind of work, or treat the work as harder than sized when none does; switch to the other family's closest choice for the work, even a level lower, when it hit a blind spot; and raise the level when the work was harder than sized. If nothing capable is left, the agent SHALL use the strongest choice that hasn't failed and tell the user.

#### Scenario: A frontier model hits a blind spot

- **GIVEN** a model at the Frontier level confidently repeats the same mistake
- **WHEN** the agent chooses again
- **THEN** it tries the other family's closest choice for the work, even one a level lower, before a more expensive model at the same level

#### Scenario: It gave up partway

- **GIVEN** a subagent gave up or missed steps
- **WHEN** the agent chooses again
- **THEN** a higher effort on the same model is a valid next choice if it measures clearly higher on this kind of work

#### Scenario: No effort measures higher

- **GIVEN** a subagent gave up or missed steps, and its model measures no higher on this kind of work at any higher effort
- **WHEN** the agent chooses again
- **THEN** it treats the work as harder than sized and chooses another model, rather than paying for more effort

### Requirement: The reference places each model at each effort in a level

The reference SHALL define each level as a range of the composite score, list every model at an effort that reaches each level with its cost per task, cheapest first, and say how the measurement for a kind of work can move one up or down a level for that work. The Frontier level SHALL be the range the strongest current models reach: whenever the lineup or the composite score changes, its start SHALL be reconsidered, and raised as those models improve.

#### Scenario: Looking up a level

- **WHEN** the agent needs an Advanced choice
- **THEN** the reference lists every model at an effort in the Advanced range, with cost per task, cheapest first

#### Scenario: Stronger models come out

- **GIVEN** new models score well above the previous best
- **WHEN** flo updates the reference for them
- **THEN** the start of the Frontier level is reconsidered, so that models no longer near the top move down a level

## ADDED Requirements

### Requirement: The reference says how effort and safety fallbacks behave

The reference SHALL give each model's default effort, SHALL say that a higher effort doesn't always score higher and that the same effort name isn't the same amount of thinking on two models, and SHALL give the kinds of work a vendor's safeguards re-route and that they are refused where no fallback is set up.

#### Scenario: Deciding whether to raise the effort

- **WHEN** the agent considers a higher effort on a model
- **THEN** the reference tells it to compare that model's scores across efforts on the measurement for the work

#### Scenario: Work a safeguard covers

- **GIVEN** work in an area a model's safeguards cover
- **WHEN** the agent reads that model's entry
- **THEN** it learns which older model would answer, and that the work is refused if the harness has no fallback
