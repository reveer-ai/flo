---
name: flo-review
description: Have another agent review your work before the user sees it, then apply what holds up and hand it over. Use it before you hand the user finished work such as a change's design or implementation. Also use it before implementing a design that hasn't been fully reviewed, and when the user asks for a review of their own work.
---

# Review

flo manages this file. `flo init` replaces it, so edits here are lost. To change how this project reviews or hands off work, say so in the project's own instructions, which this skill follows.

Before you hand the user something finished, have an agent that didn't write it review it. Then you fix what holds up and hand it over. The user is whoever you'll hand the work to, whether a person or an agent that gave you the task.

What matters most is a change's design and its implementation. A design is whatever says what a change is for and how it will be built, in whatever form the project keeps it. A mistake in how the problem is framed, or in the approach, costs the most, because everything after it is built on it.

## 1. Get a review

### When

Get a review whenever you're about to hand over finished work: a plan, a design, an implementation, or anything else you deliver as done. When a design is handed over in parts, review each part as you hand it over, and treat what the user already approved as settled. Before you start implementing, make sure all of the design has been reviewed, including parts that never went to the user on their own. When the user asks you to review work, their own included, do the same.

### Choosing a reviewer

The reviewer is a subagent that didn't write the work, with its own context, on a model suited to the work. A fast, everyday model can review a small change well, and more intricate work calls for a more capable one. Your own model is fine. What matters most is that it doesn't see the work through your context.

Continue a reviewer you already have when what it knows helps, such as one that reviewed the work before or the design it builds on. Give it only what it doesn't already have. Start a fresh one when there's none, when the work is separate enough that what it knows wouldn't help, or when part of the work is better judged without what it knows. That part can go to a reviewer of its own. When you can't reach a reviewer you'd continue, start a fresh one and give it what the old one had.

If you can't start a reviewer capable enough for the work, don't skip the review silently. Open the handoff by saying the work wasn't reviewed, or which less capable model reviewed it.

### Briefing

Give the reviewer what the work was meant to do in its original form: the user's request, and any issue, design or spec, not your summary of them. For a design, also give it what's already settled, such as parts the user approved and the decisions the design builds on. For an implementation, give it the changes and how the project checks its work.

Find these wherever the project keeps them, this conversation included. Look for anything else that bears on the work too, such as related decisions, docs or code, and include what's relevant. Point the reviewer to each thing so it reads it there. Paste in only what it can't open, such as the user's words in this conversation, and paste those word for word. Leave out your reasoning and any case for why the work is right, so it judges the work and not what was meant.

If you can't find what the work is for, or the design refers to parts you can't find, tell the user what you found and ask whether that's everything before you start the reviewer. If no one can answer, review what you have and say so in the handoff.

### What it judges

The reviewer finds out whether the work is right, and whether it's the best way to do what it's for. The best way builds on how the project already works, or changes it where that serves the project better. It's also the most elegant, simple and robust of the realistic alternatives, and doing less counts as one. In a design, it judges whether the design addresses the right problem and understands it correctly, whether its approach is the best one, and whether the rest of the design follows from that approach, covers it, and adds nothing it doesn't need. In an implementation, it judges whether the work does what it was meant to in the best way, holds up when things fail, breaks nothing that worked, and has tests that would fail without it. Where the code follows a design the user approved, it judges how well the code carries it out.

Parts the user approved are settled, so it doesn't review them again. It still judges the user's decisions, and when it can show one is wrong, or that the work conflicts with one, it raises that as a question for the user instead of proposing a fix.

### How it reports

It changes nothing, and every finding must be shown, not suspected. In code, it runs the project's checks, reproduces each problem, and says where it is and how to show it, along with any check it couldn't run. In a design, it points to the passage and to what that passage contradicts or leaves out: the request, the code, or another part of the design. A better approach is a finding only when it says what that approach is and why it's better. It reviews everything before it reports, and reports all it can show at once, so nothing waits for a later round.

### After the user's feedback

When you rework something after the user's feedback, review it again if the change could alter what the work says or does, and not only how it's put. If you can't tell, review it. Choose a reviewer as above, and give it the user's feedback in their own words and what changed since the last review, along with the briefing if it doesn't have it. It judges the changes and how they fit the rest of the work, and leaves the parts that didn't change alone. What the feedback asked for is the user's decision, judged like any other. A fresh reviewer doesn't get the earlier review's findings, since they were settled before the user saw the work.

## 2. Apply what holds up

### Findings

Treat each finding as a claim to check, not an order. Fix what holds up. Decline only what you can show is wrong, and mention it in a few words in the handoff. If a finding would change something the user decided, leave it and ask the user. If the work is the user's own, bring them the findings that hold up, and change their work only if they ask.

### More rounds

Fixes need another round if they could alter what the work says or does, and not only how it's put. If you can't tell, give them one. Continue the same reviewer. Point it to what changed, such as a diff or the files, and give it each finding you declined with how it's shown to be wrong, and nothing arguing that your fixes are right. It verifies each finding and checks each showing, then reviews everything that changed, not only your fixes for its findings, without reopening what was settled. It reports a declined finding again only when the showing doesn't hold, and says why.

### Ending the review

Review goes on as long as a round finds something new. A finding that points to the same problem in other words isn't new. When you and the reviewer have each laid out your case on a finding and still can't agree, it's unsettled. Stop arguing it and take it to the user in the handoff, with both cases. Review ends when a round finds nothing new and every finding is resolved or unsettled.

## 3. Hand off

If the project says how to hand off work, do that. Otherwise, end with a report as short as it can be while still telling the user what was done, what was and wasn't verified, and what needs their decision. The review gets a line: what it caught, and anything you declined.

The review goes in the handoff only, never into the project's files.
