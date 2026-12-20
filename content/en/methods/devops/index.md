---
title: DevOps and CI/CD
type: method
family: operations
domain: software-delivery
period: 2009
order: 12
tags: [devops, ci-cd, automation, release, observability, dora]
---

# DevOps and CI/CD

## Background

By the late 2000s, many organisations were practising Agile inside development teams, but releasing software into operation was still handled by a separate team with its own processes and goals. In 2009, Patrick Debois and colleagues held the first DevOpsDays conference in Belgium, naming the approach that was emerging: development (Dev) and operations (Ops) working together across the whole life cycle. The terms CI (continuous integration) and CD (continuous delivery or deployment) developed alongside it to put the idea into practice.

## Problem it solves

Software was finished but took months to release, because the operations team had to be waited for, servers were configured by hand, and tests were run manually before go-live. The two teams had conflicting goals: development wanted fast change, operations wanted stability. When an incident happened, nobody had enough information to respond quickly.

## Core principles

DevOps is not a tool. It is a way of organising responsibility and workflow. Its core practices include:

- **Continuous integration (CI)**: every code change is merged into the shared branch frequently, and is built and tested automatically straight after.
- **Continuous delivery (CD)**: every change that passes testing is ready to release. Deployment to production can be automatic or require one approval step, depending on the risk.
- **Infrastructure as code (IaC)**: server and environment configuration is written as files, versioned, and reproducible.
- **Observability**: collecting logs, metrics, and traces so the team knows what the system is doing, not just whether it is still running.
- **Shared responsibility**: the development team also watches the system after release, and the operations team takes part from the design stage.

A widely used set of measures for performance is the four DORA metrics: deployment frequency, lead time for changes, change failure rate, and time to restore service. They are used to measure systems, not to evaluate individuals.

## Artifacts

- A CI/CD pipeline written as configuration files, showing the build, test, and deployment steps
- Automated tests at unit, integration, and regression levels
- Infrastructure-as-code files
- Incident runbooks and rollback procedures
- A dashboard tracking the DORA metrics and system health

## When to use it

- The team releases often, and each release still takes a lot of manual effort.
- There are several environments (development, testing, production) that must match each other.
- The system must be stable while still changing fast, and incidents must be detected early.

## When not to use it

- Products released very rarely, such as once a year, where the investment in automation is hard to recover.
- An organisation that only renames teams or buys tools without changing how responsibility is shared. CI/CD then becomes a slower pipeline.
- No trustworthy automated tests. Automatic deployment without tests simply pushes defects into production faster.

## Example from a real project

A trading bot runs on a VPS. Previously, updating a strategy meant logging in over SSH, copying files, and restarting by hand, and sometimes forgetting a configuration setting. After moving to a pipeline, each push to the main branch runs an automatic backtest, and only if results pass the threshold is the bot deployed to the paper-trading environment. If the bot reports an error after deployment, the pipeline rolls back to the previous version. Enabling live trading still requires a manual approval step.

## Limits and what comes next

DevOps needs investment in infrastructure and skills, and it is often misread as "hire a DevOps person". As the setup grows more complex, many organisations build an internal platform to reduce the load on development teams. The fast-changing side of code and testing is supported by [XP](../xp/index.md) and [Kanban](../kanban/index.md). For AI writing code and its effect on system stability, see [Agentic SDLC](../agentic-sdlc/index.md).

---

**References:** Patrick Debois and colleagues, DevOpsDays (2009); Forsgren, Humble & Kim, *Accelerate* (2018); Google Cloud, *Accelerate State of DevOps* reports (2023–2025).