# Tasks

## 1. The command

- [x] 1.1 Add a stand-in `npm` for tests: a script put first on `PATH` that logs its arguments, answers `view` with a chosen version (or fails on request), answers `root -g` with a temporary folder, edits `package.json` for `install` (or fails on request), and runs this checkout's `bin/flo.js init` for `exec`. Verify a test can call it and read its log
- [x] 1.2 Add `update` to `bin/flo.js` as the design describes: the check for something to update, one `npm view`, then the global command, the dependency (keeping its range's style, and leaving other specs alone) and the skills, in that order, with a line before each step, npm's output passed through, and `flo is on <version>.` at the end. Add it to the usage. Verify each scenario in `specs/update/spec.md` with a test in `test/update.test.js` against the stand-in
- [x] 1.3 Update `test/cli.test.js` for the `cli` delta: the usage lists `update`, and `update` with anything after it is an unknown argument that writes nothing. Verify `npm test` passes

## 2. Release and record

- [x] 2.1 Bump `version` to `0.4.0`, unless another change has taken it, then the next minor. Verify `npm test` passes and `npm pack --dry-run` lists what it did before
- [x] 2.2 Update `README.md`: `flo update` is how to update, with `npx flo-ai update` for when the `flo` command isn't installed (owner, PR review, 2026-12-19), `npx flo-ai@latest update` for a copy installed before `0.4.0`, npm only, and the lockfile caveat for other package managers. Verify the commands it gives match the usage
- [x] 2.3 Update `vision.md` in the record, where it says rerunning `init` updates the skills and that `init` is flo's only command, and save it with `npx edda-ai save`. Verify the record's description of what flo ships matches the README

## Workflow follow-up

- End implementation with the PR: everything pushed, and its description rewritten for review (status, what's in it, what was and wasn't verified). Then give the owner its link.
- Once the owner approves the PR, archive the change (`openspec archive flo-10-add-an-update-command-to-flo`), update the Purpose of `openspec/specs/cli/spec.md`, which says `init` is flo's one command, commit and push, then squash-merge on the owner's word. The merge releases the new version.
- Once the version after it is published, run `flo update` by hand from this one, with a global install and with a project dependency, to check it against the real registry.
