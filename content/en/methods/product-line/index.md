---
title: Software product line
type: method
family: reuse
domain: software-delivery
period: 1990s
order: 7
tags: [sdlc, reuse, product-family, core-assets]
---

# Software product line

## Background

Many software companies build products that are similar to one another: a shared platform for many customers, or several versions of the same application. If each product is built from scratch, effort is repeated and quality is hard to keep consistent. Software product line emerged to exploit these shared features in a systematic way.

## Problem it solves

Each new product rebuilds parts that already exist, which takes time and repeats old mistakes. When a bug is fixed in one place, the fix is not applied consistently to the other products.

## Core principles

The team analyses the whole group of software to be built and separates it into two kinds of parts: those that can be shared and those that differ between products. The shared parts are developed as core assets, reused for every product in the line. The differing parts are developed for each product separately, on top of that shared base.

This requires a larger upfront investment to design for reuse, but it saves considerable effort as the number of products grows.

## Artifacts

- A feature model showing which parts are common and which vary between products
- A core asset repository: architecture, components, shared test suites
- A process for creating a product from the core assets
- Customisation guides for each product

## When to use it

- The company builds several products with clear common features.
- It has enough time and resources to invest in a shared platform before recouping the cost.

## When not to use it

- There is only one product, or the products differ so much that there is little meaningful common ground.
- Each customer's requirements change so much that the shared platform cannot keep its role.

## Example from a real project

A company builds software for several retail chains. The inventory, payment, and reporting modules are common to all. The brand-specific interface, promotion rules, and integration with each chain's accounting system are the variable parts. When a new customer arrives, the team assembles the common core and customises only the variable parts, rather than starting again.

## Limits and what comes next

Product line requires very tight configuration and version management. If a core asset is changed without control, the error spreads to every product. Reuse at a smaller scale, such as components and architecture, is discussed in the software reuse section of the [Agile](../../frameworks/agile/index.md) framework and related methods.

---

**References:** IPA / ITSS Vietnam, *FE Textbook Vol.2 – IT Strategy & Management*, Chapter 4, section 2-1-3.