# Tasks

## 1. Fix

- [ ] 1.1 In `scripts/release.js`, read `npm view`'s answer as an object or a one-element array, require a `versions` list and a string `dist-tags.latest`, and fail with npm's output otherwise, including on invalid JSON
- [ ] 1.2 In `test/release.test.js`, let the fake registry answer in npm 11's or npm 12's shape, using the exact text each printed for `flo-ai`. Run the tests that depend on the answer under both, and add tests for each answer the script refuses. Verify `npm test` passes, and that the npm 12 tests fail without the fix

## Workflow follow-up

- Once the owner approves the PR, archive the change (`openspec archive flo-6-fix-the-release-check-for-npm-12`), commit and push, then squash-merge on the owner's word. No version bump, so nothing is published: the release run on `main` should say 0.3.0 is already on npm, and pass.
