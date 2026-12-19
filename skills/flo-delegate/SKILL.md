---
name: flo-delegate
description: Choose the model and reasoning effort for work you hand to a subagent, and the model to escalate to when it fails. Use it whenever you are about to spawn, retry or escalate a subagent, even if nobody mentions models or cost.
---

# Delegate

flo manages this file. `flo init` replaces it, so edits here are lost. To change how this project chooses models, or which models it uses, say so in the project's own instructions, which this skill follows.

Two rules govern every choice of model, in this order. First, the work has to come out right: never give a task to a model that can't reliably do it, because redoing a wrong result, or shipping one nobody noticed, costs far more than the price gap between models. Second, among the models that will get it right, use the cheapest. A stronger model that produces the same result as a cheaper one is waste.

"Cheapest" means cheapest to a correct, finished result, not per token. How many tokens a model spends matters as much as its price, reasoning effort multiplies tokens, every retry is paid for, and a wrong answer nobody catches costs most of all.

[models.md](models.md) lists the models, their tiers and prices, and which model in a tier takes which kind of work. Choose only from models you can actually run: those the project's instructions allow and your harness can start. If you can't tell which those are, ask the user. If someone names a model for a task, use it, and say so in a sentence if it looks like a poor fit.

## The tiers

Models fall into five tiers, from cheapest to most capable. **Light** models do fast, well-defined work. **Everyday** models implement well-scoped changes that tests check. **Strong** models bring real judgment to bounded work, and are the default for engineering. **Advanced** models handle open-ended or high-stakes judgment and long or cross-cutting work. **Frontier** models take the hardest problems and the longest autonomous runs, at the highest price.

## 1. Choose the tier

Size the task with three questions. How well-defined is it: a clear spec and an obvious approach, or does it need interpreting intent and weighing trade-offs? Would a mistake be caught: do tests, types, a build or a quick human glance exercise the result, or could a wrong diagnosis, design, review or summary pass for right? What does a mistake cost: little for exploration, more for merged code and shared decisions, most for security, money, data integrity, production and anything irreversible? Note too how long the agent must hold the work together.

Then pick the tier. Light suits well-defined, short work that is either checked or cheap if wrong. Everyday suits well-defined implementation whose mistakes the checks will catch. Strong is the default for engineering: real judgment within a bounded scope, or silent-failure work of medium stakes. Advanced is for open-ended or high-stakes judgment, long or cross-cutting work, and anything a Strong model has already failed. Frontier is for what Advanced has failed or can't hold together, and for work whose difficulty and stakes justify its price. When torn between two tiers, ask whether a mistake would be caught. If it would, take the lower tier and escalate on failure; if not, take the higher one, because nobody will know to escalate.

Expect to underestimate difficulty: models routinely rate genuinely hard steps as easy. Size up when the work touches concurrency, caching, shared state, dates and time zones, money, auth, migrations, performance, intermittent failures, untested legacy code or vague requirements.

Trying a cheap model first and escalating on failure works only when an automated check exercises the result and the model can't change the check. Without one, choose the right tier up front.

## 2. Choose the model in the tier

models.md says which model in a tier takes which kind of work. Often one builds, changing things over many tool steps, and another checks, inspecting and answering. When work needs reviewing, have a model from another family review it, because models of one family tend to share blind spots; models.md says which.

## 3. Set reasoning effort

Name the model and the effort on every delegation. In many harnesses a subagent with no model set inherits yours, which quietly runs cheap work at your price. If the harness reports the model that actually ran, check that it matches; fallbacks and safety re-routing can swap it.

Tier is the main lever; effort fine-tunes it. Use low for mechanical work, medium for most work, and high for hard debugging, design and risky reviews. Treat the levels above high as a last resort. Before pushing a model past high, move up a tier at medium or high instead: it usually costs less for the same result, and the top levels can hurt, as when a model splits work it should have done itself.

## 4. When it fails, choose again

Not every failure calls for a stronger model. A tool or access problem needs fixing, and a missing requirement or business decision goes to the person who owns it, since a bigger model will only guess. Change models only when the model's reasoning fell short: the check fails twice, the agent reports it is unsure or the task is bigger than briefed, its output contradicts the code or the logs, it loops, or hidden difficulty turns up.

Escalate one tier, or further if the failure revealed hidden difficulty, to the model that does that kind of work there, and hand over what was tried, the failing evidence and the causes already ruled out, so the stronger model doesn't repeat the exploration. Never give the same model a third attempt at the same failure. Where a tier has a model from each family, one switch to the other family is a fair first move when the failure looks like a blind spot rather than a lack of capability. If a model is unavailable, use the other one in its tier, or go up, never down; if nothing above is available, use the strongest you have at high effort with a review from the other family, and tell the user. Once the hard part is settled, step back down and give the remaining well-defined work to cheaper models.

## Defaults for common work

Starting points, not limits: size the actual task and move up or down. "Builder" and "checker" mean the tier's model for that kind of work.

| Work | Default | Move up when |
|---|---|---|
| Find code, files, owners and usages; summarize what's there | Light | It's about behavior or intent, not location → Strong checker |
| Explain how something works; investigate a question | Strong checker | It spans many subsystems or will drive a design decision → Advanced |
| Triage, label and dedupe bugs and tickets | Light | Severity or impact is unclear → Strong checker |
| Pull the failure out of CI output, logs or traces | Light | The cause isn't evident → Strong checker diagnoses, Strong builder fixes |
| Root-cause a reproducible bug | Strong builder | Intermittent, concurrent, performance or distributed, or the Strong model failed → Advanced |
| Production incident | Advanced, with Light models sifting logs and metrics | Advanced can't find the cause → Frontier |
| Requirements and acceptance criteria | Strong builder | New product area, conflicting input, strategy → Advanced |
| Architecture, system and API design | Advanced, then a Strong checker review | The design is novel and the stakes are high → Frontier |
| Plan a feature into tasks | Strong builder when the design is settled | Large or ambiguous → Advanced |
| Implement a well-specified change that tests cover | Everyday | Tests fail twice, or it needs judgment → Strong builder |
| Implement a feature or fix that needs judgment | Strong builder | Crosses modules; touches security, money, data integrity or concurrency; the Strong model failed → Advanced |
| Mechanical edits a script can't do: renames, known patterns, version bumps, boilerplate | Light | Each site needs its own judgment → Strong builder |
| Large migration or refactor | Advanced plans and reviews; Strong or Light models execute in chunks | — |
| Write tests for new behavior | Strong builder | Test strategy for a critical system → Advanced |
| Extend existing tests and fixtures; run builds, tests and linters | Light | — |
| Review a change | Strong, from the other family | Auth, payments, migrations, concurrency, public APIs → Advanced, with a Strong checker as second reviewer |
| Security review | Strong checker | Design-level threats → Advanced alongside a Strong checker |
| Dependency upgrades | Light | Breaking changes need code changes → Strong builder |
| SQL, data analysis, metrics | Strong checker | — |
| UI from designs or screenshots | Everyday | Complex interaction or state → Strong builder |
| Developer docs and explanations | Strong builder | — |
| Changelogs, release notes, status reports, summaries | Light | Synthesis that needs judgment → Strong builder |

## Learn from outcomes

For consequential choices, add one line to your report: the work, the model and effort, why, and whether the result was accepted, reworked or escalated. Routine work needs none. A task type that keeps escalating needs a higher default, and one whose cheaper results keep passing review can move down. The project's own results outrank this skill.
