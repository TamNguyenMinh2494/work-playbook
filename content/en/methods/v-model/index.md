---
title: V-Model
type: method
family: sequential
domain: software-delivery
period: 1980s
order: 3
tags: [sdlc, sequential, testing]
---

# V-Model

## Background

The V-Model is a way of presenting Waterfall that stresses that each design stage has a matching testing stage. In practice it is widely used on projects with strict testing requirements.

## Problem it solves

With plain Waterfall, testing is often planned late and begins only after the code is written. People find it hard to know how each layer of design will be checked.

## Core principles

- The left branch goes down through the specification and design stages, from requirements to detailed design.
- The right branch goes up through testing, from module testing to system testing and acceptance.
- Each layer on the left has a matching layer on the right: requirements are checked by acceptance testing, architecture design by integration testing, and detailed design by unit testing.
- Test cases are written as soon as the matching design document exists, not at the end.

## Artifacts

- Specification documents at each layer on the left
- Test plans and test cases at each layer on the right, written in parallel with the specifications
- A traceability matrix linking requirements to test cases

## When to use it

- The system must show that every requirement has been tested, for example medical, financial, or aviation software.
- The testing team works alongside the design team and needs clear information from an early stage.

## When not to use it

- Small teams whose requirements change constantly and who have no need for strict traceability. The traceability matrix then costs more effort than it returns.

## Example from a real project

An automated trading bot. Risk-management requirements, such as a maximum loss per day, are mapped to unit test cases for the risk module, integration tests for the path from signal to order, and system tests using backtests on historical data. Every rule can be traced to a specific test.

## Limits and what comes next

The V-Model is still a sequential model. It makes testing better planned, but it does not solve the problem of changing requirements. That is why iterative models such as [Iterative](../iterative/index.md) and [Agile](../../frameworks/agile/index.md) appeared, with testing built into every cycle from the start.

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-1(1), Figure 4-6.