# flo

flo will handle the entire workflow for developing agentic software.

It's early: flo ships two skills.

- `flo-review` has your coding assistant get a fresh agent to review its work before handing it to you, above all a change's design (what it's for and how it will be built) and its implementation. You can also ask it to review a design of your own.
- `flo-delegate` has your coding assistant choose the model and reasoning effort for work it hands to another agent, from independent measurements of the newest Claude and GPT models, and choose again when that agent fails. flo updates those measurements in its releases.

## Install the skills

You need Node 22 or later. In your project's root, run:

```bash
npx flo-ai init
```

It copies flo's skills into `.agents/skills/`, where Codex and OpenCode find them. If your project has a `.claude/skills/` folder, it also links each skill there for Claude Code. It never creates `.claude/skills/` itself.

Running it again replaces flo's skills with fresh copies, so don't edit them: put project-specific instructions in your own `AGENTS.md` or `CLAUDE.md` instead. Other skills in those folders are left alone.

## Update flo

In your project's root, run:

```bash
npx flo-ai update
```

If you installed flo globally, `flo update` works too.

It updates every copy of flo it finds to the latest version on npm, in this order:

1. The `flo` command, if the one running is installed globally.
2. Your project's `flo-ai` dependency, if `package.json` lists it, in `package.json` and npm's lockfile. A `^` or `~` range or an exact version keeps its style. Any other spec, such as a tag, is left for you to update by hand.
3. Your project's flo skills, if it has them, with the new version's `flo init`.

If there's nothing to update, it changes nothing and tells you to run `flo init`. If a step fails, it stops there, and your skills stay as they were.

`flo update` uses npm only. In a project managed with another package manager, npm may add a `package-lock.json` and leave your own lockfile out of date.

If a copy of flo before `0.4.0` is installed, globally or in your project, `npx flo-ai update` runs that copy, which doesn't have the command. Run `npx flo-ai@latest update` instead.

## Other commands

```bash
npx flo-ai --version
```

```bash
npx flo-ai --help
```

The package is **`flo-ai`**, and the command it installs is `flo`. The npm package named `flo` is unrelated, so `npx flo` won't run this.

## License

MIT
