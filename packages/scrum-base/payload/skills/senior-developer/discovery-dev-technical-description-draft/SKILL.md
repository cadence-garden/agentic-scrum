---
name: discovery-dev-technical-description-draft
description: Drafts, as the Senior Developer, the code-grounded technical description, evidence and verification criteria for one explicit technical improvement request and returns it to Product Owner or Backlog Curator, who submit it; nothing is published here.
---

# Technical description draft

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Make sure a technical Chore, tech-debt item or explicitly technical Story/Epic gets its technical substance from Development, not from the Product Owner. Senior Developer reads the code inside the proposed boundary and writes the description, the evidence behind it, how the change will be verified and which decisions are still open. The Skill only drafts: it never creates an issue, edits code, refactors, opens a pull request or starts delivery or breakdown work. The Product Owner keeps issue creation, classification and the final user approval, and may submit the accepted text but not rewrite its technical content. Which request to draft is the caller's choice.

**Executor.** Senior Developer.

## Who calls it

Only Assistants call this Skill; no Flow calls it directly. A manual request reaches Senior Developer through the Gardener and is recorded as `provenance`.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Product Owner, `po-technical-description-v1` | PO receives an explicit technical improvement request while creating backlog items | — |
| Backlog Curator, `curator-technical-description-v1` | [Create authorized issue](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) returned `invalid_input:dev_contribution_missing` for a same-scope request | which sends a new create request |
| Senior Developer, `technical-description-direct-v1` (published in the Request contract) | A direct request, including a manual one | The requester, immediately |

## Inputs and prerequisites

One filled [ticket.md](ticket.md): `request_text` (the user's explicit request, verbatim), `item_type` (confirmed: technical Chore/Task, tech-debt, or explicitly technical Story/Epic), `target_repository` with base revision, `boundary`, optional `evidence`, finite bounds with fallback owner, `return_destination` and `provenance`.

## Procedure

1. **Check the card only.** The request is explicit and technical, and type, repository and boundary are present. An ordinary Story/Epic, a passing code observation or a Chore label on its own does not qualify. Otherwise return the exact gap: `invalid_input:not_technical`, `repository_missing` or `boundary_missing`.
2. **Record the execution mode.** Without a native Senior Developer binding, report a capability gap. A same-agent role pass is allowed only where runtime policy permits it, and is reported as `portable_role_pass`, never as a dispatched Dev agent.
3. **Load context selectively.** Use the technical-description case and add only the conditional cases the request needs (architecture improvements, code organization, repository knowledge, specialist delegation, UI architecture, UI engineering). For UI scope Senior Developer may take a contribution from Frontend Developer without a separate ticket. Read the role package and existing project additions last.
4. **Inspect the code** in the selected repository, inside the boundary, and keep a reference for every claim.
5. **Draft** the description, verification criteria and remaining decisions with their owners. A confirmed nonfunctional Story gets `estimation_eligibility: none`. A minimal shell the user allowed is not a ready description.
6. **Return** the draft, evidence, criteria, open decisions and execution mode to the caller, ready to travel as the `authorship` Dev contribution of its ticket.

```mermaid
flowchart TD
  A["Card arrives: request, type, repository, boundary"] --> B{"Explicit, technical and complete?"}
  B -->|No| X["Return the exact missing input"]
  B -->|Yes| C["Record execution mode"]
  C --> D["Load the technical-description case and only needed cases"]
  D --> E["Inspect code inside the boundary"]
  E --> F["Draft description, verification criteria, open decisions"]
  F --> Z["Return draft and evidence to the caller"]
```

## Result / OUT

`drafted`, `partial`, `blocked` or `invalid_input:<reason>` with `technical_description`, `evidence_refs[]`, `verification_criteria[]`, `remaining_decisions[]`, `execution_mode` (`native_dev` or `portable_role_pass`, as actually used) and `estimation_eligibility`. No issue, code, pull request or lifecycle change happens.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Creating the issue with the returned text | The caller sends it to Backlog Curator → [Create authorized issue](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md), which writes through Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); never this Skill |
| Classification, priority, user approval | Product Owner |

## Stops and recovery

- Ambiguity returns the precise missing input and drafts nothing.
- The Skill has no side effects; a retry drafts again from the same request and revisions.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | judgment |
| Batch | One request per card |
| Budget | From the ticket: finite bounds, attempt cap, fallback owner |
| Readiness | Authored contract; the native Senior Developer binding is unverified and this revision has no evaluation |

