# Design

## Context

`flo-delegate` keeps everything that changes with a model release in `references/models.md`, and keeps `SKILL.md` free of model names (FLO-11). This is the first release of new models since. The owner asked for the whole change in one pass, reviewed on the final PR (2026-12-21), so the proposal and design weren't approved separately.

## Goals / Non-Goals

**Goals:**
- The reference describes the models agents run now, with numbers generated from AA's data rather than typed.
- The skill's guidance holds for the new measurements.

**Non-Goals:**
- Widening the lineup beyond the newest of each Claude and GPT line.
- Changing the levels, the defaults table or the Fable rule.

## Decisions

**The 5.6 models replace the 5.5 models.** The lineup is the newest of each line (owner, 2026-12-19). The 5.5 models still run, and score higher at max on professional deliverables, but at more cost per task. *Alternative:* list both generations. Rejected: it adds ten entries to compare for a narrow case, and a project that wants a 5.5 model can say so in its instructions.

**The level boundaries stay at 30, 43, 53 and 56.** Each still falls in a gap between scores. A level says how capable a model must be for a kind of work, and the work didn't change. *Alternative:* raise Frontier to 60, the next gap, since it now holds 13 of the 40 entries and spans 57 to 65. Rejected: it would demote Astra at high and xhigh and Fable at high and xhigh without their having changed, and send the hardest work to costlier choices with no evidence that it needs them. Worth revisiting if Frontier work done at the cheap end keeps failing.

**Effort is justified by the measurement, not assumed.** The skill said more effort makes a model more capable. For the 5.6 models that depends on the work: Opus gains 9 points on Terminal-Bench 4.1 from low to max and loses 3 on FrontierCode-AA 2.0. Cognition's own run of FrontierCode 2.0 shows the same flat line, so it isn't a quirk of AA's. So the skill states what always holds (more effort costs more), and the failure step raises effort only to one that measures clearly higher. "Clearly", because differences of a point or two are within noise. *Alternative:* say in the reference that Opus's effort isn't worth raising for coding. Rejected: the reference states evidence and leaves conclusions to the agent (owner, 2026-12-19).

**Caveats are the ones that bear on delegated work.** From two long prompting guides and a system card, the reference takes what a delegating agent would act on: Sonnet's incomplete reports and unrequested changes, Opus's over-reading and overcaution, soft limits crossed, safety fallbacks, and the AI-research skills Anthropic limited in training. API changes, data retention and results within error bars are left to the evidence file or out.

**No time to first token for the 5.6 models yet.** AA hasn't timed them. The reference gives the range for the other six and says so, rather than carrying the 5.5 figures over.

**Release `0.7.0`.** New data alone would be a patch. The failure step's change alters what agents do.

## Risks / Trade-offs

- [AA's numbers are from release day and could be re-run] → A live run and the saved pages agree, every unchanged model reproduced exactly, and Cognition's independent run agrees on the effort curve. `extract.py` regenerates everything if AA revises.
- [Fallback was on in AA's runs, so some answers came from older models] → That is also how agents in Claude Code meet these models. The evidence file gives the share Anthropic saw in its own run.
- [Opus at low, the cheapest Frontier choice, will be picked often for the hardest work] → That follows from the evidence. The work's own measurement, the check on the result and the failure step still apply.

## Migration Plan

Projects get it with `flo update` or `flo init` once `0.7.0` is published. Rolling back means releasing a fix.
