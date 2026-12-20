---
title: Waterfall
type: method
family: sequential
domain: software-delivery
period: 1970
order: 1
tags: [sdlc, sequential, plan-driven]
---

# Waterfall

## Background

Software in the early 1970s was often a large system, ordered under contract and delivered once. Patches after release were rarely possible, so mistakes found after delivery were very costly. Teams needed a disciplined way of working. The model is often associated with a 1970 paper by Winston Royce, although the term "waterfall" was popularised later.

## Problem it solves

Building first and figuring things out later makes large systems hard to control. People usually discover they have misunderstood the requirements only after most of the system has already been written.

## Core principles

- Divide the work into stages: requirements, design (architecture, then detail), implementation, testing, deployment, and maintenance.
- Each stage ends with a documented output and a review. The next stage starts only after the output is approved.
- Design moves from the overall picture down to detail. Testing moves the other way, from small modules up to the whole system (see [V-Model](../v-model/index.md)).

## Artifacts

- Software requirements specification (SRS)
- Architecture and detailed design documents
- Test plan and test cases
- Acceptance sign-off

Templates for these artifacts will be placed in `templates/` later.

## When to use it

- Requirements are stable and clear from the start, and unlikely to change.
- There are fixed legal or contractual constraints on scope.
- Changes after release are very expensive, for example embedded systems or software tied to manufactured hardware.

## When not to use it

- The product needs to learn from real users, because people often only know what they want once they see a product.
- Requirements are vague, or the market changes quickly.

## Example from a real project

An internal tax calculation system must follow government regulations that are already fixed. The requirements can be agreed early, and testing against the legal text is mandatory. Waterfall fits here because the scope is unlikely to change.

By contrast, if a newly opened coffee shop wants a booking app, the real needs will only show up after a few weeks of trial use. Waterfall would force the team to rework much of the work.

## Limits and what comes next

When requirements change midway, almost every stage has to be redone, and delays and costs rise sharply. This led to iterative models and [Prototyping](../prototyping/index.md), and later to [Agile](../../frameworks/agile/index.md), where change is treated as normal.

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-1.