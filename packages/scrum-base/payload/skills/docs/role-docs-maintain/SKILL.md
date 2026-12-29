---
name: role-docs-maintain
description: "Audit the documents one scrum-base role owns through the shared docs-role-maintain procedure: the card names the role, Documentation Maintainer runs the audit, and the proposals return untouched to the caller. The ten per-role IDs (backend-docs-maintain, po-docs-maintain, …) are aliases of this Skill with the role fixed."
---

# Role documentation maintenance

Ticket: [ticket.md](ticket.md) · Executor: Documentation Maintainer

Standard: Skill · Issue standard

## Purpose

Have the documents owned by one role checked from that role's point of view, without a private copy of the audit procedure per role. This Skill takes `role` as its one parameter, fills the card of the canonical docs-role-maintain and has Documentation Maintainer run it. The audit, its checks and its result format belong to that Skill. Checks that only matter for one role live in that role's manifest under `documentation.audit_extras`, never in this file. Which roles to audit, and when, is the caller's decision.

## Role aliases

Each old per-role ID stays a capability of this package. It resolves to this body with `role` fixed, and its actor is the Assistant that receives the card. A receiver other than Documentation Maintainer forwards the card in step 2; Documentation Maintainer runs the audit itself.

| Alias | `role` | Receiver |
| --- | --- | --- |
| `arch-docs-maintain` | `architect` | Architect |
| `backend-docs-maintain` | `backend-developer` | Backend Developer |
| `dev-docs-maintain` | `senior-developer` | Senior Developer |
| `frontend-docs-maintain` | `frontend-developer` | Frontend Developer |
| `fullstack-docs-maintain` | `fullstack-developer` | Fullstack Developer |
| `planner-docs-maintain` | `implementation-planner` | Implementation Planner |
| `po-docs-maintain` | `product-owner` | Documentation Maintainer (content owner: Product Owner) |
| `qa-docs-maintain` | `qa` | QA |
| `reviewer-docs-maintain` | `technical-reviewer` | Technical Reviewer |
| `spike-docs-maintain` | `spike-coordinator` | Spike Coordinator |

## Who calls it

| Caller and preset | When | What it supplies | Returns to |
| --- | --- | --- | --- |
| A composing process's documentation audit, preset `docs-agent-role-step-v1` (registered by that process) | An audit over selected roles includes this one | Role registry, review interval, optional completed-flow context | That audit run |
| The receiving role, preset `<alias>-direct-v1` | A direct request, including a manual one routed by the Gardener and recorded as `provenance` | Registry, interval or change context, provenance | The requester, immediately |

## Inputs

One filled [ticket.md](ticket.md): `role` (fixed by the alias, or one of the roles above), `role_registry` (manifest and maintained-document registry with revisions), `review_interval` or `change_context`, optional `context`, the manifest's `documentation.audit_extras`, finite bounds with a fallback owner, `return_destination` and `provenance`.

## Procedure

1. **Check the card only.** The card is complete, `role` is one of the roles above and matches the alias when one was called, no other run holds the same request, and the registry can be read. Otherwise return `invalid_input:<reason>` (`wrong_role`, `registry_unreadable`, `claimed`) or `blocked` with the missing fields, and forward nothing.
2. **Run the canonical audit.** Fill the docs-role-maintain card with `role`, the registry, the interval or change context, the audit extras and the same bounds (handoff preset `<alias>-role-maintain-v1`). A role receiver sends it to Documentation Maintainer naming; Documentation Maintainer executes itself.
3. **Hand back untouched.** Match the reply to the request and return the audit result exactly as received. Partial and blocked results keep the pending owner.

```mermaid
flowchart TD
  A["Card: role, registry, interval or change"] --> B{"Complete, role allowed, registry readable?"}
  B -->|No| X["invalid_input or blocked with reason"]
  B -->|Yes| C["Fill with the role"]
  C --> D["Documentation Maintainer runs"]
  D --> Z["Return the audit result unchanged"]
```

## Result

`complete`, `partial`, `blocked` or `failed`, as reported by the maintenance Skill, with `audited_entries[]`, `proposed_changes[]` by document, `flagged_rows[]` and `forward_ref`. Nothing is applied here. A later edit is a separate request through Publisher, decided by the role's content owner.

## Stops

- No binding to Documentation Maintainer: `blocked` with the prepared card.
- A retry keeps the request identity; a duplicate reply reuses the saved disposition.

## Metadata

| Setting | Value |
| --- | --- |
| compute | mechanical |
| Batch | One role per card |
| Budget | From the card; the same bounds pass |

## Checks

- Positive: "audit the Backend Developer's documents" routes to `backend-docs-maintain`, which resolves to this body with `role = backend-developer`.
- Exclusion: "apply the proposed documentation change" does not route here; it is a Publisher write decided by the content owner.

