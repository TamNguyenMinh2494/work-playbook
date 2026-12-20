---
title: Scrum
type: method
family: agile
domain: software-delivery
period: 1995
order: 8
tags: [agile, scrum, sprint, roles, events]
---

# Scrum

## Background

Ken Schwaber and Jeff Sutherland developed Scrum in the early 1990s, and presented it formally in 1995 at the OOPSLA conference. It grew from the observation that a fully defined process, where every step is planned in advance, is often not enough for software development, which carries a lot of uncertainty. Scrum relies instead on empiricism: build, inspect, then adapt.

## Problem it solves

Teams have many ideas but no clear order of priority. Changes that come up midway have no defined place to go. And there is no regular moment for the team to look at how it works.

## Core principles

Scrum has three roles, five events, and three artifacts.

**Roles.** The Product Owner decides the order of the work. The Scrum Master helps the team apply Scrum correctly and removes obstacles. The Developers do the work, and they are not only programmers.

**Events.** The Sprint is a fixed time-box (usually 1 to 4 weeks) in which the team creates a usable increment. Sprint Planning chooses the work for the sprint. The Daily Scrum is a short daily meeting to synchronise progress. The Sprint Review shows results to stakeholders. The Sprint Retrospective is where the team looks at how it worked and chooses an improvement.

**Artifacts.** The Product Backlog is the ordered list of work. The Sprint Backlog is the work selected for the current sprint. The Increment is the sum of completed items that meet the Definition of Done.

## Artifacts

- A Product Backlog, especially items with clear acceptance criteria
- The Sprint Backlog and a progress board for the sprint
- A Definition of Done
- Retrospective notes with at least one improvement chosen

## When to use it

- The product can be split into small pieces, and someone who represents the customer has real authority over priorities.
- The team can work together every day.
- The team needs a steady rhythm that newcomers can follow.

## When not to use it

- The work is mostly support and incident handling that cannot be split into sprints.
- There is no real Product Owner, and priority decisions are held at a higher level with no one accountable for them.
- The team treats Scrum as a list of rituals to perform, rather than a tool for learning and improving.

## Example from a real project

A small team builds an internal tool for the sales department. The Product Owner is the sales manager, who ranks features by revenue impact. A two-week sprint has the goal "sales reporting by region". In a Daily Scrum, a developer reports being blocked because the old API does not yet return data. The Scrum Master raises it, and the team adjusts the Sprint Backlog the same day. At the Retrospective, the team decides to prepare sample data for tests, so the next sprint depends less on the legacy system.

## Limits and what comes next

Scrum can become mechanical. When teams only go through the motions, real improvement does not happen. Scrum also suits work with a steady rhythm less well, and teams with irregular work often move to [Kanban](../kanban/index.md). Scrum does not say how code should be written, so teams often combine it with [XP](../xp/index.md).

---

**References:** Schwaber & Sutherland, *The Scrum Guide* (2020 edition), licensed under CC BY-SA 4.0.