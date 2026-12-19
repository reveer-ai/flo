---
name: flo-review
description: Have a fresh agent review your work before the user sees it, then apply what holds up and hand it over. Use it before you hand the user finished work such as a change's design or implementation. Also use it before implementing a design that hasn't been fully reviewed, and when the user asks for a review of their own work.
---

# Review

flo manages this file. `flo init` replaces it, so edits here are lost. To change how this project reviews or hands off work, say so in the project's own instructions, which this skill follows.

Before you hand the user something finished, an agent that didn't write it should try to find what's wrong with it. Then you fix what holds up and hand it over. Here, the user is whoever you'll hand the work to, whether a person or an agent that gave you the task. What matters most is a change's design and its implementation. A design here is whatever says what a change is for and how it will be built: a proposal, a design doc, specs, tasks, or whatever else the project uses. A mistake in how the problem is framed, or in the approach, costs the most, because everything after it is built on it.

## 1. Get a review

Get a review whenever you're about to hand over finished work. When a design is handed over in parts, such as a proposal and later a design doc, review each part as you hand it over, and treat what the user already approved as settled. Before you start implementing, make sure all of the design has been reviewed, including parts that never went to the user on their own, such as specs or tasks. When the user asks you to review a design or other work, their own included, do the same.

Start a reviewer: a subagent with a fresh context, on a model capable enough for the work. The more complex the work and the project, the more capable the model should be. A fast, everyday model can review a small change well, while an intricate one needs the most capable model you have. Your own model is fine. What matters most is the fresh context.

Give it what the work was meant to do in its original form: the user's request, and the issue, design and specs themselves if they exist, not your summary of them. For a design, also gather the design itself and what's already settled, such as parts the user approved and the decisions or specs the design builds on. Look wherever the project keeps them, and that includes this conversation. If you can't find what the work is for, or the design refers to parts you can't find, tell the user what you found and ask whether that's everything before you start the reviewer. If no one can answer, review what you have and say so in the handoff. Whenever you brief a reviewer, point it to where its material is kept, so it reads it there. Paste in only what it can't open, such as the user's words in this conversation, and paste those word for word. For an implementation, point the reviewer to the changes and to how the project checks its work. Leave out your reasoning and any case for why the work is right, so it judges the work rather than what was meant.

Its job is to find out whether the work is right, and whether it's the best way to do what it's for. For a design, it first reads the parts of the project the design touches. Then, in order of weight, it judges whether the design addresses the right problem and understands it correctly. It judges whether the approach is the best solution: the most elegant, simple and robust of the realistic alternatives, where doing less counts as one. And it judges whether the rest of the design follows from that approach, covers it, and adds nothing it doesn't need. Parts the user approved are settled, so it doesn't review them again. It still judges the user's decisions, and when it can show one is wrong, or that the work conflicts with one, it raises that as a question for the user instead of proposing a fix. For an implementation, it judges whether the work does what it was meant to in the best way, holds up when things fail, breaks nothing that worked, and has tests that would fail without it. Where the approach came from a design the user approved, it judges how well the code carries it out. It reviews all of the work before it reports, and reports everything it can show at once, so nothing it could have found waits for a later round.

It changes nothing, and every finding must be shown, not suspected. In code, it runs the project's checks and reproduces each problem. It reports where each one is and how to show it, along with any check it couldn't run. In a design, it points to the passage and to what that passage contradicts or leaves out: the request, the code, or another part of the design. When it believes there's a better approach, it says what that approach is and why it's better, because a bare "consider this instead" isn't a finding.

When you rework something after the user's feedback, review it again if the change could alter what the work says or does, and not only how it's put. If you can't tell, review it. Start a fresh reviewer and give it the material above, the user's feedback in their own words, and what changed since the last review. It judges the changes and how they fit the rest of the work, and doesn't review the parts that didn't change. What the feedback asked for is the user's decision, judged like any other. Leave out the earlier review's findings, since they were settled before the user saw the work.

If you can't start a reviewer capable enough for the work, never skip the review silently. Open the handoff by saying the work wasn't reviewed, or that a less capable model than the work called for reviewed it, and which.

## 2. Apply what holds up

Treat each finding as a claim to check, not an order. Fix what holds up. Decline only what you can show is wrong, and mention it in a few words in the handoff. If a finding would change something the user decided, such as an approach they approved, leave it and ask the user. If the work is the user's own, bring them the findings that hold up, and change their work only if they ask you to.

Fixes need another round if they could alter what the work says or does, and not only how it's put. If you can't tell, give them one. Continue with the same reviewer, and send it what changed, each finding you declined with how it's shown to be wrong, and nothing arguing that your fixes are right. Point it to what changed, such as a diff or the files, rather than copying it out. It verifies each finding and checks each showing. Then it reviews everything that changed, not only your fixes for its findings, without reopening what was settled. It reports a declined finding again only when the showing doesn't hold, and says why. If you can't send the reviewer another message, or it's gone, start a fresh one with the material from step 1, the earlier findings and the same message.

Review goes on as long as a round finds something new. A finding that points to the same problem in other words isn't new. When you and the reviewer have each laid out your case on a finding and still can't agree, such as when it says your showing doesn't hold and you still hold that the finding is wrong, the finding is unsettled. Stop arguing it and take it to the user in the handoff, with both cases. Review ends when a round finds nothing new and every finding is resolved or unsettled.

## 3. Hand off

If the project says how to hand off work, do that. Otherwise, end with a report as short as it can be while still telling the user what was done, what was and wasn't verified, and what needs their decision. The review gets a line: what it caught, and anything you declined.

The review goes in the handoff only, never into the project's files.
