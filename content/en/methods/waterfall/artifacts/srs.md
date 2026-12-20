---
title: Software Requirements Specification (SRS)
type: artifact
parent: methods/waterfall
domain: software-delivery
order: 1
tags: [waterfall, requirements, specification, srs]
status: draft
---

# Software Requirements Specification (SRS)

The Software Requirements Specification (SRS) is a document describing everything the system must do, and the constraints it must respect. In Waterfall, the SRS is the input to design. If the SRS is wrong or incomplete, every later stage is affected.

This template is a reduced version, suitable for small and medium projects. If an organization has its own documentation rules, follow those, and use this template to check what might have been missed.

## When to use it

- When requirements must be agreed before design, for example under a fixed-scope contract.
- When the system has legal or regulatory constraints that must be checked.
- When several parties need one shared understanding of scope before work starts.

## Template

```
1. Introduction
1.1 Purpose of this document: ___
1.2 System scope: ___ (what is in and out of scope)
1.3 Terms and abbreviations: ___
1.4 Reference documents: ___

2. Overall description
2.1 Business context and goals: ___
2.2 Users and roles: ___
2.3 Operating environment: ___
2.4 Assumptions: ___
2.5 Dependencies on other systems: ___

3. Functional requirements
Each requirement has a code that never changes.
| Code | Description | Role | Priority | Test criterion |
|---|---|---|---|---|
| REQ-001 | ___ | ___ | High / Medium / Low | ___ |

4. Non-functional requirements
| Code | Type | Description | How it is measured |
|---|---|---|---|
| NFR-001 | Performance / Security / Availability / Scalability / Other | ___ | ___ |

5. Constraints
- Technical constraints: ___
- Legal or regulatory constraints: ___
- Schedule and budget constraints: ___

6. Interface requirements
- User interface: ___
- Interfaces with other systems: ___

7. Traceability matrix
| Requirement code | Matching design | Matching test |
|---|---|---|
| REQ-001 | ___ | ___ |

8. Approval
| Role | Name | Date | Signature |
|---|---|---|---|
| Customer | ___ | ___ | ___ |
| Project manager | ___ | ___ | ___ |
```

## Worked example (one requirement)

```
Code: REQ-014
Description: The system must let a customer request a refund for an order within 7 days of receiving it.
Role: Customer
Priority: High
Test criteria:
- Order received 6 days ago: refund is allowed
- Order received 8 days ago: refund is not allowed, and the reason is shown
- Order not yet delivered: no refund button is shown
```

## Principles for writing good requirements

1. **One requirement, one idea.** If a sentence joins two behaviors with "and", split it into two requirements.
2. **Checkable.** Each requirement needs a way to confirm it is met. Avoid vague words such as "fast", "beautiful" or "easy to use" unless a number or criterion is attached.
3. **Describe the need, not the solution.** Write "users need to find past orders", not "there must be a green search box".
4. **Codes do not change.** When a requirement is dropped, mark it as dropped rather than deleting the code, to avoid confusion later.

## Signs the SRS is healthy

- Each requirement has a code and a test criterion.
- The traceability matrix links requirements to tests, so no requirement is missed during testing.
- The customer signed off before design began.

## Common mistakes

- The SRS is so long that nobody reads it, so errors are not caught until the work is finished.
- Requirements are vague, and each party understands them differently.
- There is no non-functional section, so the system works correctly but is too slow or insecure.
- The SRS is signed, but not updated when things change, so two versions circulate.

## Links

- The Waterfall method: [Waterfall](../index.md)
- The test-matching model: [V-Model](../../v-model/index.md)
- When requirements change often, consider another approach: [Agile](../../../frameworks/agile/index.md)