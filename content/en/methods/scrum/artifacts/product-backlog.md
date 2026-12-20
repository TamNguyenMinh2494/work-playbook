---
title: Product Backlog
type: artifact
parent: methods/scrum
domain: software-delivery
order: 1
tags: [scrum, backlog, prioritization]
status: draft
---

# Product Backlog

The Product Backlog is the ordered list of everything the product needs. Items at the top are the next to be done and are described in the most detail. Items at the bottom are vague and may change a lot.

The Product Owner is accountable for the backlog. Developers can propose new items and estimate effort.

## When to use it

- At the start of a Scrum product, to collect every idea in one place.
- Before each Sprint Planning, to choose work for the next sprint.
- When a new request arrives, to compare it with existing work before adding it.

## Structure of a backlog item

Each item should have these fields:

| Field | Meaning | Note |
|---|---|---|
| ID | Identifier that does not change | For example PB-012 |
| Title | Short description of one specific piece of work | Start with a verb, for example "Let customers choose a booking time" |
| User story | Who needs what and why | Format: "As a [role], I want [action], so that [outcome]" |
| Acceptance criteria | Conditions under which the item counts as correct | Three to five lines, checkable by observation |
| Estimate | Relative effort | Use relative units such as story points, not hours |
| Priority | Position in the list | Only one order; no two items share priority 1 |
| Status | Not started, in progress, done | Update when it changes |

## Template

```
ID: PB-___
Title: ___

User story:
As a ___, I want ___, so that ___.

Acceptance criteria:
- [ ] ___
- [ ] ___
- [ ] ___

Estimate: ___ points
Priority: ___
Status: Not started / In progress / Done
Notes: ___
```

## Ordering rules

1. The highest-priority item must be clear enough to start in the next sprint.
2. Items in the middle must be clarified before they enter a sprint.
3. Items at the bottom can stay vague, but must be reviewed regularly.
4. No item should remain unclear for more than two sprints. Clarify it or remove it.

## Worked example

```
ID: PB-012
Title: Let customers choose a booking time

User story:
As a customer, I want to see the free time slots for the day, so that I can pick a time that fits my schedule.

Acceptance criteria:
- [ ] Time slots from 10:00 to 21:00 are shown, each 30 minutes long
- [ ] Booked slots appear faded and cannot be selected
- [ ] Selecting a slot moves the customer to the contact details step

Estimate: 5 points
Priority: 3
Status: Not started
Notes: The owner wants to see free tables per floor, tracked in PB-018.
```

## Signs of a healthy backlog

- The top of the backlog has items detailed enough to start immediately.
- Every item has acceptance criteria, not just a title.
- The order changes when new information arrives, and people understand why.
- Older items are reviewed or removed, not forgotten.

## Common mistakes

- The backlog is a long list of ideas that nobody is responsible for ordering.
- Items are written as technical tasks ("refactor module X") without saying what users gain. If the technical work is needed, state which goal it serves.
- Acceptance criteria are vague, such as "the design looks good", and cannot be checked.
- A high-priority item stays unclear, so the sprint drags on.

## Links

- How the backlog is used in a sprint: [Scrum](../index.md)
- Shared definition of done: [Definition of Done](../../../frameworks/agile/artifacts/definition-of-done.md)