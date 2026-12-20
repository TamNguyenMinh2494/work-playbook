---
title: Retrospective Record
type: artifact
parent: methods/scrum
domain: software-delivery
order: 2
tags: [scrum, retrospective, improvement]
status: draft
---

# Retrospective Record

The Retrospective Record captures what the team looked at after a sprint, and the improvement actions chosen for the next sprint. The goal is to improve how the team works, not to find someone to blame.

The Scrum Master facilitates the meeting. The whole team takes part, including the Product Owner.

## When to use it

- At the end of every sprint, after the Sprint Review and before the next sprint starts.
- When the team faces a recurring problem that needs a focused discussion with a result.

## Principles

- Focus on process, tools and how people coordinate, not on individuals.
- Limit the number of actions. Choose one or two that can be done within one sprint.
- Every action needs an owner and a deadline.
- At the start of the next meeting, review the actions from the previous one.

## Record template

```
Sprint: ___
Date: ___
Facilitator: ___
Participants: ___

1. What went well
- ___
- ___

2. What did not go well and needs improvement
- ___
- ___

3. Improvement ideas
- ___
- ___

4. Actions chosen for the next sprint
| Action | Reason | Owner | Deadline | Measurable result |
|---|---|---|---|---|
| ___ | ___ | ___ | ___ | ___ |

5. Review of the previous sprint's actions
| Action | Done? | Result |
|---|---|---|
| ___ | Yes / No / Partly | ___ |
```

## Prompts to open the discussion

- In this sprint, what made us proud of our work?
- What slowed the work down or blocked it?
- If we could redo one thing in this sprint, what would we do differently?
- Is there something we do that nobody remembers the reason for?

When a problem keeps coming back, use "5 Whys": ask "why" repeatedly to find the root cause, and stop when you reach something you can change.

## Worked example

```
Sprint: 4
Date: 2026-11-14
Facilitator: Scrum Master
Participants: 5 people, including the Product Owner, 3 developers and 1 tester

1. What went well
- The automated tests caught a pricing bug before it reached staging

2. What did not go well and needs improvement
- A new request arrived mid-sprint and had no room in the plan
- Code review took two days because only one person had time

3. Improvement ideas
- Keep part of each sprint free for requests that arrive mid-sprint
- Two people review each day, not just one

4. Actions chosen for the next sprint
| Action | Reason | Owner | Deadline | Measurable result |
|---|---|---|---|---|
| Reserve 15% of capacity for requests that arrive mid-sprint | Mid-sprint requests broke the plan | Scrum Master | Start of sprint 5 | Fewer unplanned mid-sprint requests |
| Rotate two reviewers each day | Review depended on one person | Tech lead | End of this week | Review wait under one day |

5. Review of the previous sprint's actions
| Action | Done? | Result |
|---|---|---|
| Add tests for the payment module | Partly | Main flow covered, refund flow still missing |
```

## Signs of a useful record

- Each action has a specific owner and deadline.
- The next meeting reviews the previous actions.
- At least one small change is actually made, not just written down.

## Common mistakes

- Too many actions, so none get done.
- Vague actions such as "communicate better", with no clear step or measure.
- The record is written and then never read again.
- The meeting turns into a place to assign blame.

## Links

- Sprint process and events: [Scrum](../index.md)
- Shared definition of done: [Definition of Done](../../../frameworks/agile/artifacts/definition-of-done.md)