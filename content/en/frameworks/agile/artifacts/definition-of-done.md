---
title: Definition of Done
type: artifact
parent: frameworks/agile
domain: software-delivery
order: 1
tags: [agile, scrum, quality, done]
status: draft
---

# Definition of Done

The Definition of Done (DoD) is the list of conditions a piece of work must meet before the team calls it finished. The team agrees on the DoD and applies it to all work, rather than changing it per item.

The DoD differs from acceptance criteria. Acceptance criteria say what a specific feature does. The DoD says what any piece of work must meet to count as done, whatever the feature is.

## When to use it

- When a new team starts, to agree what "done" means.
- When people disagree on whether something is finished, for example code is written but not tested.
- After a retrospective, when the team sees a condition that should be added or removed.

## Template

Each team fills in its own list. The list below is a starting point to adapt to the context.

```
A piece of work is done when:

Code
- [ ] Reviewed by at least one other person
- [ ] Merged into the main branch
- [ ] No new warnings from code-analysis tools

Testing
- [ ] Automated tests cover the new logic
- [ ] Existing tests still pass
- [ ] Main flows checked manually on the test environment

Quality
- [ ] No open serious defects related to this work
- [ ] Meets the acceptance criteria of its backlog item

Documentation
- [ ] Related documents updated if behavior changed
- [ ] Important technical decisions recorded (if any)

Deployment
- [ ] Runs on the test environment
- [ ] Can be rolled back if needed
```

## How to use it

1. Write the DoD in a place everyone can see, for example at the top of the work board.
2. In the Sprint Review, only work that meets the full DoD is presented as done.
3. When work does not meet the DoD, record which conditions are unmet and put it back in the backlog or the next sprint.
4. Every quarter, or after a few sprints, review the DoD. Remove conditions nobody checks anymore, and add conditions when the same defect keeps appearing.

## Example

A small team builds an ordering app. After a few sprints, they notice that features reported as done had no tests, and defects only appeared at release. They add "automated tests cover the new logic" to the DoD. In the next sprint, one feature goes back to not done because it lacks tests, and the team adds them before reporting it.

## Signs the DoD is working

- Everyone means the same thing when they say "done".
- Work is sent back to not done when it fails the DoD, and nobody sees this as a problem.
- The list changes over time, based on what the team actually runs into.

## Common mistakes

- The DoD is so long that nobody reads it, so nobody uses it.
- The DoD is so short that it only says "code written", and defects still reach release.
- The DoD is written once and never reviewed.
- Someone accepts work that fails the DoD to avoid a delay, and the team loses trust in the word "done".

## Links

- Used in Scrum: [Scrum](../../../methods/scrum/index.md)
- Used in Kanban, as the condition for moving a card to Done: [Kanban](../../../methods/kanban/index.md)
- Companion backlog template: [Product Backlog](../../../methods/scrum/artifacts/product-backlog.md)