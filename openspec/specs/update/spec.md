# update Specification

## Purpose

How `flo update` brings flo up to date wherever it finds it: the globally installed `flo` command, the project's `flo-ai` dependency and the project's flo skills, all on the latest version on npm.

## Requirements

### Requirement: flo update installs the latest version everywhere

`flo update` SHALL ask npm once which version its `latest` tag names, and install exactly that version in every place it updates. It SHALL use npm, and no other package manager, for every step. It SHALL work on the current directory.

#### Scenario: One version throughout

- **GIVEN** npm's `latest` for `flo-ai` is `0.4.0` when `flo update` starts
- **WHEN** it runs
- **THEN** every install it makes is of `flo-ai@0.4.0`, and npm is asked for the latest version only once

### Requirement: flo update updates a global flo command

When the `flo` that runs `update` is the package npm installed globally, `flo update` SHALL install the new version globally. Otherwise, it SHALL install nothing globally.

#### Scenario: Run as a global install

- **GIVEN** the running `flo` is inside npm's global `flo-ai` folder
- **WHEN** someone runs `flo update`
- **THEN** npm installs the new version of `flo-ai` globally

#### Scenario: Run through npx

- **GIVEN** the running `flo` is a copy npx fetched, and `flo-ai` isn't installed globally
- **WHEN** someone runs `npx flo-ai update`
- **THEN** nothing is installed globally

### Requirement: flo update updates the project's dependency

When the current directory's `package.json` lists `flo-ai` in `dependencies`, `devDependencies` or `optionalDependencies`, `flo update` SHALL move it to the new version with npm, updating `package.json` and npm's lockfile. It SHALL keep the dependency in the same section and its range in the same style.

#### Scenario: A caret range

- **GIVEN** `package.json` lists `"flo-ai": "^0.3.0"` in `devDependencies`, and the new version is `0.4.0`
- **WHEN** someone runs `flo update`
- **THEN** `devDependencies` lists `"flo-ai": "^0.4.0"`, and no other section lists `flo-ai`

#### Scenario: A tilde range

- **GIVEN** `package.json` lists `"flo-ai": "~0.3.0"`, and the new version is `0.4.0`
- **WHEN** someone runs `flo update`
- **THEN** it lists `"flo-ai": "~0.4.0"`

#### Scenario: An exact version

- **GIVEN** `package.json` lists `"flo-ai": "0.3.0"`, and the new version is `0.4.0`
- **WHEN** someone runs `flo update`
- **THEN** it lists `"flo-ai": "0.4.0"`

#### Scenario: No dependency

- **GIVEN** the current directory has no `package.json`, or one that doesn't list `flo-ai`
- **WHEN** someone runs `flo update`
- **THEN** no `package.json` or lockfile is created or changed

### Requirement: flo update leaves any other dependency spec alone

When the dependency's spec isn't a plain version, alone or after `^` or `~`, `flo update` SHALL leave it as it is, say on stdout that it did and that it can be updated by hand, and go on with the other steps.

#### Scenario: A tag

- **GIVEN** `package.json` lists `"flo-ai": "latest"`
- **WHEN** someone runs `flo update`
- **THEN** `package.json` is unchanged, stdout says the dependency was left as it is, and the project's skills are still updated

### Requirement: flo update updates the project's skills with the new version's init

When the current directory's `.agents/skills/` holds a folder whose name starts with `flo-`, `flo update` SHALL run the new version's `flo init` there, after updating the global command and the dependency. Without such a folder, it SHALL install no skills.

#### Scenario: Skills installed

- **GIVEN** `.agents/skills/flo-review/` holds an older copy of the skill
- **WHEN** someone runs `flo update`
- **THEN** the project's flo skills match the new version's, as its `flo init` installs them

#### Scenario: No skills

- **GIVEN** `.agents/skills/` holds no `flo-` folder, and `package.json` lists `flo-ai`
- **WHEN** someone runs `flo update`
- **THEN** the dependency is updated, and no skills are installed

### Requirement: flo update refuses when there's nothing to update

When the running `flo` isn't a global install, `package.json` doesn't list `flo-ai` and the project has no flo skills, `flo update` SHALL say so on stderr, point to `flo init`, and exit 1. It SHALL change nothing and contact no registry.

#### Scenario: An empty directory

- **GIVEN** a directory with no `package.json` and no `.agents/`, and `flo` run through npx
- **WHEN** someone runs `flo update` there
- **THEN** stderr names `flo init`, the exit code is 1, npm isn't asked for the latest version, and the directory is unchanged

### Requirement: flo update stops at a failed step

When npm can't say which version is latest, `flo update` SHALL change nothing and exit 1. When a later npm step fails, it SHALL stop, name on stderr the step that failed and what it had already updated, leave the skills as they were, and exit 1.

#### Scenario: npm can't be reached

- **WHEN** someone runs `flo update` and npm fails to say which version is latest
- **THEN** the exit code is 1, and nothing is installed or changed

#### Scenario: The dependency fails to install

- **GIVEN** the project lists `flo-ai` and has flo skills
- **WHEN** someone runs `flo update` and npm fails to install the dependency
- **THEN** the exit code is 1, stderr names the dependency step, and the project's skills are unchanged

### Requirement: flo update reports each step and the version

`flo update` SHALL print to stdout a line before each step, naming what it updates and the new version, and pass npm's own output through. When every step succeeds, it SHALL end with `flo is on <version>.` and exit 0.

#### Scenario: A successful update

- **GIVEN** the project lists `flo-ai` and has flo skills, and the new version is `0.4.0`
- **WHEN** someone runs `flo update`
- **THEN** stdout has a line naming the dependency and `0.4.0`, a line naming the skills and `0.4.0`, and ends with `flo is on 0.4.0.`, and the exit code is 0

### Requirement: flo update takes no arguments

`flo update` followed by anything else SHALL be treated as an unknown argument, as the `cli` spec describes, and SHALL write no files.

#### Scenario: Extra argument

- **WHEN** someone runs `flo update extra`
- **THEN** stderr starts with `Unknown argument: update extra`, nothing is written, and the exit code is 1
