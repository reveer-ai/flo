# Tasks

## 1. Evidence

- [x] 1.1 Point `extract.py` at the 5.6 models and regenerate every grid and level list. Verify a live run matches the saved pages and that no other model's numbers moved
- [x] 1.2 Check the rest of the lineup, prices, effort defaults, fallbacks and Fable's plan terms against the vendors' pages
- [x] 1.3 Update `docs/flo-delegate/model-evidence.md` for the 5.6 models: boundaries, effort findings, how to read the numbers, sources

- [x] 1.4 Regenerate every measurement on 2026-12-22, now that AA has timed the 5.6 models and revised some figures. Verify every table matches the live run and that no level changed
- [x] 1.5 Set Frontier's start by the rule in the spec, and state the rule only there. Verify against the exact scores that it gives 56 for this lineup and for the 5.5 one, and that the skill's files show only the ranges
- [x] 1.6 Extend `extract.py` to read CursorBench 4.1. Verify AA's output is unchanged and the new scores match Cursor's live page
- [x] 1.7 Record how the three coding benchmarks differ, who owns Cursor, and why CursorBench's costs stay out. Verify each claim against its source
- [x] 1.8 Cut `model-evidence.md` to what supports the current reference, and `extract.py` to what the reference uses. Verify every claim in `models.md` still has a source there

## 2. The skill

- [x] 2.1 Update `references/models.md`: date, both model rows, generated tables, effort defaults, first-token range, what happens without a fallback. Verify every claim traces to the evidence file
- [x] 2.2 Update `SKILL.md` where it assumed effort buys capability. Verify it still names no model
- [x] 2.3 Add CursorBench's scores to `references/models.md`, and describe each coding benchmark by its work and grading. Verify the grid matches `extract.py`'s output

## 3. Release

- [x] 3.1 Bump `version` in `package.json` to `0.6.1`. Verify `npm test` passes, `npm pack --dry-run` lists both flo-delegate files, and `openspec validate --strict` passes
- [x] 3.2 Open the PR with a description written for review

## Workflow follow-up

- Once the owner approves the PR, archive the change, commit and push, then squash-merge on the owner's word. The merge releases `0.6.1`.
