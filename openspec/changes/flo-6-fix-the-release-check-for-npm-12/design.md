# Design

## Context

`scripts/release.js` asks npm what it has for `flo-ai` with `npm view flo-ai versions dist-tags --json`, and decides from the answer whether to publish and whether the version moves forward. npm 12 wraps that answer in a one-element array, and the script reads it as an object, so it sees nothing. See proposal.md for the failure and its history. The owner approved the proposal on 2026-12-12 and asked for the rest of the change in one pass.

## Goals / Non-Goals

**Goals:**
- The script reads npm 11's and npm 12's answers alike.
- An answer it can't read fails the run before anything is published, tagged or released.

**Non-Goals:**
- Changing the workflow, or which npm it installs.
- Releasing a new version: nothing that ships changes.

## Decisions

**Accept an object, or an array holding exactly one object.** That covers both shapes npm has printed, checked against the registry on 2026-12-12. An array of any other length fails: it would mean npm matched more or fewer than one package, and guessing which one is meant is how this bug happened. *Alternative:* run `npm view` once per field (`versions`, then `dist-tags`). Rejected: npm 12 still wraps `dist-tags` in an array, so it doesn't avoid the problem, and it doubles the registry calls.

**The answer must have a `versions` list and a string `dist-tags.latest`.** Every package that exists on npm has both. Without them, "already published" and "lower than latest" can't be answered, so the run fails and says what it got. `versions` stays a list or a single string, wrapped into a list, because npm prints a lone version as a string. Invalid JSON fails the same way, with npm's output in the message.

**A missing package is still recognized by `E404`.** npm 12 still exits non-zero with `E404` for a package that doesn't exist (checked 2026-12-12), so the first release of a new package works as before.

**Tests use the exact text each npm version printed for `flo-ai`.** The fake registry in `test/release.test.js` answers in either shape, and the tests that depend on npm's answer run once for each. Separate tests cover each answer the script must refuse.

## Risks / Trade-offs

- A future npm could change the shape again → The run fails before publishing and shows npm's output, instead of misreading it. Fixing it is then a small change like this one.
- The fix is only confirmed on `main` by the release run after merge, since pull requests don't run `release.js` → The tests use real npm output, and the merge's run should report that 0.3.0 is already on npm.
