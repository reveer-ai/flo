# Tasks

## 1. The skill

- [x] 1.1 Rewrite `skills/flo-review/SKILL.md` as short prose that follows the design. The description names both moments. The step for getting a review covers when planning is reviewed, what to gather and when to ask the user, what to brief the reviewer with, and what the reviewer judges in a plan and in an implementation. Applying findings and handing off name the author instead of the implementer. Verify against each requirement and scenario in the delta spec, and check that the text names no planning or tracking product
- [ ] 1.2 Push the draft and refine the wording with the owner in the PR until they're happy with it

## 2. Release and record

- [x] 2.1 Bump `version` to `0.3.0`. Verify `npm test` passes and `npm pack --dry-run` lists `skills/flo-review/SKILL.md`
- [x] 2.2 Update `README.md` and the description of `flo-review` in `edda/vision.md` so both cover planning as well as implementations

## Workflow follow-up

- Once the owner approves the PR, archive the change (`openspec archive flo-4-review-planning-artifacts-with-flo-review`), update the Purpose of `openspec/specs/flo-review/spec.md` to cover planning, commit and push, then squash-merge on the owner's word. The merge releases `0.3.0`.
