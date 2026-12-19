---
name: flo-delegate
description: Choose the model and reasoning effort for work you hand to another agent, such as a subagent, a new session or a scheduled run, and what to switch to when it fails. Use it whenever you are about to spawn, retry or escalate an agent, or someone asks which model to use, even if nobody mentions models or cost.
---

# Delegate

flo manages this file. `flo init` replaces it, so edits here are lost. To change how this project chooses models, or which models it uses, say so in the project's own instructions, which this skill follows.

Two rules govern every choice of model, in this order. First, the work has to come out right: never give a task to a model that can't reliably do it, because redoing a wrong result, or shipping one nobody noticed, costs far more than the difference between models. Second, among the models that will get it right, choose the one that costs least. A model that costs more for the same result is waste.

Cost means cost to a correct, finished result, not price per token. How many tokens a model spends matters as much as its price, every retry is paid for, and a wrong answer nobody catches costs most of all.

What you choose is a model at a reasoning effort. Raising effort makes a model more capable and more expensive, by amounts that differ widely between models, so one model at high effort can be cheaper or more capable than another at low, and each pairing has to be judged on its own. [models.md](models.md) measures every model at every effort: the level each one reaches, its cost per task, and how it does on different kinds of work, along with prices and vendor caveats. Judge from that evidence, not from a model's name or reputation.

Choose only from models you can actually run: those the project's instructions allow and your harness can start. If you can't tell which those are, ask the user. If someone names a model or an effort, use it, mapping everyday words to the nearest effort ("extra" is xhigh), and say so in a sentence if it looks like a poor fit. A model you can run that models.md doesn't list, older or newer, needs placing against the listed ones from whatever comparable measurements you can find; if you find none, ask, or choose a listed model you can judge.

## 1. Size the work

Ask three questions. How well-defined is it: a clear spec and an obvious approach, or does it need interpreting intent and weighing trade-offs? Would a mistake be caught: do tests, types, a build or a quick human glance exercise the result, or could a wrong diagnosis, design, review or summary pass for right? What does a mistake cost: little for exploration, more for merged code and shared decisions, most for security, money, data integrity, production and anything irreversible? Note too how long the agent must hold the work together, and what kind of work it is: changing things over many tool steps, solving a hard coding problem, writing something polished, or answering from knowledge. models.md says which measurement covers each.

Then decide the lowest level that can reliably do it:
- **Light:** well-defined, short work that is either checked or cheap if wrong.
- **Everyday:** well-defined implementation whose mistakes the checks will catch.
- **Strong:** real judgment within a bounded scope, or work whose mistakes could pass unnoticed at medium stakes.
- **Advanced:** open-ended or high-stakes judgment, long or cross-cutting work, and anything a Strong choice has already failed.
- **Frontier:** the hardest problems, the longest autonomous runs, and what Advanced has failed or can't hold together.

When torn between two levels, ask whether a mistake would be caught. If it would, take the lower one and escalate on failure; if not, take the higher one, because nobody will know to escalate.

Expect to underestimate difficulty: models routinely rate genuinely hard steps as easy. Size up when the work touches concurrency, caching, shared state, dates and time zones, money, auth, migrations, performance, intermittent failures, untested legacy code or vague requirements.

## 2. Choose the model and effort

Your candidates are the models at efforts that reach the needed level or above, among models you can run. Check them on the measurement for this kind of work, as models.md describes, and drop any that wouldn't reliably get it right. Among the rest, choose the lowest cost per task. A cheaper candidate that is likely to fail isn't cheaper: its expected cost includes the retry and the escalation.

Trying a cheap choice first and escalating on failure works only when an automated check exercises the result and the model can't change the check. Without one, choose what will get it right up front.

Name the model and the effort on every delegation. Defaults differ between models and harnesses, and in many harnesses a subagent with no model set inherits yours, which quietly runs cheap work at your price. If the harness reports the model that actually ran, check that it matches; fallbacks and safety re-routing can swap it.

When work needs reviewing, choose the reviewer at the level the work needed, from the other family when you can run one, because models of one family tend to share blind spots. Otherwise use a fresh agent at that level.

## 3. When it fails, choose again

Not every failure calls for a different model. A tool or access problem needs fixing, and a missing requirement or business decision goes to the person who owns it, since a bigger model will only guess. Choose again only when the model's reasoning fell short: the check fails twice, the agent reports it is unsure or the task is bigger than briefed, its output contradicts the code or the logs, it loops, or hidden difficulty turns up.

Never give the same model and effort a third attempt at the same failure. If the work ran out of reasoning, giving up or missing steps, a higher effort on the same model is a fair next choice. If it looks like a blind spot, confidently wrong or repeating the same mistake, switch to the other family's closest choice for this kind of work, even one a level lower, before going higher. If the work turned out harder than sized, raise the level one step, or further if hidden difficulty appeared, and choose again among the candidates. If nothing capable is left, use the strongest choice that hasn't failed, with a review from the other family if you can run one, and tell the user. Once the hard part is settled, step back down for the remaining well-defined work.

## Defaults for common work

Starting points for the level, not limits: size the actual task and move up or down.

| Work | Level | Move up when |
|---|---|---|
| Find code, files, owners and usages; summarize what's there | Light | It's about behavior or intent, not location → Strong |
| Explain how something works; investigate a question | Strong | It spans many subsystems or will drive a design decision → Advanced |
| Triage, label and dedupe bugs and tickets | Light | Severity or impact is unclear → Strong |
| Pull the failure out of CI output, logs or traces | Light | The cause isn't evident → Strong |
| Root-cause a reproducible bug | Strong | Intermittent, concurrent, performance or distributed, or a Strong choice failed → Advanced |
| Production incident | Advanced | The cause stays hidden → Frontier |
| Requirements and acceptance criteria | Strong | New product area, conflicting input, strategy → Advanced |
| Architecture, system and API design | Advanced | The design is novel and the stakes are high → Frontier |
| Plan a feature into tasks | Strong when the design is settled | Large or ambiguous → Advanced |
| Implement a well-specified change that tests cover | Everyday | Tests fail twice, or it needs judgment → Strong |
| Implement a feature or fix that needs judgment | Strong | Crosses modules; touches security, money, data integrity or concurrency; a Strong choice failed → Advanced |
| Mechanical edits a script can't do: renames, known patterns, version bumps, boilerplate | Light | Each site needs its own judgment → Strong |
| Plan a large migration or refactor | Advanced | — |
| Carry out one well-specified step of a planned migration | Everyday | The step needs judgment → Strong |
| Write tests for new behavior | Strong | Test strategy for a critical system → Advanced |
| Extend existing tests and fixtures; run builds, tests and linters | Light | — |
| Review a change | Strong | Auth, payments, migrations, concurrency, public APIs → Advanced |
| Security review | Advanced | Novel threats, or an Advanced review missed something → Frontier |
| Dependency upgrades | Light | Breaking changes need code changes → Strong |
| SQL, data analysis, metrics | Strong | — |
| UI from designs or screenshots | Everyday | Complex interaction or state → Strong |
| Developer docs and explanations | Strong | — |
| Changelogs, release notes, status reports, summaries | Light | It needs judgment, or someone will act on it without checking the source → Strong |

## Learn from outcomes

For consequential choices, add one line to your report: the work, the model and effort, why, and whether the result was accepted, reworked or escalated. Routine work needs none. A kind of work that keeps escalating needs a higher default, and one whose cheaper results keep passing review can move down. When a pattern holds across several tasks, propose a line for the project's instructions, so the next session starts from it. The project's own results outrank this skill.
