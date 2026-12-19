# Tasks

## 1. The skill

- [ ] 1.1 Edit `skills/flo-review/SKILL.md` within its three steps, following the design. In step 1, the briefing paragraph says to point the reviewer to where material is kept and paste only what it can't open, word for word, and a short paragraph covers revisions after the user's feedback. In step 2, the re-review paragraph has the round's reviewer carry on, with a fresh reviewer as the fallback, sends declined findings back with their showing, and uses the single test of whether a change could alter what the work says or does. The frontmatter description stays as it is. Verify against each requirement and scenario in the delta spec, and check that the text names no assistant, tool, model or planning product
- [ ] 1.2 Push the draft and refine the wording with the owner in the PR until they're happy with it

## 2. Release

- [ ] 2.1 Bump `version` in `package.json` to `0.3.1`. Verify `npm test` passes and `npm pack --dry-run` lists `skills/flo-review/SKILL.md`
- [ ] 2.2 Rewrite the PR description for review (status, what's in it, what was and wasn't verified), and verify `openspec validate flo-8-make-flo-reviews-repeat-reviews-cheaper --strict` passes

## Workflow follow-up

- Once the owner approves the PR, archive the change (`openspec archive flo-8-make-flo-reviews-repeat-reviews-cheaper`), commit and push, then squash-merge on the owner's word. The merge releases `0.3.1`. The spec's Purpose still holds, so it doesn't change.
- After the merge, add a line on revisions and continued review rounds to the description of `flo-review` in the record's `vision.md`, and save it with `npx edda-ai save`.
