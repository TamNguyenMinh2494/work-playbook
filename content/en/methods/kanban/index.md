---
title: Kanban
type: method
family: flow
domain: software-delivery
period: 2004
order: 11
tags: [flow, kanban, wip-limit, visualization, lean]
---

# Kanban

## Background

Kanban has its roots in the Toyota Production System (TPS). From around the late 1940s to the early 1950s, engineer Taiichi Ohno developed the use of signal cards to control inventory and production under the principle of "just in time". A card told the previous process when the next process needed more parts, much like a supermarket restocks shelves as they empty.

In software development, David J. Anderson began applying this thinking around 2004, mainly to maintenance and support teams where work arrives continuously and cannot be split into fixed sprints. His book that defined the method was published in 2010.

## Problem it solves

Teams take on too much work at once, so no single item finishes quickly. Urgent requests interrupt work already in progress. And nobody can see where the overall work is stuck, so bottlenecks only become visible once deadlines have already slipped.

## Core principles

Kanban rests on four main principles:

- **Visualise the work**: every item is shown on a board, divided into columns that represent states (for example: To do, In progress, Testing, Done).
- **Limit work in progress (WIP)**: each column has a maximum number of items. When a column is full, the team finishes what it is already doing before pulling in new work.
- **Manage flow**: track how long an item takes from start to finish, and find out why items wait.
- **Improve continuously based on evidence**: make small process changes, measure the results, and keep what works.

Kanban does not define roles or the length of a cycle. A team can keep its existing job titles and meetings.

## Artifacts

- A Kanban board with columns and clearly stated WIP limits
- A cumulative flow diagram showing where work is piling up
- Cycle time and throughput measurements
- Written policies for each column, stating the conditions for an item to move on

## When to use it

- Work arrives continuously and its priority changes, as in customer support, maintenance, or incident handling.
- The team wants to start improving without a major change to the organisation's structure.
- The team already has a process but cannot yet see where the bottlenecks are.

## When not to use it

- The team must commit to sprint goals and fixed delivery dates with a customer. In that case, [Scrum](../scrum/index.md) gives a clearer structure.
- Nobody is responsible for keeping the board and the policies up to date. The board will quickly become outdated and useless.
- WIP limits are set so high that work never has to stop. Kanban then becomes just a waiting list.

## Example from a real project

A team that maintains a sales application receives requests from several departments. The board has the columns Intake, In progress (WIP limit 3), Waiting for review (WIP limit 2), and Done. When the cumulative flow diagram shows items piling up in "Waiting for review", the team realises that reviews depend on one person. They add a second reviewer and write a clearer policy on how long a review may take.

## Limits and what comes next

Kanban does not by itself solve code quality or automate deployment. Teams often combine it with engineering practices from [XP](../xp/index.md) and with the lean principles in [Lean](../lean/index.md). When a team wants to extend automation from writing code to operating it, it moves toward [DevOps](../devops/index.md).

---

**References:** Taiichi Ohno, *Toyota Production System: Beyond Large-Scale Production* (English edition, 1988); David J. Anderson, *Kanban: Successful Evolutionary Change for Your Technology Business* (2010); Kanban Guide (Scrum.org, 2020).