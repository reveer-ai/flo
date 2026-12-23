# Design

## Context

`flo-delegate` keeps everything that changes with a model release in `references/models.md`, and keeps `SKILL.md` free of model names (FLO-11). This is the first release of new models since. The owner asked for the whole change in one pass, reviewed on the final PR (2026-12-21), so the proposal and design weren't approved separately.

## Goals / Non-Goals

**Goals:**
- The reference describes the models agents run now, with numbers generated from AA's data rather than typed.
- The skill's guidance holds for the new measurements.

**Non-Goals:**
- Widening the lineup beyond the newest of each Claude and GPT line.
- Changing the lower levels, the defaults table or the Fable rule.

## Decisions

**The 5.6 models replace the 5.5 models.** The lineup is the newest of each line (owner, 2026-12-19). The 5.5 models still run, and score higher at max on professional deliverables, but at more cost per task. *Alternative:* list both generations. Rejected: it adds ten entries to compare for a narrow case, and a project that wants a 5.5 model can say so in its instructions.

**A rule sets where Frontier starts, and it gives 56.** The owner wants Frontier to evolve as models improve, and chose the rule on 2026-12-22: the line goes in the widest gap between scores 5 to 10 points below the best, and is set again at every update. It rises as the best models do, and a small revision to a score doesn't move anything across it. For the 5.6 models it gives 56, as it does for the 5.5 lineup. The rule is stated in the spec and not in the skill's files, which show only the ranges it produces (owner, 2026-12-22). The lower boundaries stay at 30, 43 and 53, which still fall in gaps. *Alternatives:* 57.5 or 58, which separate Sonnet at xhigh (57.4) from Astra at high (57.6) by a gap a small revision could reverse, when other measures disagree about which is better; blending in a second provider, but no other general index covers every model at every effort (CursorBench does, for coding only); or levels for each kind of work, which are more accurate but duplicate the check the skill already makes on the work's own measurement.

**Effort is justified by the measurement, not assumed.** The skill said more effort makes a model more capable. For the 5.6 models that depends on the work: Opus gains 9 points on Terminal-Bench 4.1 from low to max and loses 3 on FrontierCode-AA 2.0. Cognition's own run of FrontierCode 2.0 shows the same flat line, so it isn't a quirk of AA's. So the skill states what always holds (more effort costs more), and the failure step raises effort only to one that measures clearly higher. "Clearly", because differences of a point or two are within noise. *Alternative:* say in the reference that Opus's effort isn't worth raising for coding. Rejected: the reference states evidence and leaves conclusions to the agent (owner, 2026-12-19).

**Caveats are the ones that bear on delegated work.** From two long prompting guides and a system card, the reference takes what a delegating agent would act on: Sonnet's incomplete reports and unrequested changes, Opus's over-reading and overcaution, soft limits crossed, safety fallbacks, and the AI-research skills Anthropic limited in training. API changes, data retention and results within error bars are left to the evidence file or out.

**Release `0.6.1`** (owner, 2026-12-22). This keeps an existing skill current and corrects guidance the new data contradicts, so it's a patch.

## Risks / Trade-offs

- [AA's numbers are from the first day and could be revised again] → AA already revised some once: a run on 2026-12-22 moved the 5.6 models' cost per task by up to 4% and Elo ratings by up to 8 points, and changed no level. Cognition's independent run agrees on the effort curve. `extract.py` regenerates everything if AA revises.
- [Fallback was on in AA's runs, so some answers came from older models] → That is also how agents in Claude Code meet these models. The evidence file gives the share Anthropic saw in its own run.
- [Opus at low, the cheapest Frontier choice, will be picked often for the hardest work] → That follows from the evidence. The work's own measurement, the check on the result and the failure step still apply.

## Migration Plan

Projects get it with `flo update` or `flo init` once `0.6.1` is published. Rolling back means releasing a fix.
