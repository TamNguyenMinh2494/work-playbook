---
title: Review Checklist for Agent-Generated Code
type: artifact
parent: methods/agentic-sdlc
domain: software-delivery
order: 1
tags: [agentic, review, checklist, quality]
status: draft
---

# Review Checklist for Agent-Generated Code

This checklist keeps only the items specific to code produced by an agent. The items that apply to any code review are in the [Code review checklist](../../../workflows/code-review/artifacts/code-review-checklist.md). When reviewing agent-generated code, use both.

The reason for separate items: agents fail in ways people do not. An agent may change a test so it passes, drift from the specification while looking plausible, or confidently explain a wrong decision.

## When to use it

- When an agent has written or changed a significant part of the change.
- For large changes, read the sensitive parts directly, not just rely on the checklist.

## Agent-specific checklist

**Against the specification**
- [ ] The specification and acceptance criteria were written before the agent started
- [ ] The agent did not add features outside the specification
- [ ] Assumptions the agent made are recorded, and the owner has confirmed them

**Tests**
- [ ] No test was changed to pass when the code was wrong. If a test changed, there is a clear reason
- [ ] Tests check real behavior, not only that a function returns some value
- [ ] Tests were confirmed as matching the specification by a person, not only written and checked by the agent

**Decisions made by the agent**
- [ ] Important decisions (choice of library, data structure, error handling) are recorded with their reasons
- [ ] The reviewer understands and accepts each decision, not just that the code runs

**Scope of change**
- [ ] The change does not spread into parts outside the specification
- [ ] If the change is too large to read in full, the reviewer asked for it to be split before reviewing

**Sensitive parts**
- [ ] Logic involving money, trading decisions, or important financial figures was read line by line
- [ ] Safety conditions (stop thresholds, risk limits) were not dropped or loosened by the agent

## Review record template

```
Change: ___
Reviewer: ___
Date: ___

Read directly: ___ (list the files or functions)
Result: Approved / Approved with conditions / Rejected
Required changes before merge:
- ___

Questions to send back to the agent:
- ___
```

## Worked example

```
Change: Add a filter that pauses orders during major news events for the trading bot
Reviewer: ___
Date: 2026-12-10

Read directly: the threshold check, the function that decides whether to open an order, the news source configuration
Result: Approved with conditions
Required changes before merge:
- When the news source returns no data, the filter treats it as no event and allows orders. It must pause orders and write a log entry instead.

Questions to send back to the agent:
- Why was UTC chosen to compare event times? Does it need to match the trading session time?
```

## Common mistakes

- Accepting a test that was changed to pass, without asking why.
- Trusting that the code is correct because the agent explained that it is.
- Merging a large change in one go, so the reviewer can no longer focus.

## Links

- The Agentic SDLC method: [Agentic SDLC](../index.md)
- The general checklist: [Code review checklist](../../../workflows/code-review/artifacts/code-review-checklist.md)
- The review process: [Code review through pull requests](../../../workflows/code-review/index.md)