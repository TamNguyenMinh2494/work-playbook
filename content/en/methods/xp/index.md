---
title: XP (Extreme Programming)
type: method
family: agile
domain: software-delivery
period: 1996
order: 9
tags: [agile, xp, tdd, pair-programming, refactoring, engineering-practices]
---

# XP (Extreme Programming)

## Background

XP was developed by Kent Beck and colleagues in the late 1990s, on a project where requirements changed constantly. Unlike Scrum, which focuses on how work is organised, XP focuses on how code is written and tested day to day, since that is where a team has the most control over change.

## Problem it solves

Code becomes harder to change as requirements shift. Bugs are found only at the final integration. And designs often become too complex for requirements that have not yet arrived.

## Core principles

XP is a set of engineering practices that work together. The source describes four main practices:

- **Test-driven development (TDD)**: write the test first, then write the code that makes it pass. Testing first clarifies the requirement and keeps the design simple.
- **Pair programming**: two people work on one task at one machine. One writes, the other checks and advises, and they swap roles. Code review happens continuously, not at the end.
- **Refactoring**: improve the internal structure of code without changing its external behaviour. This is done regularly, not postponed until the code is a mess.
- **Simple design and continuous feedback**: build only what the current requirements need, and integrate often so problems surface early.

What the four practices share is fast feedback: tests show within seconds whether code is right, pairing catches problems immediately, and refactoring keeps the code readable so the next change is not slowed down.

## Artifacts

- An automated test suite, run frequently
- Small, frequent commits and continuous integration history
- User stories with acceptance criteria for each one
- Naming conventions and code structure agreed by the whole team

## When to use it

- Requirements change often and the system must stay easy to change.
- The team has at least a few people who can pair and are willing to share code.
- A meaningful automated test suite can be built from the start.

## When not to use it

- A team with no experience of writing tests and no time to learn. TDD done badly takes time and returns little.
- Systems whose business logic is hard to test automatically, such as some complex graphical interfaces or hardware-dependent systems.
- No culture of review and sharing, which turns pair programming into a formality.

## Example from a real project

A trading bot is adding a risk-management module. Following TDD, a developer first writes a test saying "do not open a new position when the daily loss exceeds the threshold". The test fails, then code is written until it passes. When a new rule is added, the team refactors the risk calculation function to separate reading data from making decisions. The existing tests ensure behaviour does not change during the restructuring.

## Limits and what comes next

XP demands high technical discipline and a considerable upfront investment of time. It does not prescribe how work is organised over time, so it is often combined with [Scrum](../scrum/index.md). For teams working on continuous flow without sprints, the same practices still apply within [Kanban](../kanban/index.md).

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-2 (XP and related practices). The original reference is Kent Beck, *Extreme Programming Explained* (1999).