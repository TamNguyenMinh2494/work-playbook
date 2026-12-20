---
title: Spiral
type: method
family: iterative-risk
domain: software-delivery
period: 1988
order: 4
tags: [sdlc, iterative, risk-driven, large-systems]
---

# Spiral

## Background

For large systems, a straight line (Waterfall) or only experimenting with prototypes is not enough. The Spiral model was proposed to combine two things: clarifying requirements through experimentation, and controlling risk in each cycle. It was described by Barry Boehm in 1988.

## Problem it solves

Large projects face technical, staffing, and requirements risks, which only become visible after the team has gone too far. If a system is divided into independent parts without a mechanism for assessing risk, problems are discovered too late.

## Core principles

The system is divided into independent parts, and each part goes through a cycle of design, development, and testing. Each turn of the spiral passes through four steps:
1. Define objectives, alternatives, and constraints.
2. Assess risks, and build a trial to reduce the biggest one.
3. Develop and test the current part to a suitable level.
4. Review the results with the customer and plan the next turn.

Spiral combines Waterfall (each turn has a clear sequence) with Prototyping (for testing risks).

## Artifacts

- A risk register, updated after each turn
- Objectives and constraints for each turn
- A prototype or trial for the high-risk parts
- Customer review notes after each turn

## When to use it

- The system is large and has significant technical risks or unclear requirements.
- Staff are limited, but the system can be divided into parts independent enough to be built one at a time.

## When not to use it

- Small projects. The cost of assessing risk after every turn outweighs the benefit.
- Teams without people experienced enough to identify and assess risk, because then the turns become a formality.

## Example from a real project

An inventory management system for a retail chain, with several modules: goods receiving, stock levels, and sync with stores. In the first turn, the team tests the connection to the old payment system, since that is the biggest risk. If the connection proves unfeasible, the team changes direction before investing in the other modules.

## Limits and what comes next

Spiral requires considerable risk-management skill and high management overhead, so it usually suits only large projects. Many teams later moved to [Iterative](../iterative/index.md) with a simpler way of dividing cycles, and to [Agile](../../frameworks/agile/index.md) with shorter cycles and less documentation.

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-1(3). The original paper is Barry Boehm, "A Spiral Model of Software Development and Enhancement" (1988).