# Proposal

Implements [FLO-9: Start flo tasks in dedicated worktrees](https://linear.app/reveer/issue/FLO-9/start-flo-tasks-in-dedicated-worktrees).

## Why

Sessions in the same checkout share files and a Git index. One session can overwrite another's edits, test against a mix of both changes, or stage work that belongs to someone else. Flo should give each task its own worktree before those conflicts can happen.

## What Changes

- Keep the main checkout available for reading code, discussing ideas, and investigating without writes. Once there is a concrete change to make, move into a dedicated task worktree before starting work. If an investigation needs to write to the checkout or its Git index, move first even if the fix is still unknown. This includes writing a proposal, making an experimental edit, or running a command that writes files in the checkout.
- If the harness already put the session in a worktree for this task, follow the harness's setup and keep working there, even if it uses a different location. Otherwise, reuse the task's existing worktree if no other session is writing there. When flo creates a worktree, put it under `.flo/worktrees/` at the project root, with one directory per task branch. Git must ignore `/.flo/worktrees/`.
- Carry the conversation and findings into the worktree. If edits already exist, move only those known to belong to the task and leave unrelated edits where they are. If flo cannot use a worktree safely or tell which edits belong to the task, pause before making more changes.

## How It Works

`flo init` installs a short rule in the project's `AGENTS.md` and ships the `flo-worktree` skill alongside flo's other skills. The rule tells the agent to read and follow the skill as soon as it has a concrete task, and before any exploratory write. Because the agent sees the rule in its startup instructions, the user doesn't have to remember to invoke a skill.

For projects that use `CLAUDE.md`, `flo init` makes the same rule visible there, either through an existing import of `AGENTS.md` or by installing flo's rule in that file too. Rerunning `flo init` updates only flo's own blocks. The README will show how to include the rule in another harness's startup instructions.

The skill has the agent inspect the current checkout and Git's registered worktrees. If the harness has already assigned this session a worktree for the task, the agent stays there. Otherwise, it checks whether it can safely resume in the task's existing worktree. If a new one is needed, it follows the project's branch convention, makes sure Git ignores `/.flo/worktrees/` using the repository's local exclude file if needed, and creates the checkout with `git worktree add`. It then switches the session to the task's worktree or targets that directory explicitly for subsequent commands and edits. If it can't keep writes in the worktree, it pauses.

Flo provides this through project instructions and a skill, using Git and the harness's existing tools. It doesn't intercept filesystem writes or need a new `flo` command. The design will settle the installer details and how the skill handles uncertain worktree ownership and pre-existing edits.

## Capabilities

### New Capabilities

- `worktree-isolation`: when a flo session moves from read-only exploration to isolated task work, how it uses or creates the task's worktree, and how it carries existing work over safely.

### Modified Capabilities

- `init`: install and update the project startup rule that directs agents to the worktree skill, preserving the project's own instructions.

## Impact

The change adds a shipped skill, extends `flo init`, and updates the README with the behavior, the startup rule, and where flo-created worktrees live. Projects keep their existing planning and tracking process.
