# flo-delegate Specification

## Purpose

The `flo-delegate` skill that flo ships, and the model reference that ships with it: how an agent chooses the model and reasoning effort for work it hands to another agent, and what to choose when that agent fails.

## Requirements

### Requirement: The skill runs whenever an agent hands work to another agent

flo SHALL ship a skill named `flo-delegate` as a `SKILL.md` with `name` and `description` frontmatter. Its description SHALL say to use it whenever an agent is about to start, retry or escalate another agent, such as a subagent, a new session or a scheduled run, or someone asks which model to use, even if nobody mentions models or cost. The skill SHALL say that flo manages it and that `flo init` replaces local edits.

#### Scenario: About to start a subagent

- **GIVEN** a project where `flo-delegate` is installed
- **WHEN** an agent is about to hand a task to a subagent
- **THEN** the skill's description matches that moment, and the agent chooses the subagent's model and effort with it

#### Scenario: The user asks which model to use

- **GIVEN** a project where `flo-delegate` is installed
- **WHEN** the user asks which model should do a piece of work
- **THEN** the skill's description matches that request

#### Scenario: Marked as managed by flo

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it says flo manages the file and that `flo init` replaces changes to it

### Requirement: The skill depends on no single coding assistant

The skill SHALL work in any coding assistant that reads skills and can start agents. It SHALL NOT rely on one assistant's tools, commands or way of starting agents or setting their model.

#### Scenario: Read in another assistant

- **WHEN** the skill is followed in Codex or OpenCode instead of Claude Code
- **THEN** every step can be carried out there, and no step names a tool only one assistant has

### Requirement: Models are named only in the shipped reference

`SKILL.md` SHALL name no model. The models it chooses among SHALL be named in `references/models.md`, which ships in the skill's folder and which `SKILL.md` links to relatively. The reference SHALL say flo manages it and updates it in releases, and SHALL give the date it was checked.

#### Scenario: The skill names no model

- **WHEN** someone reads the installed `SKILL.md`
- **THEN** it names no particular model, and links to `references/models.md`

#### Scenario: The reference is installed with the skill

- **WHEN** someone runs `flo init`
- **THEN** `.agents/skills/flo-delegate/references/models.md` exists and the link in `SKILL.md` resolves to it

### Requirement: The work comes out right first, then cheapest

The skill SHALL have the agent never give work to a model that can't reliably do it, and, among the models that will, choose the one with the lowest cost to a correct, finished result: tokens spent as well as price, retries included.

#### Scenario: A cheaper model would likely fail

- **GIVEN** two candidates, the cheaper likely to fail the task and need a retry and an escalation
- **WHEN** the agent compares them
- **THEN** it counts the retry and the escalation in the cheaper one's cost, and chooses the one that will get it right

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

### Requirement: The agent sizes work to a capability level

The skill SHALL have the agent size the work to the lowest of five levels (Light, Everyday, Strong, Advanced, Frontier) that can reliably do it, from how well-defined it is, whether a mistake would be caught, and what a mistake costs. Between two levels, it SHALL take the lower only if a mistake would be caught.

#### Scenario: A summary nobody will check

- **GIVEN** a summary someone will act on without checking the source
- **WHEN** the agent sizes it
- **THEN** it takes the higher of two candidate levels, because a mistake wouldn't be caught

#### Scenario: Risky areas

- **WHEN** the work touches concurrency, money, auth, migrations or another area the skill lists as routinely underestimated
- **THEN** the agent sizes it up

### Requirement: Tests count as catching behavior, not quality

The skill SHALL say that tests, types and builds catch wrong behavior but not code that works yet is verbose, tangled or beyond the task, which only review catches. Trying a cheaper choice first and escalating on failure SHALL be limited to work behind a check the model can't change, and to what that check covers.

#### Scenario: Code that will be kept

- **GIVEN** a change that unit tests cover, in code the project will build on
- **WHEN** the agent considers a cheaper model because the tests would catch its mistakes
- **THEN** it counts the code's quality as something the tests don't catch

### Requirement: The agent chooses the cheapest candidate that fits the work

Every model at an effort that reaches the needed level or above SHALL be a candidate. The agent SHALL check candidates on the reference's measurement for the kind of work, drop any that wouldn't reliably get it right, and choose the lowest cost per task among the rest.

#### Scenario: A higher level costs less

- **GIVEN** a model at an effort two levels above the need costs less per task than one at the needed level
- **WHEN** the agent chooses
- **THEN** the cheaper one is a candidate and wins if it fits the work

#### Scenario: The work's own measurement disagrees with the level

- **GIVEN** a candidate that reaches the level but scores far below the rest of its level on the measurement for this kind of work
- **WHEN** the agent chooses
- **THEN** it counts that candidate a level lower for this work

### Requirement: Review comes from the other family

When work needs reviewing, the skill SHALL have the agent choose a reviewer at the level the work needed, from the other model family when it can run one, and otherwise a fresh agent.

#### Scenario: Only one family runs

- **GIVEN** the agent can run models from only one family
- **WHEN** the work needs a review
- **THEN** a fresh agent at the needed level reviews it

### Requirement: The agent chooses again only when reasoning fell short

The skill SHALL have the agent choose a different model or effort only when the model's reasoning fell short, such as a check failing twice, output that contradicts the code or logs, or a loop, and not for a tool problem or a missing requirement. It SHALL never give the same model and effort a third attempt at the same failure.

#### Scenario: A missing requirement

- **GIVEN** a subagent stopped because a requirement is missing
- **WHEN** the agent decides what to do
- **THEN** it doesn't switch to a bigger model

#### Scenario: Two failures

- **GIVEN** a model at an effort has failed the same check twice
- **WHEN** the agent chooses again
- **THEN** it doesn't give that model at that effort a third attempt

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

### Requirement: Named and unlisted models

The agent SHALL choose only from models the project's instructions allow and its harness can start. A model or effort someone names SHALL be used, with everyday words mapped to the nearest effort. A runnable model the reference doesn't list SHALL be placed against the listed ones by comparable measurements.

#### Scenario: The user says "extra"

- **WHEN** the user asks for a model at "extra" effort
- **THEN** the agent runs it at xhigh

#### Scenario: A model outside the reference

- **GIVEN** the harness can run a model the reference doesn't list
- **WHEN** the agent considers it
- **THEN** it compares it with the listed models on whatever comparable measurements it finds, and without any, chooses a listed model or asks

### Requirement: The skill gives starting levels for common work

The skill SHALL give a starting level, and when to move up, for common kinds of work such as finding code, root-causing a bug, design, implementation, review, security review and summaries. These SHALL be starting points the agent adjusts to the task.

#### Scenario: A security review

- **WHEN** the agent looks up a security review
- **THEN** the starting level is Advanced

### Requirement: Outcomes feed the project's instructions

The skill SHALL have the agent note consequential choices and their outcome in its report, and propose a line for the project's instructions when a pattern holds. The project's instructions SHALL outrank the skill and its reference.

#### Scenario: Work that keeps escalating

- **GIVEN** a kind of work keeps escalating from its starting level
- **WHEN** the pattern holds across tasks
- **THEN** the agent proposes a higher default as a line for the project's instructions

### Requirement: The reference measures every model at every effort

For each model, the reference SHALL give its prices and its vendor's positioning and caveats, and for each model at each effort, independent measurements made the same way for all models: a composite capability score, cost per task, and measurements for kinds of work including agentic coding, code a maintainer would merge, professional deliverables and hallucination. It SHALL say which measurement fits which work.

#### Scenario: Comparing at the effort used

- **WHEN** the agent compares two models at medium effort
- **THEN** the reference gives both models' capability score, cost per task and measurements at medium

#### Scenario: Not measured

- **GIVEN** the source has no result for a model at an effort
- **WHEN** someone reads that cell
- **THEN** it's marked as not measured, not filled from another mode or effort

### Requirement: The reference places each model at each effort in a level

The reference SHALL define each level as a range of the composite score, list every model at an effort that reaches each level with its cost per task, cheapest first, and say how the measurement for a kind of work can move one up or down a level for that work.

#### Scenario: Looking up a level

- **WHEN** the agent needs an Advanced choice
- **THEN** the reference lists every model at an effort in the Advanced range, with cost per task, cheapest first

### Requirement: The reference states evidence, not conclusions

The reference SHALL present measurements and vendor statements accurately and SHALL NOT tell the agent which model to prefer, which model builds and which checks, or which is worth its cost. Results from long-running modes that work one problem for hours SHALL be left out of the measurements.

#### Scenario: Reading a model's entry

- **WHEN** someone reads a model's entry
- **THEN** it gives prices, positioning and caveats as the vendor states them, and no recommendation of when to choose it

#### Scenario: A persistent mode

- **GIVEN** a model has a mode that works a single problem for hours
- **WHEN** someone reads the measurements
- **THEN** none come from that mode

### Requirement: Plans come up only to keep Fable off them

Neither the skill nor the reference SHALL reason about subscription plans or billing, with one exception in the reference: the agent SHALL NOT choose Fable when the session runs on a subscription plan, and SHALL ask before choosing it if it can't tell. A user who names Fable SHALL get it.

#### Scenario: A session on a plan

- **GIVEN** the session runs on a subscription plan and the work reaches the Frontier level
- **WHEN** the agent chooses
- **THEN** it doesn't choose Fable

#### Scenario: Billed per token

- **GIVEN** every model is billed per token
- **WHEN** the agent chooses
- **THEN** Fable is a candidate like any other model, judged on its cost per task

### Requirement: The reference says how effort and safety fallbacks behave

The reference SHALL give each model's default effort, SHALL say that a higher effort doesn't always score higher and that the same effort name isn't the same amount of thinking on two models, and SHALL give the kinds of work a vendor's safeguards re-route and that they are refused where no fallback is set up.

#### Scenario: Deciding whether to raise the effort

- **WHEN** the agent considers a higher effort on a model
- **THEN** the reference tells it to compare that model's scores across efforts on the measurement for the work

#### Scenario: Work a safeguard covers

- **GIVEN** work in an area a model's safeguards cover
- **WHEN** the agent reads that model's entry
- **THEN** it learns which older model would answer, and that the work is refused if the harness has no fallback

### Requirement: The Frontier level moves with the strongest models

The Frontier level SHALL be the range the strongest current models reach. Its start SHALL be the middle, to the nearest whole number, of the widest gap between neighboring scores, counting only gaps whose middle is 5 to 10 points below the best score. It SHALL be set again whenever the lineup or the composite score changes. The skill's files SHALL show the resulting ranges without stating this rule.

#### Scenario: Stronger models come out

- **GIVEN** new models raise the best score
- **WHEN** flo updates the reference for them
- **THEN** the start of the Frontier level is set again from the new scores, and choices that fall below it move down a level

#### Scenario: Two choices score almost the same

- **GIVEN** two choices a fraction of a point apart, 5 to 10 points below the best score, and a wider gap elsewhere in that range
- **WHEN** the start of the Frontier level is set
- **THEN** it doesn't fall between them
