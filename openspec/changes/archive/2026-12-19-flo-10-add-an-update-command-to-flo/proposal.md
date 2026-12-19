# Proposal

Implements [FLO-10: Add an update command to flo](https://linear.app/reveer/issue/FLO-10/add-an-update-command-to-flo).

## Why

flo has no command for updating it. The README says to run `npx flo-ai init` again, but when `flo-ai` is installed globally or in the project, `npx` runs that copy, however old (checked 2026-12-17 with npm 11.20.0). `init` then puts old skills back and reports success.

## What Changes

- **Add `flo update`**, run as `npx flo-ai update`. It updates flo to the latest version on npm, using npm only (owner, 2026-12-17):
  1. **The installed package**, where there is one: the project's `flo-ai` dependency, in `package.json` and npm's lockfile, and the `flo` command itself if the one running was installed with `npm install -g`.
  2. **The flo skills in the project**, by running the latest version's own `flo init`. The skills are copies, so updating the package alone wouldn't change them.
- **It installs the latest version by number rather than running `npm update`**, which stays within the range `package.json` gives. While flo is on `0.x`, a range like `^0.3.0` never reaches `0.4.0`.
- **It says which version flo is now on.** With no flo in the project or installed globally, it changes nothing, points to `flo init` and exits 1.
- **If npm fails, it stops** with npm's reason and exits 1. The skills come last, so they stay as they were.
- **`flo init` doesn't change.** The README gives `npx flo-ai update` as the way to update, since most users have no `flo` command, and notes that `flo update` works for a global install (owner, PR review, 2026-12-19). A copy installed before this release doesn't have the command, so its first update is `npx flo-ai@latest update`.
- **Release as a minor version**, `0.4.0` unless another change takes it first.

Out of scope: other package managers, telling users a release exists, choosing a version, and removing skills a later flo renames or drops. flo doesn't check which package manager a project uses. If a project that uses another one lists `flo-ai` as a dependency, `flo update` still runs npm there, which can add a `package-lock.json` and leaves the project's own lockfile out of date.

## Capabilities

### New Capabilities

- `update`: what `flo update` updates, which version it gets, what it does when there's nothing to update or npm fails, and what it reports.

### Modified Capabilities

- `cli`: the usage lists `update`, and `update` joins `init` as a command that may write files. `update` followed by anything else is an unknown argument.

## Impact

- **Code:** `bin/flo.js`.
- **Tests:** new ones for `update`, run against a stand-in for npm rather than the real registry.
- **Docs:** the README's update instructions, and `package.json`'s version.
- **Record:** `vision.md`, which says rerunning `init` updates the skills and that `init` is flo's only command.
- **Needs npm and a network**, a first for flo's commands.

## Open questions

1. **Is this the right meaning of "update"?** Recommended: the installed package and the project's skills, as above. Updating only the package would leave agents on the old skills.
2. **Should it ask before replacing a skill someone edited?** `init` replaces edits without asking, and the README says not to make them. Recommended: don't ask.
