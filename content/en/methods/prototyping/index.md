---
title: Prototyping
type: method
family: iterative-experimental
domain: software-delivery
period: 1980s
order: 2
tags: [sdlc, prototyping, requirements, user-feedback]
---

# Prototyping

## Background

When requirements are hard to describe in writing, users often can only picture a system once they see something running. Prototyping emerged to build a quick trial version that users can handle and comment on before the team commits to the full system.

## Problem it solves

In Waterfall, users see the product only after many stages have passed. By then, misunderstandings about requirements are already built into the design and code, and fixing them is expensive.

## Core principles

The team builds a temporary prototype in a short time. Users test and evaluate it, and the specification is finalised gradually through repeated changes. After confirmation there are two paths:
- Discard the prototype and build a new system from the agreed specification.
- Extend the prototype by adding functions until it becomes the production system.

The second path saves effort, but it can lead to a system built in a hurry, lacking a solid design foundation, unless it is controlled.

## Artifacts

- A working prototype or interface mock-up
- Feedback records from users after each trial round
- A requirements list updated after each round
- For the extend-the-prototype path, an architecture design document written once the prototype is stable

## When to use it

- The initial requirements are vague, and users find it hard to describe what they want in words.
- The system centres on an interactive interface, such as an ordering app or an internal tool for staff.
- The system is small or medium-sized, so a prototype can be built quickly.

## When not to use it

- Large systems with many interconnected components. A prototype can easily be pushed into production without a design strong enough to support it.
- Fixed and hard-to-change schedules, because each trial round can take an unpredictable amount of time.

## Example from a real project

An app for booking tables at a coffee shop. Instead of writing a long specification, the team builds a prototype with a time-selection screen and a confirmation screen, and lets the shop owner try it for a few days. Through this, they discover that customers want to see which tables are free on each floor, a requirement nobody mentioned in the first meeting.

## Limits and what comes next

Prototyping is good at clarifying requirements, but it does not by itself guarantee technical quality. When a large system needs requirements clarified together with risk management, teams move to [Spiral](../spiral/index.md). When they need to deliver working functions to real users in parts, they move on to [Iterative](../iterative/index.md).

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-1(2).