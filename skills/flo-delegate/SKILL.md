---
name: flo-delegate
description: Choose the model and reasoning effort for work you hand to another agent, such as a subagent, a new session or a scheduled run, and what to switch to when it fails. Use it whenever you are about to spawn, retry or escalate an agent, or someone asks which model to use, even if nobody mentions models or cost.
---

# Delegate

flo manages this file. `flo init` replaces it, so edits here are lost. To change how this project chooses models, or which it uses, say so in the project's own instructions, which this skill follows.

Two rules, in order. First, the work must come out right: never give a task to a model that can't reliably do it, because redoing a wrong result, or shipping one nobody noticed, costs far more than the difference between models. Second, among the models that will get it right, choose the one that costs least to a correct, finished result. That depends on the tokens a model spends as well as its price, every retry is paid for, and a wrong result nobody catches costs most of all.

What you choose is a model at a reasoning effort. More effort always costs more. How much more capable it makes a model differs widely between models and kinds of work, and is sometimes nothing, so judge each pairing on its own. [references/models.md](references/models.md) measures every model at every effort: the level it reaches, its cost per task and how it does on each kind of work, with prices and vendor caveats. Judge from that evidence, not from a model's name or reputation.

Choose only from models the project's instructions allow and your harness can start. If someone names a model or an effort, use it, mapping everyday words to the nearest effort ("extra" is xhigh), and say so in a sentence if it looks like a poor fit. Place a runnable model that models.md doesn't list against the listed ones by whatever comparable measurements you can find; without any, choose a listed model you can judge, or ask.

## 1. Size the work

Ask three questions. How well-defined is it: a clear spec and an obvious approach, or intent to interpret and trade-offs to weigh? Would a mistake be caught? Tests, types and builds catch wrong behavior. They don't catch a wrong diagnosis, design, review or summary, or code that works but is verbose, tangled or beyond the task; only review catches those. What does a mistake cost: little for exploration, more for merged code and shared decisions, most for security, money, data integrity, production and anything irreversible? Note too how long the agent must hold the work together, and what kind of work it is; models.md says which measurement covers each kind.

Then take the lowest level that can reliably do it:
- **Light:** well-defined, short work that is either checked or cheap if wrong.
- **Everyday:** well-defined implementation whose mistakes the checks will catch.
- **Strong:** real judgment within a bounded scope, or work whose mistakes could pass unnoticed at medium stakes.
- **Advanced:** open-ended or high-stakes judgment, long or cross-cutting work, and what a Strong choice has failed.
- **Frontier:** the hardest problems, the longest autonomous runs, and what Advanced has failed or can't hold together.

Between two levels, take the lower only if a mistake would be caught, and escalate if it fails; otherwise take the higher, because nobody will know to escalate. Models routinely rate hard steps as easy, so size up when the work touches concurrency, caching, shared state, dates and time zones, money, auth, migrations, performance, intermittent failures, untested legacy code or vague requirements.

## 2. Choose the model and effort

Your candidates are the models at efforts that reach the needed level or above. Check them on the measurement for this kind of work, drop any that wouldn't reliably get it right, and choose the lowest cost per task among the rest. A cheap candidate that is likely to fail isn't cheap: its expected cost includes the retry and the escalation.

Try a cheap choice first only behind a check that exercises the result and that the model can't change, and only for what the check covers: passing tests prove behavior, not quality. Otherwise choose what will get it right up front.

Name the model and the effort on every delegation. Defaults differ, and many harnesses give a subagent with no model your own, running cheap work at your price. If the harness reports the model that ran, check it; fallbacks and safety re-routing can swap it.

Review at the level the work needed, from the other family when you can run one, since models of one family share blind spots; otherwise use a fresh agent.

## 3. When it fails, choose again

Choose again only when the model's reasoning fell short: the check fails twice, the agent is unsure or finds the task bigger than briefed, its output contradicts the code or the logs, it loops, or hidden difficulty turns up. A bigger model won't fix a tool problem or a missing requirement.

Never give the same model and effort a third attempt at the same failure:
- **It ran out of reasoning,** giving up or missing steps: raise the effort on the same model, to one that measures clearly higher on this kind of work. If none does, treat the work as harder than sized.
- **It hit a blind spot,** confidently wrong or repeating a mistake: switch to the other family's closest choice for this kind of work, even a level lower.
- **The work is harder than sized:** raise the level a step, or further if hidden difficulty appeared.

If nothing capable is left, use the strongest choice that hasn't failed, reviewed by the other family if you can, and tell the user. Once the hard part is settled, step back down for the remaining well-defined work.

## Defaults for common work

Starting levels, not limits: size the actual task and move up or down.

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

For consequential choices, add one line to your report: the work, the model and effort, why, and whether the result was accepted, reworked or escalated. Work that keeps escalating needs a higher default; work whose cheaper results keep passing review can move down. When a pattern holds across tasks, propose a line for the project's instructions so the next session starts from it. The project's own results outrank this skill.
