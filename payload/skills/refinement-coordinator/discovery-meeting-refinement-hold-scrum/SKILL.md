---
name: discovery-meeting-refinement-hold-scrum
description: Scrum profile child of the Core Refinement Skill; refines the one to five issues delivered on the shared Refinement ticket with the Scrum context, question routing and exit values, inheriting the base procedure, IN and OUT unchanged.
actor: refinement-coordinator
status: active
---

Issue: `discovery-meeting-refinement-hold-scrum` · Owner: Refinement Coordinator · Ticket: Refinement · Ticket contracts

# Refinement skill · Scrum

## Purpose

Refine the issues a caller hands over, in the Scrum profile. This child Skill holds
only the Scrum profile values. Everything else (the integrity check, Dev → QA →
Product Owner order, the completeness rule, status writes, IN and OUT) comes from the
base Skill `discovery-meeting-refinement-hold (skills/refinement-coordinator/discovery-meeting-refinement-hold)`
and is not repeated here. **It only refines:** the caller already formed, filtered
and ordered the issue set; nothing here selects or picks up extra work.

**Executor.** Refinement Coordinator
runs the base procedure with the values below. The
Product Owner
keeps final product acceptance.

## Scrum profile values

| Profile setting | Scrum value |
| --- | --- |
| `process_profile` | `Scrum` |
| Context | The selected sprint and the Scrum backlog |
| Question routing | Under `discovery-open-questions-route`: name the respondent and the nearest suitable calendar occurrence; keep the alternatives and verified agenda links |
| Exit | What follows Product Owner's decision stands in the [refinement policy](cadence-resource:@cadence-garden/scrum-core:docs/scrum/tasks/refinement.md#what-follows-product-owners-decision). The planning label is the completion state here; no stage is written. Scrum's [routing](../../../docs/scrum/additions/backlog-curator.md#scrum-routing) (in place of Route Issues) then applies the declared labels: `process/ready-for-planning` for eligible items; open questions are filed as question cards and get no label (only the top Gardener requests `process/needs-attention`). A decomposed Epic stays in place. An incomplete item keeps its checkpoint |

**Scrum contribution expectations** (retained profile behavior; the contributors
still work under their own Core Skills and tickets):

- Dev comment leads with the plain-language result (the user-facing change, or the
  operational or developer result), then a short handoff naming the approach,
  design feasibility, constraints, gaps and a functional Story estimate.
- QA comment covers scenarios, testability and the questions that still matter.
- The Product Owner summary lists the deduplicated open questions from Dev, QA and
  Product Owner, or says explicitly that there are none. Only a confirmed functional
  User Story carries a valid estimate.

## IN

Same as the base Skill `discovery-meeting-refinement-hold`, with `process_profile` = `Scrum`. The issue set is
one to five issues delivered by the caller; this profile cannot widen it. Exact
fields: the [ticket](ticket.md), which points to the shared contract Refinement · Ticket contracts.

## Owner handoffs

| Action | Receiving owner → Skill | Contract | When |
| --- | --- | --- | --- |
| Contribution facilitation and contributor handoffs | Refinement Coordinator → `discovery-po-meeting-refinement-facilitate`, then the owner-handoff table of `discovery-meeting-refinement-hold` | Refinement contribution coordination · Ticket contracts, Dev refinement contribution · Ticket contracts, QA refinement contribution · Ticket contracts, PO refinement resolution · Ticket contracts | As in the base procedure |
| Every write (comments, Story Points, Attention, Refinement statuses) | Publisher | [Patterns 13](https://github.com/ufleming/cadence-patterns/blob/main/patterns/13-write-through-the-publisher.md): the Coordinator composes, Publisher writes and returns receipts | As in the base procedure |

Architect stays disabled in refinement.

## Workflow

```mermaid
flowchart TD
  A["Coordinator receives the Refinement · Ticket contracts card, profile Scrum"] --> B{"Profile is Scrum?"}
  B -->|No| X["Return blocked"]
  B -->|Yes| C["Apply Scrum context, routing and exit values"]
  C --> D["Run the base procedure of `discovery-meeting-refinement-hold` unchanged"]
  D --> E["Return the base OUT with the Scrum context kept"]
```

## Steps

1. **Validate** the card and that `process_profile` is `Scrum`; otherwise return
   blocked naming the field.
2. **Apply the profile values** above (context, question routing, exit).
3. **Run the base procedure** of `discovery-meeting-refinement-hold` unchanged, including its completeness
   rule: every invited contributor returns `contributed`, `not_applicable` with a
   reason, or `blocked`; silence keeps the item `incomplete`.
4. **Return** the base OUT to the caller with the Scrum context kept.

## OUT

Same as `discovery-meeting-refinement-hold`: one result per delivered issue (contributor dispositions, Product
Owner decision, open questions with routed respondents, QA scenarios, estimate
or null with reason, status write and checkpoint), with the Scrum context preserved.

## Stops and recovery

- Profile mismatch: the whole call returns blocked; nothing is written.
- All other stops, retries and replays follow the base Skill.

## Callers

| Caller | Preset (owned by the caller) |
| --- | --- |
| Flow [Refine Backlog · Scrum](../../flows/refine-backlog-scrum/SKILL.md) | `refinement.flow.172.entry.v1` with initiator Refine Backlog · Scrum and profile `Scrum`; return to the Flow checkpoint |
| Refinement Coordinator (direct request) | *Refine selected work · direct request* with profile `Scrum` |
| Manual request through the Gardener | Not a separate kind: an Assistant (for example Refinement Coordinator) forms the set, becomes the initiator and records the request as provenance |

## Metadata · compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Refinement Coordinator; model and effort as in `discovery-meeting-refinement-hold` |
| Batch | One to five issues per call, as delivered |
| Readiness | Active. Runtime adoption by the Coordinator is not yet verified |

