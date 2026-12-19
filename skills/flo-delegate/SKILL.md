---
name: flo-delegate
description: Choose the model and reasoning effort for work you hand to a subagent, and the model to escalate to when it fails, weighing what each model costs the user on their plan or per token. Use it whenever you are about to spawn, retry or escalate a subagent, even if nobody mentions models or cost.
---

# Delegate

flo manages this file. `flo init` replaces it, so edits here are lost. To change how this project chooses models, or which models it uses, say so in the project's own instructions, which this skill follows.

Two rules govern every choice of model, in this order. First, the work has to come out right: never give a task to a model that can't reliably do it, because redoing a wrong result, or shipping one nobody noticed, costs far more than the difference between models. Second, among the models that will get it right, choose the one that costs the user least. A model that costs more for the same result is waste.

Cost means cost to a correct, finished result, not price per token. How many tokens a model spends matters as much as its price, reasoning effort multiplies tokens, every retry is paid for, and a wrong answer nobody catches costs most of all. It also means what this user actually pays or gives up, which depends on how they pay.

[models.md](models.md) has the evidence: each model's capability level, prices, measured cost per task, benchmark results, strengths and weaknesses, and how the plans it knows treat each model. Judge from that evidence, not from a model's name or level alone. Choose only from models you can actually run: those the project's instructions allow and your harness can start. If you can't tell which those are, ask the user. If someone names a model for a task, use it, and say so in a sentence if it looks like a poor fit.

## Know what each model costs this user

Some sessions pay per token. Others draw on a plan's allowance, which refills on a schedule, such as every five hours and every week. A plan may include some models and bill others separately, and usage past the allowance may be billed as credits. Find out how this session pays for each model you might use: from your harness, its settings or the project's instructions. If you can't tell, ask the user once.

Never spend money the user hasn't agreed to. Before choosing a model that would be billed beyond their plan, or that would draw on paid credits, ask, and say roughly what it would cost. Their answer stands for the rest of the session.

On a plan, a model's cost is the share of the allowance it uses, and that share grows with its price and the tokens it spends, just as money does. If you can see how much allowance is left and when it resets, use it. With little left, an expensive choice can stop the user's work until the reset, so cost weighs more, and when a piece of work looks likely to run out the allowance, tell the user before starting it. With plenty left, cost weighs less, though spending allowance for nothing is still waste. If you can't see it, assume it is limited.

## The levels

models.md places each model at one of five capability levels. **Light** models do fast, well-defined work. **Everyday** models implement well-scoped changes that tests check. **Strong** models bring real judgment to bounded work. **Advanced** models handle open-ended or high-stakes judgment and long or cross-cutting work. **Frontier** models take the hardest problems and the longest autonomous runs.

A level says what a model can be trusted with, not what it costs. A model at a higher level can do the work of a lower one, so it is a candidate whenever it costs this user less to a correct result. Models at the same level differ in what they're good at and in cost, and the evidence says how.

## 1. Size the work

Ask three questions. How well-defined is it: a clear spec and an obvious approach, or does it need interpreting intent and weighing trade-offs? Would a mistake be caught: do tests, types, a build or a quick human glance exercise the result, or could a wrong diagnosis, design, review or summary pass for right? What does a mistake cost: little for exploration, more for merged code and shared decisions, most for security, money, data integrity, production and anything irreversible? Note too how long the agent must hold the work together, and what kind of work it is: changing things over many tool steps, inspecting and answering, or writing something polished.

Then decide the lowest level that can reliably do it. Light suits well-defined, short work that is either checked or cheap if wrong. Everyday suits well-defined implementation whose mistakes the checks will catch. Strong suits real judgment within a bounded scope, or silent-failure work of medium stakes. Advanced suits open-ended or high-stakes judgment, long or cross-cutting work, and anything a Strong model has already failed. Frontier suits what Advanced has failed or can't hold together. When torn between two levels, ask whether a mistake would be caught. If it would, take the lower one and escalate on failure; if not, take the higher one, because nobody will know to escalate.

Expect to underestimate difficulty: models routinely rate genuinely hard steps as easy. Size up when the work touches concurrency, caching, shared state, dates and time zones, money, auth, migrations, performance, intermittent failures, untested legacy code or vague requirements.

## 2. Choose the model

Your candidates are the models you can run at that level or above. Among them, choose the one with the lowest expected cost to a correct result for this kind of work, as the user pays for it. Weigh how well the evidence says each candidate does this kind of work, its cost per task, and the effort it would need.

Trying a cheap model first and escalating on failure works only when an automated check exercises the result and the model can't change the check. Without one, choose the model that will get it right up front.

When work needs reviewing, have a model from the other family review it, because models of one family tend to share blind spots.

## 3. Set reasoning effort

Name the model and the effort on every delegation. In many harnesses a subagent with no model set inherits yours, which quietly runs cheap work at your price. If the harness reports the model that actually ran, check that it matches; fallbacks and safety re-routing can swap it.

Effort multiplies tokens, so it multiplies cost. Use low for mechanical work, medium for most work, and high for hard debugging, design and risky reviews. Treat the levels above high as a last resort. Before pushing a model past high, compare a more capable model at medium or high: it often costs less for the same result, and the top levels can hurt, as when a model splits work it should have done itself.

## 4. When it fails, choose again

Not every failure calls for a different model. A tool or access problem needs fixing, and a missing requirement or business decision goes to the person who owns it, since a bigger model will only guess. Change models only when the model's reasoning fell short: the check fails twice, the agent reports it is unsure or the task is bigger than briefed, its output contradicts the code or the logs, it loops, or hidden difficulty turns up.

Raise the level one step, or further if the failure revealed hidden difficulty, and choose again among the candidates. Hand over what was tried, the failing evidence and the causes already ruled out, so the next model doesn't repeat the exploration. Never give the same model a third attempt at the same failure. When the failure looks like a blind spot rather than a lack of capability, a model of similar capability from the other family is a fair first move. If nothing capable enough is available, use the strongest you have at high effort with a review from the other family, and tell the user. Once the hard part is settled, step back down for the remaining well-defined work.

## Defaults for common work

Starting points for the level, not limits: size the actual task and move up or down.

| Work | Level | Move up when |
|---|---|---|
| Find code, files, owners and usages; summarize what's there | Light | It's about behavior or intent, not location → Strong |
| Explain how something works; investigate a question | Strong | It spans many subsystems or will drive a design decision → Advanced |
| Triage, label and dedupe bugs and tickets | Light | Severity or impact is unclear → Strong |
| Pull the failure out of CI output, logs or traces | Light | The cause isn't evident → Strong |
| Root-cause a reproducible bug | Strong | Intermittent, concurrent, performance or distributed, or a Strong model failed → Advanced |
| Production incident | Advanced, with Light models sifting logs and metrics | The cause stays hidden → Frontier |
| Requirements and acceptance criteria | Strong | New product area, conflicting input, strategy → Advanced |
| Architecture, system and API design | Advanced, then a Strong review | The design is novel and the stakes are high → Frontier |
| Plan a feature into tasks | Strong when the design is settled | Large or ambiguous → Advanced |
| Implement a well-specified change that tests cover | Everyday | Tests fail twice, or it needs judgment → Strong |
| Implement a feature or fix that needs judgment | Strong | Crosses modules; touches security, money, data integrity or concurrency; a Strong model failed → Advanced |
| Mechanical edits a script can't do: renames, known patterns, version bumps, boilerplate | Light | Each site needs its own judgment → Strong |
| Large migration or refactor | Advanced plans and reviews; Strong or Light models execute in chunks | — |
| Write tests for new behavior | Strong | Test strategy for a critical system → Advanced |
| Extend existing tests and fixtures; run builds, tests and linters | Light | — |
| Review a change | Strong, from the other family | Auth, payments, migrations, concurrency, public APIs → Advanced, with a Strong second reviewer |
| Security review | Strong | Design-level threats → Advanced alongside a Strong reviewer |
| Dependency upgrades | Light | Breaking changes need code changes → Strong |
| SQL, data analysis, metrics | Strong | — |
| UI from designs or screenshots | Everyday | Complex interaction or state → Strong |
| Developer docs and explanations | Strong | — |
| Changelogs, release notes, status reports, summaries | Light | Synthesis that needs judgment → Strong |

## Learn from outcomes

For consequential choices, add one line to your report: the work, the model and effort, why, and whether the result was accepted, reworked or escalated. Routine work needs none. A kind of work that keeps escalating needs a higher default, and one whose cheaper results keep passing review can move down. The project's own results outrank this skill.
