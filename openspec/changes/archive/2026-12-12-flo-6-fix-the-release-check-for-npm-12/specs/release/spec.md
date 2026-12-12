# Spec Delta

## MODIFIED Requirements

### Requirement: A push to main publishes a new version

On every push to `main`, after the tests pass, the version in `package.json` SHALL be published to npm as `flo-ai` if npm doesn't have it yet. A push whose version is already on npm SHALL publish nothing. If npm's answer about which versions it has can't be read, the run SHALL fail before anything is published, tagged or released.

#### Scenario: Version bumped

- **GIVEN** `package.json` says `0.2.0` and npm has `0.1.0`
- **WHEN** the commit is pushed to `main`
- **THEN** `flo-ai@0.2.0` is published to npm with provenance and becomes `latest`

#### Scenario: No bump

- **GIVEN** `package.json` says `0.1.0` and npm already has `0.1.0`
- **WHEN** a commit is pushed to `main`
- **THEN** nothing is published, and the run says the version is already on npm

#### Scenario: Tests fail

- **WHEN** a push to `main` fails its tests
- **THEN** nothing is published, tagged or released

#### Scenario: npm's answer can't be read

- **GIVEN** npm's answer about `flo-ai` isn't one the release recognizes, such as one with no list of versions
- **WHEN** a commit is pushed to `main`
- **THEN** the run fails, showing npm's answer, and nothing is published, tagged or released
