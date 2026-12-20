# Tasks

This change started from the draft (owner, 2026-12-19), so the skill, its reference and their tests were built before these artifacts. Their tasks are checked; what's left is the release.

## 1. The skill and its reference

- [x] 1.1 Draft `skills/flo-delegate/SKILL.md` from the design's decisions (two rules, model at an effort, sizing, choosing, review, choosing again on failure, defaults, outcomes), naming no model and linking to `references/models.md`. Verify each requirement in the `flo-delegate` spec is covered by a line of the skill
- [x] 1.2 Build `skills/flo-delegate/references/models.md`: prices, vendor positioning and caveats, the levels with what reaches each, and Artificial Analysis's measurements for every model at every effort, generated from AA's data rather than copied. Verify each number against `docs/flo-delegate/model-evidence.md` and each vendor statement against its source
- [x] 1.3 Write `docs/flo-delegate/model-evidence.md`: sources, the level boundaries and why, claims dropped, and how to regenerate the measurements, with `docs/flo-delegate/extract.py` to do it (owner, 2026-12-20). Verify the script reproduces every grid and level list in models.md, and that `npm pack --dry-run` lists neither file
- [x] 1.4 Have a fresh agent review the skill and reference against the owner's decisions, apply what holds up, and refine the wording with the owner in the PR until they approve it (2026-12-19 to 2026-12-20)

## 2. Packaging

- [x] 2.1 Add tests to `test/init.test.js` that flo ships `flo-delegate` with `references/models.md`, and that every relative link in every shipped skill resolves inside its folder. Verify `npm test` passes, and that breaking a link, or pointing one outside the skill, in a scratch copy makes it fail
- [x] 2.2 Merge `main` into the branch and verify `npm test` passes with `flo update` and the 0.5.0 release in place

## 3. Release

- [x] 3.1 Bump `version` in `package.json` to `0.6.0` and update its description, which says flo installs one skill. Verify `npm test` passes and `npm pack --dry-run` lists `skills/flo-delegate/SKILL.md` and `skills/flo-delegate/references/models.md`
- [x] 3.2 Update `README.md` so it no longer says flo ships one skill, and describes `flo-delegate` in a sentence beside `flo-review`. Verify every command it shows still runs as written from a scratch directory
- [x] 3.3 Install the packed tarball into a scratch project with `.claude/skills/`, run `npx flo init`, and verify `.agents/skills/flo-delegate/` matches the package, its link to `references/models.md` resolves, and `.claude/skills/flo-delegate` links to it
- [x] 3.4 Rewrite the PR description for review (status, what's in it, what was and wasn't verified), and verify `openspec validate flo-11-add-a-delegation-skill --strict` passes

## Workflow follow-up

- Once the owner approves the PR, archive the change (`openspec archive flo-11-add-a-delegation-skill`), commit and push, then squash-merge on the owner's word. The merge releases `0.6.0`.
- After the merge, update the record's `vision.md` to say flo ships two skills, and save it with `npx edda-ai save`.
