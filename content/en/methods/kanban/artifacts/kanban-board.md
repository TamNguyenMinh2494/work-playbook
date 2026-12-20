---
title: Kanban Board and Column Policies
type: artifact
parent: methods/kanban
domain: software-delivery
order: 1
tags: [kanban, board, wip-limit, flow]
status: draft
---

# Kanban Board and Column Policies

The Kanban board shows all of the team's work by state. Each column is a step in the flow. Each column has a work-in-progress limit (WIP limit), the maximum number of cards it can hold, and a policy: the condition for a card to enter or leave that column.

The board is only useful when it is kept up to date. If it does not match reality, it misleads more than it helps.

## When to use it

- When the team starts using Kanban, to see where work currently sits.
- When work piles up at one step and the team needs to understand why.
- When the team changes its flow, for example by adding a review step, to update the matching columns and policies.

## Board structure template

```
| To do | In progress | Waiting for review | Testing | Done |
|-------|-------------|--------------------|---------|------|
| Limit: none | Limit: 3 | Limit: 2 | Limit: 2 | No limit |
```

Adjust the column names and limits to the team's real flow. Fewer columns are easier to follow.

## Column policy template

Each column needs a short paragraph that answers two questions: when does a card enter this column, and when does it leave.

```
Column: ___
WIP limit: ___
A card enters when: ___
A card leaves when: ___
Who moves the card: ___
Maximum waiting time we aim for: ___
```

## Worked example

```
Column: Waiting for review
WIP limit: 2
A card enters when: The developer has opened a pull request and the local tests pass
A card leaves when: At least one reviewer has approved it, or the requested changes have been made
Who moves the card: The first reviewer free that day
Maximum waiting time we aim for: Under one working day
```

## How to read the board

- **A full column with cards not moving**: there is a bottleneck in the next column. Find out what is blocking it.
- **An empty column with cards in the previous one**: the work is stuck waiting for someone or something outside the team.
- **A card that stays in one column for a long time**: measure the waiting time. If it is unusually long, improve the policy or the limit.
- **Many cards in Done that nobody reviews**: the team is not measuring the flow, so it cannot learn from it.

## Cumulative flow diagram

Besides the board, review the cumulative flow diagram regularly, for example every week. Each colored band is a column. If one band keeps thickening over time, that column is accumulating work. This is an early sign of a bottleneck, often visible before the team feels it.

## Signs the board is healthy

- People update the board when something changes, not at the end of the week.
- WIP limits are respected. When a column is full, the team stops starting new work and helps clear that column first.
- Column policies are written down and reviewed when they stop fitting the flow.

## Common mistakes

- WIP limits are set so high that they never have any effect.
- The board has only "In progress" and "Done", so waiting work cannot be seen.
- Cards have no clear owner, so nobody takes responsibility for moving them.
- Policies are not written down, so each person applies them differently and cards move arbitrarily.

## Links

- The Kanban method: [Kanban](../index.md)
- The shared condition for done: [Definition of Done](../../../frameworks/agile/artifacts/definition-of-done.md)