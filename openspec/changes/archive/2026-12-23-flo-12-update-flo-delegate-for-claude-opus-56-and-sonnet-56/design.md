# Design

## Context

`flo-delegate` keeps everything that changes with a model release in `references/models.md`, and keeps `SKILL.md` free of model names (FLO-11). This is the first release of new models since. The owner asked for the whole change in one pass, reviewed on the final PR (2026-12-21), so the proposal and design weren't approved separately.

## Goals / Non-Goals

**Goals:**
- The reference describes the models agents run now, with numbers generated from their sources rather than typed.
- The skill's guidance holds for the new measurements.

**Non-Goals:**
- Widening the lineup beyond the newest of each Claude and GPT line.
- Changing the lower levels, the defaults table or the Fable rule.

## Decisions

**The 5.6 models replace the 5.5 models.** The lineup is the newest of each line (owner, 2026-12-19). The 5.5 models still run, and score higher at max on professional deliverables, but at more cost per task. *Alternative:* list both generations. Rejected: it adds ten entries to compare for a narrow case, and a project that wants a 5.5 model can say so in its instructions.

**A rule sets where Frontier starts, and it gives 56.** The owner wants Frontier to evolve as models improve, and chose the rule on 2026-12-22: the line goes in the widest gap between scores 5 to 10 points below the best, and is set again at every update. It rises as the best models do, and a small revision to a score doesn't move anything across it. For the 5.6 models it gives 56, as it does for the 5.5 lineup. The rule is stated in the spec and not in the skill's files, which show only the ranges it produces (owner, 2026-12-22). The lower boundaries stay at 30, 43 and 53, which still fall in gaps. *Alternatives:* 57.5 or 58, which separate Sonnet at xhigh (57.4) from Astra at high (57.6) by a gap a small revision could reverse, when other measures disagree about which is better; blending in a second provider, but no other general index covers every model at every effort (CursorBench does, for coding only); or levels for each kind of work, which are more accurate but duplicate the check the skill already makes on the work's own measurement.

**CursorBench's scores go in, with what sets each coding benchmark apart** (owner, 2026-12-23). It measures everyday requests made to a coding agent, which neither Terminal-Bench nor FrontierCode does, and covers all 40 choices. It's a second source, and it ranks the strongest models differently from FrontierCode-AA, so a bare second table would leave the agent guessing which to follow. The descriptions settle that by the kind of work and the grading. Levels stay on AA's index alone, so one scale still places every choice. *Alternatives:* leave CursorBench in the evidence file, which hides a real disagreement from the agent; or blend the coding benchmarks into one score, which hides it too.

**CursorBench's costs stay out.** They follow AA's order closely (rank correlation 0.96) on a different scale, so a second cost table would add little and invite comparing across the two. The one consistent difference is Haiku, which costs less than half as much there. *Alternative:* show both. Rejected for the same reason.

**Effort is justified by the measurement, not assumed.** The skill said more effort makes a model more capable. For the 5.6 models that depends on the work: Opus gains 9 points on Terminal-Bench 4.1 from low to max and loses 3 on FrontierCode-AA 2.0. Cognition's own run of FrontierCode 2.0 shows the same flat line, so it isn't a quirk of AA's. So the skill states what always holds (more effort costs more), and the failure step raises effort only to one that measures clearly higher. "Clearly", because differences of a point or two are within noise. *Alternative:* say in the reference that Opus's effort isn't worth raising for coding. Rejected: the reference states evidence and leaves conclusions to the agent (owner, 2026-12-19).

**Caveats are the ones that bear on delegated work.** From two long prompting guides and a system card, the reference takes what a delegating agent would act on: Sonnet's incomplete reports and unrequested changes, Opus's over-reading and overcaution, soft limits crossed, safety fallbacks, and the AI-research skills Anthropic limited in training. API changes, data retention and results within error bars are left out.

**The evidence file holds only what supports the current reference** (owner, 2026-12-23): the reasons behind it, where each claim comes from and how to update it. Alternatives and history stay in this document and its archive, and `extract.py` prints only what the reference uses.

**Release `0.6.1`** (owner, 2026-12-22). This keeps an existing skill current and corrects guidance the new data contradicts, so it's a patch.

## Risks / Trade-offs

- [AA's numbers are from the first day and could be revised again] → AA already revised some once: a run on 2026-12-22 moved the 5.6 models' cost per task by up to 4% and Elo ratings by up to 8 points, and changed no level. Cognition's independent run agrees on the effort curve. `extract.py` regenerates everything if AA revises.
- [Cursor sells the agent CursorBench runs in, and its owner, SpaceX, makes Grok models] → Neither Claude nor GPT is its own, and the reference says who runs it. That would change if the lineup ever added Grok, and the evidence file says so.
- [Fallback was on in AA's runs, so some answers came from older models] → That is also how agents in Claude Code meet these models. The evidence file gives the share Anthropic saw in its own run.
- [Opus at low, the cheapest Frontier choice, will be picked often for the hardest work] → That follows from the evidence. The work's own measurement, the check on the result and the failure step still apply.

## Migration Plan

Projects get it with `flo update` or `flo init` once `0.6.1` is published. Rolling back means releasing a fix.
