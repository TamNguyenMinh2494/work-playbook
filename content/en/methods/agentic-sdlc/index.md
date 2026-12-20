---
title: Agentic SDLC (AI-native)
type: method
family: ai
domain: software-delivery
period: 2025
order: 13
tags: [ai, agents, spec-driven, review, dora-ai]
status: emerging
---

# Agentic SDLC (AI-native)

> **Status:** emerging. This is an approach that is being tested and debated, and there is no shared standard yet. What follows summarises what has been clearly observed, and marks where the content is still a matter of opinion.

## Background

From around 2023, AI assistance for writing code, such as suggestions and generated snippets on request, became common. By 2025, tools began moving toward agents: instead of suggesting one line at a time, an agent receives a goal, breaks it into steps, runs commands, reads test results, and corrects itself. This changes where humans sit in the development life cycle.

## Problem it solves

Writing code faster does not automatically mean delivering correct and stable software. As the volume of change grows, review, testing, and clear specification become the bottlenecks. The 2025 DORA report from Google, based on a survey of nearly 5,000 technology professionals, found that AI is now widely used (about 90%) and is linked to higher delivery throughput, but also to more instability in systems. Most users report higher productivity, yet around 30% still have little or no trust in the code AI produces.

## Core principles

These principles are commonly discussed in the emerging approach:

- **The specification is the main input.** Instead of writing code, the person writes a goal, constraints, and acceptance criteria clear enough for an agent to check its result against. A weak specification produces wrong code with confidence.
- **Plan before doing.** The agent, or the person, lays out the steps first, and a human approves the plan before code is written, especially for large changes.
- **Tests are the feedback mechanism.** The agent reads test results and corrects itself. The quality of the tests therefore determines the quality of the output, so tests should be written or approved by people.
- **Review by outcome and by risk.** When too many lines change to read every one, the reviewer focuses on behaviour, edge cases, sensitive parts (security, data, money), and places where the agent appears to drift.
- **Continuous integration is a precondition.** DORA 2025 shows that AI amplifies an organisation's existing strengths and weaknesses. Teams with CI/CD, disciplined review, and loosely coupled architecture benefit most. Teams with tightly coupled systems and slow processes benefit little.

## Artifacts

- A specification (spec) with acceptance criteria and constraints that must not be violated
- A plan of steps, written by the agent or the person, which can be approved before execution
- An automated test suite, which tells the agent whether it is right or wrong
- A review checklist emphasising sensitive areas and common failure points
- Decision notes explaining why a change was accepted or rejected

## When to use it

- The team already has automated tests and CI/CD, so the agent's results can be verified quickly.
- The work can be described by a clear goal and checked objectively, for example transforming data, writing more tests, refactoring, or adding a feature with a written specification.
- The people involved are experienced enough to judge code, since review remains the responsibility of humans.

## When not to use it

- No automated tests. The agent will report success without anything to check it against.
- Work that involves business or ethical decisions, or depends on context that a specification cannot capture.
- Sensitive systems (money, personal data, safety) without a knowledgeable human reviewer. The agent does not bear responsibility for the consequences.
- Beginners who cannot yet read code. They may accept results that look right but are wrong in substance, and not notice.

## Example from a real project

A trading bot needs a news filter that pauses new orders when a major event happens. The person writes a specification covering the data source, the trigger threshold, the behaviour when data is missing, and the acceptance criterion: the backtest results must not change over periods without events. The agent proposes a three-step plan. The person approves the plan, the agent writes the code and tests, and then runs the backtest. When the first test fails because timezone handling is wrong, the agent corrects it. The parts dealing with capital management and entry conditions are reviewed line by line by the person before merging.

## Limits and what comes next

Current figures on productivity and quality come from surveys and are not yet fully independent measurements, so they should be read with care. The tools and frameworks change quickly, so this entry will need regular updates. As a method, Agentic SDLC inherits principles from [TDD in XP](../xp/index.md), [CI/CD in DevOps](../devops/index.md), and the flow-based measurement thinking in [Lean](../lean/index.md).

---

**References:** DORA (Google Cloud), *State of AI-assisted Software Development 2025* (September 2025); InfoQ, summary article on the DORA 2025 report (2026).