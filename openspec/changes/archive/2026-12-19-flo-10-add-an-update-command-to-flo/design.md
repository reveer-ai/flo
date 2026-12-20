# Design

## Context

See proposal.md for why. What the design builds on:

- **`bin/flo.js` is the whole command.** It answers `init`, `--help` and `--version`, depends on no other package, and needs no network. `flo init` copies the skills from the package it runs from, and links them for Claude Code.
- **`npx flo-ai` runs an installed copy when there is one.** With `flo-ai` installed globally or in the project, `npx flo-ai` ran that copy, even when it was older. With neither, a cached copy was refreshed to the latest. `npx flo-ai@latest` always ran the latest. (All checked 2026-12-17 with npm 11.20.0.) So if `flo` is installed globally, `npx flo-ai update` runs that copy, and its path tells `update` it's a global install.
- **`npm install flo-ai@<version>` keeps a dependency in its section** (`dependencies`, `devDependencies` or `optionalDependencies`), but rewrites its range to npm's default `^<version>`. With `--save-exact` it writes `<version>`, and with `--save-prefix=~` it writes `~<version>`. (Checked 2026-12-19 with npm 11.20.0.)
- **flo doesn't write to `AGENTS.md`.** FLO-9, still open, proposes that `flo init` add a rule there. Since `update` runs `init`, it would update that rule too, with nothing more in this change.
- **The proposal's open questions are settled as it recommended** (owner approved the proposal, 2026-12-19). "Update" covers the installed package and the project's skills, and edited skills are replaced without asking.

## Goals / Non-Goals

**Goals:**
- After `flo update` succeeds, every copy of flo it covers is on the same version, the latest on npm when the command started.
- `init` stays the only code that installs skills, so whatever a later `init` installs, `update` installs too.

**Non-Goals:**
- Updating other global installs of `flo-ai`, or a project's dependency anywhere but the current directory's `package.json` (no workspace roots and no parent folders).
- Detecting or using any package manager other than npm.

## Decisions

**1. Every step installs one version, resolved once at the start.** `flo update` first asks `npm view flo-ai@latest version`, then installs that exact version everywhere. If a release lands during the run, the copies don't end up on different versions. Before contacting npm, it checks whether there's anything to update. If there isn't, it changes nothing and needs no network. *Alternative:* pass `@latest` to each step. Rejected, because each step would resolve `latest` again.

**2. The steps run in a fixed order: global command, project dependency, skills.** These are the copies, and what makes each one count as present:

| Copy | Present when | Updated with |
|---|---|---|
| The `flo` command | The running `bin/flo.js`, with symlinks resolved, is inside `<npm root -g>/flo-ai` | `npm install -g flo-ai@<version>` |
| The project's dependency | The current directory's `package.json` lists `flo-ai` in `dependencies`, `devDependencies` or `optionalDependencies` | `npm install flo-ai@<version>`, keeping the range's style (decision 3) |
| The project's skills | `.agents/skills/` holds a folder whose name starts with `flo-` | `npm exec --yes --package=flo-ai@<version> -- flo init` |

The skills come last, so if a package step fails, the skills stay as they were and running `update` again finishes the job. Installing a new version globally replaces the files of the running command. That's safe because every module is already loaded by then, and the process stays the old version: it never runs its own `init` for the update, so it never installs its own, older, skills.

*Alternative:* update the skills from the running process when it's already the latest version. Rejected, because a second way to install skills is more code and more cases to test, to save one `npm exec` that the cache makes cheap.

**3. A dependency keeps the style of its range.** `^0.3.0` becomes `^0.4.0`, `~0.3.0` becomes `~0.4.0`, and an exact `0.3.0` becomes `0.4.0`, by passing `--save-prefix=~` or `--save-exact` when needed. Any other spec, such as a tag, `*`, a URL, `file:` or a range with operators, is left alone, and `update` says so and suggests updating it by hand. The skills step still runs. Rewriting those would change something the project chose, which the proposal doesn't call for. *Alternative:* plain `npm install flo-ai@<version>`. Rejected, because it would quietly turn an exact pin into a caret range.

**4. A dependency that's already on the version is still installed.** `npm install` with nothing to change only checks, and skipping it would need flo to read the lockfile to know whether it's current. *Alternative:* compare the spec and skip. Rejected, since that misses a lockfile out of step with `package.json`.

**5. npm speaks for itself.** `flo update` prints one line before each step, saying what it's updating and to which version. npm's output passes straight through, and `init`'s lines follow as usual. It finishes with `flo is on <version>.` When a step fails, flo stops, names that step and what it had already updated, and exits 1. npm's own message explains the failure, so flo doesn't repeat it. `npm view`'s output is captured, since flo needs the version from it. *Alternative:* capture all of npm's output and print a summary. Rejected, because installs can be slow, and npm's own progress and errors are what a user needs to see.

**6. npm is run as a child process from `PATH`.** On Windows that needs a shell to find `npm.cmd`. flo's environment is passed through unchanged, so the user's registry, proxy and cache settings apply. Tests rely on this too: they put a stand-in `npm` first on `PATH`.

**7. Tests run against a stand-in npm.** A small script named `npm` logs its arguments and acts out each call. It answers `view` with a chosen version and `root -g` with a temporary folder. For `install`, it edits `package.json`. For `exec`, it runs this checkout's `bin/flo.js init`. Tests cover: nothing to update, each copy alone and together, each range style and a spec that's left alone, a failing `view` and a failing install (skills unchanged, exit 1), and `update` with extra arguments. No test reaches the real registry. Checking against real npm happens by hand, once a version with `update` is published, by updating to the next one.

## Risks / Trade-offs

- [A project that uses another package manager lists `flo-ai`] → npm runs there, may add a `package-lock.json`, and leaves the project's own lockfile out of date. The proposal accepts this. The README will say so.
- [A global install needs `sudo`] → `npm install -g` fails with npm's `EACCES`, flo stops before the skills, and nothing else changes. flo doesn't run `sudo` itself.
- [The first update from a copy without the command] → An installed copy before `0.4.0` answers `update` with `Unknown argument`. The README gives `npx flo-ai@latest update` for that case.
- [A user expects `npm update`'s behavior] → `flo update` can move a dependency beyond its range, which is the point of the command. The line before that step names the new version.

## Migration Plan

Ships in `0.4.0` with the README change. Nothing to migrate. To go back to an earlier flo, install that version with npm and run its `flo init`, as before.
