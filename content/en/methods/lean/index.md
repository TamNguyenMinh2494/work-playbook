---
title: Lean
type: method
family: flow
domain: software-delivery
period: 2003
order: 10
tags: [lean, waste, value-stream, flow]
---

# Lean

## Background

Lean originates from the Toyota Production System (TPS), developed after the Second World War. In 1990, James Womack, Daniel Jones, and Daniel Roos published *The Machine That Changed the World*, which brought this thinking to Western companies. In 1996, Womack and Jones systematised the principles further in *Lean Thinking*.

In software development, Mary and Tom Poppendieck brought these principles in from 2003, in *Lean Software Development*. The 2003 date is the one used to order entries in this repo. The origin in manufacturing is recorded here so readers can see the full line of development.

## Problem it solves

Much software work takes time without creating value for the user: documents nobody reads, features nobody uses, approvals that are not needed, and rework caused by misunderstood requirements. These losses often go unnoticed because they are treated as normal.

## Core principles

Lean starts by defining value from the customer's point of view, then removes whatever does not contribute to that value. In software development, the main principles include:

- **Eliminate waste**: recognise forms of waste such as partly done work, unnecessary features, waiting, and defects that cause rework.
- **Amplify learning**: prefer small experiments that teach quickly over large upfront commitments.
- **Decide as late as responsibly possible**: keep options open until there is enough information, without delaying so long that work slows down.
- **Deliver as fast as possible**: shorten the cycle from idea to user, so feedback arrives sooner.
- **Respect people**: involve the people who do the work in improving how it is done.
- **Build quality in**: find defects at their source rather than relying on inspection at the end.

## Artifacts

- A value stream map showing the steps work goes through and how long each step takes
- A list of the forms of waste the team has identified
- Small experiments with a stated hypothesis and clear criteria for judging the result
- Measurements of waiting time between steps

## When to use it

- The team wants to shorten the time from idea to user.
- There are many approval or handover steps, and waiting makes up most of the cycle.
- The organisation wants one shared lens for judging every method, not just a single method.

## When not to use it

- Using it as a checklist of tools to apply mechanically. Lean is a way of judging value, not a procedure.
- Measuring waste with figures that are easy to count but misleading, such as lines of code or hours worked, so that the team optimises for the number instead of the outcome.
- The organisation is not ready for team members to take part in changing the process.

## Example from a real project

A team building a new feature for an ordering app finds that every interface change must pass three approval steps, each taking about a week. The value stream map shows that actual work takes less than a fifth of the cycle. The team keeps the most important approval, removes the other two, and replaces them with a short daily review.

## Limits and what comes next

Lean tells a team where to look, but not exactly what to do. For that reason it is usually paired with specific methods: [Kanban](../kanban/index.md) to manage flow, and [DevOps](../devops/index.md) to shorten the deployment cycle. Its principles also underpin how measurement is done in [Agile](../../frameworks/agile/index.md) teams.

---

**References:** James P. Womack, Daniel T. Jones & Daniel Roos, *The Machine That Changed the World* (1990); James P. Womack & Daniel T. Jones, *Lean Thinking* (1996); Mary & Tom Poppendieck, *Lean Software Development* (2003).