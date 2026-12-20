---
title: Code Review Through Pull Requests
type: workflow
family: quality
domain: software-delivery
order: 1
tags: [code-review, pull-request, quality, workflow]
status: stable
---

# Code Review Through Pull Requests

Code review is the step where another person reads a change before it is merged into the main branch. This workflow describes each step, from the author opening a pull request to the change being merged.

This workflow is not a working method. It is a specific process for one task, and it can be used under any method: Scrum, Kanban, or working alone.

## Background

When several people change the same system, unwanted changes and defects can slip into the main branch. Code review puts another person's eyes on a change before the defect reaches users. It is also how a team shares knowledge of its system.

## Problem it solves

- Defects are only found after release, when fixing them is expensive.
- One person owns a whole part of the system, so when that person leaves, nobody understands it.
- Changes get merged without anyone reading them, so quality varies between team members.

## Roles

- **Author**: opens the pull request, describes the change, and checks it before asking for review.
- **Reviewer**: reads the change, asks questions, and requests changes or approves.
- **Branch owner**: decides when the author and reviewer do not agree.

## Steps

1. **The author prepares.** Runs the tests locally, rereads the change as a reviewer would, and removes experimental code and temporary files.
2. **The author opens the pull request.** Writes a description covering what the change does, why, how to check it, and any risks. Links to the backlog item or work card.
3. **Automated checks run.** Build and tests run. If they fail, the author fixes them before requesting review.
4. **The reviewer picks up the request.** Review is prioritized for the same day. The target wait time is under one working day.
5. **The reviewer reads the change.** Reads the description first, then the code. Uses the checklist so nothing is missed. Focuses first on behavior and sensitive parts, then on presentation.
6. **The reviewer leaves comments.** Separates "must change" from "consider changing". Each comment gives its reason, not just the problem.
7. **The author responds and updates.** Marks comments as addressed. If the author disagrees, explains why and opens a discussion.
8. **The reviewer approves.** When nothing requiring change remains.
9. **Merge and clean up.** Merge into the main branch, delete the temporary branch, and check the automated results on the main branch.

## Artifacts

- [Code review checklist](artifacts/code-review-checklist.md): a list that helps the reviewer avoid missing common issues.

## When to use it

- Every change merged into the main branch of a system several people work on.
- Changes that affect users, data, or money.

## When not to use it

- Personal experiments that are not merged into the main branch. A self-check is enough there.
- Very small changes covered by complete automated checks. If the team has agreed, such changes may be merged after the author's own review. The agreement must be explicit, not informal.

## Example

A team of four builds a table-booking app. One developer changes the logic for promotional prices. The pull request states the new rule, how to check it using five sample orders, and links to backlog item PB-021. An automated test fails on one rounding case, and the author fixes it before asking for review. The reviewer finds that the logic does not handle negative values and requests a change. After the fix and a new test run, the change is merged the same day.

## Limits

- Code review does not catch every defect. It reduces risk, it does not remove it.
- When a pull request is too large, the reviewer cannot stay focused. Split changes into smaller parts.
- This process needs a culture that does not assign blame. If review becomes a place for criticism, authors will hide changes or avoid review.

## Signs the process is healthy

- Review wait time is usually under one day.
- Most comments are about real defects or real risks, not only style.
- Authors and reviewers both learn something new from the process.

## Links

- Methods that use review: [XP](../../methods/xp/index.md), [Agentic SDLC](../../methods/agentic-sdlc/index.md)
- The shared condition for done: [Definition of Done](../../frameworks/agile/artifacts/definition-of-done.md)

---

**References:** General practice of code review and pull requests in software development; not based on a single specific source.