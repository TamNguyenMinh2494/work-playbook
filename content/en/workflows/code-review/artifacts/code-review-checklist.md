---
title: Code Review Checklist
type: artifact
parent: workflows/code-review
domain: software-delivery
order: 1
tags: [code-review, checklist, quality]
status: draft
---

# Code Review Checklist

This checklist applies to every pull request. The reviewer goes through each group and ticks items off. If an item does not apply, skip it without noting it.

The checklist helps avoid missing common issues. It does not replace reading and understanding the code.

## Checklist

**Matches the requirement**
- [ ] The change does what the pull request and its backlog item describe
- [ ] No behavior has been added that nobody asked for
- [ ] Edge cases are handled: empty values, largest values, negative values, missing data

**Testing**
- [ ] Tests exist for the new logic
- [ ] Tests check the actual behavior, not just that the code runs
- [ ] Existing tests still pass, and none were changed to pass when the code is wrong

**Security and data**
- [ ] No API keys, passwords, or tokens are hardcoded
- [ ] Input from users is validated before use
- [ ] Personal data is not written to logs or sent anywhere it does not need to go
- [ ] Parts involving money or important figures were read line by line

**Clarity and maintainability**
- [ ] Names of variables, functions, and files describe what they do
- [ ] No commented-out code is left without explanation
- [ ] Complex logic has a note explaining why, not only what

**Error handling and operations**
- [ ] Errors are handled explicitly, not silently swallowed
- [ ] Logs are enough to investigate an incident, without sensitive information
- [ ] There is a way to roll back if the change causes problems in production

**Scope and dependencies**
- [ ] The change does not spread into unrelated parts
- [ ] New libraries or services have a clear reason
- [ ] No temporary files, personal configuration, or experimental code is committed with it

**Documentation**
- [ ] If behavior changed, the related documentation was updated

## How to record a review

Each comment should have one of three levels:

- **Must change**: a defect, a security risk, or a broken requirement. Do not merge until fixed.
- **Consider changing**: an improvement with a reason, not blocking the merge.
- **Note**: shared for learning, not requesting a change.

## Record template

```
Pull request: ___
Reviewer: ___
Date: ___

Result: Approved / Approved with conditions / Rejected

Must change:
- ___

Consider changing:
- ___

Notes:
- ___
```

## Worked example

```
Pull request: Fix the promotional price calculation
Result: Approved with conditions

Must change:
- The price function does not handle a negative quantity when input is wrong. Add a check and a test for this case.

Consider changing:
- Move the rounding rule into its own function so it can be tested separately.

Notes:
- The table-driven test style is very clear. Reuse it for other pricing rules.
```

## Common mistakes in review

- Commenting only on naming and formatting while missing logic errors.
- Approving quickly because the author is experienced.
- Requesting changes without explaining why.
- Approving a very large pull request without asking the author to split it.

## Links

- The review workflow: [Code review through pull requests](../index.md)
- The checklist for agent-generated code: [Review checklist for agent-generated code](../../../methods/agentic-sdlc/artifacts/review-checklist.md)