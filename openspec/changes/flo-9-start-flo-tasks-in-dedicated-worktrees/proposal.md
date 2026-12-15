# Proposal

Implements [FLO-9: Start flo tasks in dedicated worktrees](https://linear.app/reveer/issue/FLO-9/start-flo-tasks-in-dedicated-worktrees).

## Why

Sessions in the same checkout share files and a Git index. One session can overwrite another's edits, test against a mix of both changes, or stage work that belongs to someone else. Flo should give each task its own worktree before those conflicts can happen.

## What Changes

- Keep the main checkout available for reading code, discussing ideas, and investigating without writes. Once there is a concrete change to make, move into a dedicated task worktree before starting work. If an investigation needs to write to the checkout or its Git index, move first even if the fix is still unknown. This includes writing a proposal, making an experimental edit, or running a command that writes files in the checkout.
- If the harness already put the session in a worktree for this task, follow the harness's setup and keep working there, even if it uses a different location. Otherwise, reuse the task's existing worktree if no other session is writing there. When flo creates a worktree, put it under `.flo/worktrees/` at the project root, with one directory per task branch. Git must ignore `/.flo/worktrees/`.
- Carry the conversation and findings into the worktree. If edits already exist, move only those known to belong to the task and leave unrelated edits where they are. If flo cannot use a worktree safely or tell which edits belong to the task, pause before making more changes.

## Capabilities

### New Capabilities

- `worktree-isolation`: when a flo session moves from read-only exploration to isolated task work, how it uses or creates the task's worktree, and how it carries existing work over safely.

## Impact

This is flo product behavior at the start of work. It applies across coding assistants and fits around each project's existing planning and tracking. The design will decide how flo makes the guidance available at the right point and how a session switches worktrees when its harness has not already done so. The README will describe the behavior and where flo-created worktrees live.
