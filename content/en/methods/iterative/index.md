---
title: Iterative (Incremental and Evolutionary)
type: method
family: iterative
domain: software-delivery
period: 1990s
order: 6
tags: [sdlc, iterative, incremental, evolutionary]
---

# Iterative

## Background

When software becomes too large to build in one pass, and requirements change faster than the Waterfall cycle allows, teams need to deliver products sooner and more often. Iterative is the umbrella term for approaches that repeat design, development, and testing several times.

## Problem it solves

Building the whole system in one go means users wait a long time before they can use anything. If there is a design problem, it only shows up when it is too late to fix cheaply.

## Core principles

Iterative has two main directions, which should be kept apart.

**Incremental (growing by function).** The software is divided into several independent functions. Each function is developed, tested, and released separately. After each release the system has one more part, and the earlier parts stay as they are.

**Evolutionary (growing through improvement).** The team starts with a version of limited scope, then keeps adding improvements over several rounds. Unlike Incremental, parts already built may be rewritten when requirements change.

Spiral is often treated as a special case of Iterative, with a risk-assessment step in each turn.

## Artifacts

- A list of functions and the order of release
- Design documents updated across the rounds
- Releases with clear version numbers
- Notes on what changed between rounds

## When to use it

- A large system needs part of it in use early.
- Users can use individual parts independently and give feedback on them.
- Choose Incremental when the functions depend little on one another. Choose Evolutionary when the team knows the general direction but not the final details.

## When not to use it

- Functions that depend closely on one another, so that releasing parts separately has no meaning for users.
- No regression testing mechanism, because each new round may break earlier parts without anyone noticing.

## Example from a real project

An ordering app for a small shop. Incremental: round 1 is ordering and cash payment, round 2 adds bank transfer, round 3 adds inventory management. Each round goes into real use, and existing functions are not rewritten. Evolutionary: if the shop owner is not sure whether inventory management is needed, the team starts with a simple ordering screen and improves it based on feedback.

## Limits and what comes next

Iterative requires discipline in regression testing and version control, or quality declines with each round. When rounds shorten to a few weeks and are tied to fixed events, teams move toward [Agile](../../frameworks/agile/index.md) and [Scrum](../scrum/index.md). For the relationship with Prototyping and Spiral, see [Prototyping](../prototyping/index.md) and [Spiral](../spiral/index.md).

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-1(6).