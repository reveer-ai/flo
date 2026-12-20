## ADDED Requirements

### Requirement: flo init copies a skill's whole folder

`flo init` SHALL copy each skill's whole folder, subfolders such as `references/` included, so the installed copy matches the package's folder file for file.

#### Scenario: A skill with a reference file

- **GIVEN** the package ships `skills/flo-delegate/references/models.md`
- **WHEN** someone runs `flo init` in a fresh project
- **THEN** `.agents/skills/flo-delegate/references/models.md` exists and matches the package's copy

### Requirement: A shipped skill's links stay inside it

Every relative link in a skill flo ships SHALL resolve to a file inside that skill's own folder, so the skill still works once `flo init` has copied the folder elsewhere.

#### Scenario: The shipped skills

- **WHEN** someone checks every relative link in every skill in the package
- **THEN** each points to a file that exists inside the same skill's folder
