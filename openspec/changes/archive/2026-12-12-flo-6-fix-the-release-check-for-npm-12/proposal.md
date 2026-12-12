# Proposal

Implements Linear issue **FLO-6** (Fix the release check for npm 12).

## Why

The release run on `main` failed after FLO-5 merged. It tried to publish `flo-ai@0.3.0` again, and npm refused because that version is already published (run 48976324589, 2026-12-12).

The release job installs `npm@latest`, which is now npm 12 (12.0.0 shipped 2026-07-08). npm 12 wraps object results of `npm view --json` in an array. For `npm view flo-ai versions dist-tags --json`, npm 11 printed `{ "versions": [...], "dist-tags": {...} }`, and npm 12 prints `[{ "versions": [...], "dist-tags": {...} }]` (both checked 2026-12-12). `scripts/release.js` reads the result as an object, so it finds no versions and no `latest`. That breaks two requirements of the `release` spec:

- **A push to main publishes a new version:** a push without a version bump should publish nothing. Instead it tries to republish and fails. This will happen on every such merge.
- **Versions only move forward:** the script never sees `latest`, so it would publish a version lower than it.

The bug was there from the first release under npm 12. FLO-2 to FLO-4 each published a new version, so being told nothing was published happened to give the right result. FLO-5 was the first merge to `main` without a version bump. Nothing was published wrongly: 0.3.0, its tag and its GitHub release all exist.

## What Changes

- **Read npm's answer in both shapes.** `release.js` accepts npm 11's object and npm 12's array, so it sees the published versions and `latest` again.
- **Fail rather than guess.** If npm's answer has neither shape, or lacks the versions list, the run fails before publishing anything. Today, an answer it can't read is treated as "nothing published", which is how this bug stayed silent.
- **Tests for both shapes,** using the output each npm version actually prints, plus an unreadable answer.
- **npm stays `npm@latest`** in the workflow. Pinning a major would have hidden this change, but it would also need bumping by hand to keep up with trusted publishing, which needs a recent npm. Reading both shapes, and failing loudly on anything else, covers the risk.
- **No version bump.** The package's contents don't change, since `scripts/` isn't shipped. Merging without a bump is itself the check: the release run on `main` should then say 0.3.0 is already on npm, and pass.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release`: a new scenario under "A push to main publishes a new version": when npm's answer about published versions can't be read, the run fails, and nothing is published, tagged or released. The other requirements don't change; the fix makes them hold again under npm 12.

## Impact

- Changed: `scripts/release.js` (reading `npm view`'s output) and `test/release.test.js`.
- Unchanged: `.github/workflows/release.yml`, `package.json`'s version, and everything that ships in `flo-ai`.
- After merge, the release run on `main` should pass, which will also confirm the fix.
