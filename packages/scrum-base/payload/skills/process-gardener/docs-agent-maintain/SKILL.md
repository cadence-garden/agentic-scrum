---
name: docs-agent-maintain
description: Multi-role documentation audit. Process Gardener sends each selected role's documentation-maintenance entry its own card, joins the results, flags cross-role gaps and returns proposals only.
---

# Multi-role documentation audit

Owner: Process Gardener · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Audit the documentation of the roles named in the card: send each role's documentation-maintenance entry its own card, collect every role's result, join them and flag cross-role gaps, and return the proposals to the caller. This Skill does only the multi-role audit. Which roles to audit, when, and after which change belong to the caller. It never invents a default roster, audits a document itself or applies a proposal.

**Executor.** Process Gardener. Each role's audit runs through that role's entry Skill and its owner; the shared procedure docs-role-maintain is executed by Documentation Maintainer.

## Who calls it

Only Process Gardener calls this Skill (preset `docs-agent-maintain-direct-v1`), on a direct request, including a manual request from the project owner recorded as `provenance`. No Flow invokes it.

| Caller and preset | When | What it supplies | Returns to |
| --- | --- | --- | --- |
| Process Gardener, `docs-agent-maintain-direct-v1` | A documentation audit over selected roles, for example after a completed flow, or a manual request | Selected roles (or a confirmed enabled-role registry), each role's registry, interval, optional context, scope, bounds | The immediate caller, or the project owner for a manual request |

## Inputs and prerequisites

One filled [ticket.md](ticket.md): `roles` (explicit role ids, or a confirmed enabled-role registry with revision; no default roster), `role_registries` (per role: role manifest and maintained-document registry with revisions), `review_interval`, optional `context`, `requested_scope` (audit only, and a report destination if any), `provenance`, `return_destination`, and finite `bounds` with budget, attempt cap, fallback owner, `role_deadline` (finite response time per role step) and optional `parallel_cap` (1–5, default 1). An empty `roles` field makes the card incomplete.

## Procedure

1. **Validate input integrity, and nothing else.** Each named role exists in the installed environment and has a documentation-maintenance entry Skill, resolved from the consumer's installed packages (the entry Skill's manifest and its `ticket.md` card), not from the table below; its registry is readable at the given revision; no duplicates. An invalid role returns untouched as `invalid_input:<reason>` (`unknown_role`, `no_entry_skill`, `registry_unreadable`, `duplicate`); the valid roles continue. If no role is valid, no role card is sent and the run returns `blocked` with reason `no_valid_role`. A repeated card with the same request ID reuses the saved outcome and sends nothing again.
2. **Send each role its own card.** For each admitted role, fill that role entry's card with the role's registry, interval, optional context and its share of the bounds, using preset `docs-agent-role-step-v1` (Product Owner: `docs-agent-po-v1`), and send card + inputs to the receiving owner. The entry fixes its role and has docs-role-maintain run on card by Documentation Maintainer; the result comes back unchanged. Never more than `bounds.parallel_cap` role steps run at once.
3. **Check completeness.** Every sent role returns an explicit result (`complete`, `partial`, `blocked` or `invalid_input`); silence is never a result: a role that has not answered within `bounds.role_deadline` is recorded as `missing_response`.
4. **Join and flag.** Combine the per-role results and flag cross-role gaps: a document no role maintains, two roles claiming one document, requirements slices without an owner.
5. **Return proposals only.** Return the joined report to the caller. If the card names a report destination, the report comment is written through Publisher; when no verified Publisher route is bound, nothing is written, the report is returned inline and `report_ref` stays null with the gap named. Applying any proposal is a separate decision by each document's content owner.

```mermaid
flowchart TD
  A["Process Gardener receives the maintenance card: roles, registries, interval"] --> B{"Input integrity per role?"}
  B -->|Invalid| X["Return the role untouched: invalid_input with reason"]
  B -->|No valid role| Y["blocked: no_valid_role; no card sent"]
  B -->|Valid| C["Fill the role entry's card; send to its owner"]
  C --> D["Entry runs docs-role-maintain through Documentation Maintainer"]
  D --> E{"Answered within role_deadline?"}
  E -->|No| M["Record missing_response; role stays open"]
  E -->|Yes| F["Join results; flag cross-role gaps"]
  M --> F
  F --> G["Return the joined report; nothing applied"]
```

Entries known at this revision, for reference only (the lookup uses the installed packages):

| Role (as the entry fixes it) | Receiving owner → role entry Skill | Card · preset |
| --- | --- | --- |
| `senior-developer` | Senior Developer → dev-docs-maintain | `docs-agent-role-step-v1` |
| `implementation-planner` | Implementation Planner → planner-docs-maintain | `docs-agent-role-step-v1` |
| `frontend-developer` | Frontend Developer → frontend-docs-maintain | `docs-agent-role-step-v1` |
| `backend-developer` | Backend Developer → backend-docs-maintain | `docs-agent-role-step-v1` |
| `fullstack-developer` | Fullstack Developer → fullstack-docs-maintain | `docs-agent-role-step-v1` |
| `technical-reviewer` | Technical Reviewer → reviewer-docs-maintain | `docs-agent-role-step-v1` |
| `qa` | QA → qa-docs-maintain | `docs-agent-role-step-v1` |
| `architect` | Architect → arch-docs-maintain | `docs-agent-role-step-v1` |
| `spike-producer` | Spike Coordinator → spike-docs-maintain | `docs-agent-role-step-v1` |
| `product-owner` | Documentation Maintainer → po-docs-maintain (content owner Product Owner) | `docs-agent-po-v1` |

The table lists the entries of this package and its dependencies; a process package that installs its own role entries adds them the same way, and the lookup always uses the installed packages. An entry that is not installed returns `invalid_input:no_entry_skill`. The assistant-base tool entries docs-role-docs-maintain and research-docs-maintain have no card and no aligned owner yet and return the same way.

## Result / OUT

`role_results[]` (per role: role, entry Skill and card, `complete|partial|blocked|missing_response|invalid_input:<reason>`, and the entry's result exactly as returned), `cross_role_gaps[]` with evidence, `report_ref` (null when the card named no destination or no verified Publisher route is bound), `correlation` (request ID, upstream request ID and the exact Skill, card and role-entry revisions used) and `disposition`: `complete` (every role `complete`), `partial` (some roles returned, others still open) or `blocked` (no role could proceed, including `no_valid_role`), with reason and next owner. Read actions only: no proposal is applied and no document is changed.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Each admitted role (step 2) | That role entry's owner, with the entry's own card, as listed above |
| Report comment, only when the card names a destination and the route is bound (step 5) | Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Process Gardener composes the content |
| Applying an accepted proposal | Not this Skill; each document's content owner decides |

## Stops and recovery

- A missing binding for a role owner keeps that role open with the prepared card; no audit result is produced for it.
- On interruption, keep the results already received and the checkpoint; continue only with the roles of the delivered selection. A duplicate reply reuses the saved disposition and repeats nothing.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | process-gardener |
| compute | drafting |
| Model and effort | Process Gardener's role default for coordination; each role audit resolves its own binding. A run receipt records the settings actually used. |
| Batch | The roles delivered in the card; one card per role; at most `parallel_cap` at once (default 1, at most 5) |
| Ordering | Integrity check → role steps → completeness check → join |
| Effects | Read-only; proposals only. The only write is an optional report comment through Publisher, and only when its route is bound and verified |
| Readiness | Authored contract only; runtime dispatch to each role owner has not been run |

