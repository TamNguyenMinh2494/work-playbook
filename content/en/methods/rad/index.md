---
title: RAD (Rapid Application Development)
type: method
family: iterative-rapid
domain: software-delivery
period: 1990s
order: 5
tags: [sdlc, rapid, small-team, tooling]
---

# RAD (Rapid Application Development)

## Background

RAD emerged when development tools, such as high-level languages, interface builders, and database systems, became powerful enough for a small team to do work that once needed a large one. The original aim was development by a few people, with easier communication with users. James Martin popularised the approach through his 1991 book.

## Problem it solves

In the traditional model, users are almost absent until a product exists. The gap between what they want and what the team understands is often large, and long cycles mean the gap is never closed in time.

## Core principles

A small team works in short time frames with tools that speed up development. Users take part from the beginning, usually in working sessions where they confirm each screen and each process. Documentation is cut to a minimum, and interface components and data models are reused to save time.

## Artifacts

- A working prototype, updated in sessions with users
- Business process lists confirmed by users
- A shared library of interface components and data models
- Short decision notes in place of a long specification

## When to use it

- Business requirements are fairly clear, the system is medium-sized, and it can be split into parts that take a few weeks each.
- The team is small, has suitable tools, and users are willing to spend time taking part.

## When not to use it

- Systems with strict performance, security, or integration needs with several legacy systems. Most of the time will go on those constraints.
- Users who cannot take part regularly.

## Example from a real project

An internal tool for warehouse staff to record stock in and out. A team of two builds the screens and the database in a few weeks, while the warehouse supervisor walks through each step with them. Details such as receiving goods in batches or printing slips are adjusted during the session, rather than waiting for a specification document.

## Limits and what comes next

RAD depends heavily on its tools and the team's skills. As the system grows, keeping documentation minimal can make maintenance and handover difficult. The idea of a steady rhythm and regular user involvement was later developed further in [Agile](../../frameworks/agile/index.md).

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-1(4).