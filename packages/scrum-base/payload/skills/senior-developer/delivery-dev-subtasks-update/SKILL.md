---
name: delivery-dev-subtasks-update
description: Save one accepted engineering-plan task as a Dev Task (or apply one explicitly targeted edit) by composing it for Publisher, then read it back and verify scope, criteria, relation, owner, state and targets; a mechanical helper of Senior Developer that decides nothing about scope.
---

# Persist engineering plan

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Put one task of an already accepted plan on the tracker exactly as accepted, and prove it. The caller supplies the content, the record identity, the metadata and the authority; this helper composes the Dev Task, hands it to Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) and compares the saved record with the accepted content: In scope, Out of scope, Parent acceptance criteria covered, relation, owner, state and targets. It creates one record, or edits one only on an explicit targeted request; an ordinary rerun skips without writing. It decides no scope, identity, plan, owner or state, moves no parent, runs no QA work and implements nothing.

**Executor.** Senior Developer. It is an internal helper of [Technical Breakdown](../delivery-technical-breakdown/SKILL.md); plans come from [Engineering plan](../delivery-dev-breakdown-plan/SKILL.md).

## Who calls it

Only Senior Developer calls this helper. A manual request goes through the Gardener to Senior Developer and is kept as `provenance`.

| Caller and preset | When | What it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Technical Breakdown](../delivery-technical-breakdown/SKILL.md), `breakdown-record-v1` | Each accepted Dev Task in `persist` mode | Accepted content and digest, record identity or creation discriminator, metadata, Publisher route; upstream request | The checkpoint, which then posts the parent comment |
| Senior Developer, `breakdown-record-v1` or direct (presets) | An explicit work-record operation, for example inside Story delivery, or a manual one | One record, accepted content, authority, immediate return | The requester, through Senior Developer |

## Inputs and prerequisites

One filled [ticket.md](ticket.md) (card). Required: `record`, `content`, `metadata`, `authority`, `publisher_binding`, `prior_effects`, return destination and provenance. An incomplete card is returned unexecuted with the reason. The composed Task is a native sub-issue of the Story; its Issue Type and System follow the selected profile's board field standards.

## Procedure

1. **Check.** Confirm the Publisher route and bindings, an exact record identity or an authorized creation discriminator with dedupe key, the accepted content with its digest, and complete guard evidence (identity, ownership, eligible state). Anything missing returns `blocked`.
2. **Reconcile.** Read all matching records and saved receipts. An incomplete read never proves absence. A matching record is reused, not duplicated; without targeted edit authority the call ends `reused` or `skipped` with no write. Never take over a record owned by someone else and never reset its state to get past a guard.
3. **Write.** Compose the Task (title `Dev: <name>`, accepted body, relation, owner, initial state) or the targeted edit, writing only accepted fields under the confirmed authority, and hand it to Publisher. Keep the returned identity before anything else.
4. **Read back.** Compare the saved body, every target and each declared field with the accepted content. Anything missing or altered makes the handoff incomplete and the outcome `partial`.
5. **Return** the record link and the readback through the OUT. An uncertain effect is settled by complete reads before any retry.

```mermaid
flowchart TD
  A["Senior Developer receives card"] --> B{"Identity, content and guards complete?"}
  B -->|No| X["blocked: missing input"]
  B -->|Yes| C{"Matching record exists?"}
  C -->|"Yes, no edit authority"| K["reused / skipped, no write"]
  C -->|"No, or targeted edit"| D["Compose Task; Publisher writes accepted fields"]
  D --> E["Read back content, targets and metadata"]
  K --> Z["Return link and receipt"]
  E --> Z
```

## Result / OUT

`outcome` = `created`, `reused`, `skipped`, `partial`, `blocked` or `failed`; `record_link` (actual URL and identity); `readback`; `uncertain_effects` with reconciliation evidence. No link is invented and a prepared Task is never reported as saved.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Every create or edit and its readback | Publisher; a missing binding returns `blocked`, never a simulated write |
| Scope, plan, owner or state questions | Back to the caller; this helper decides none of them |

## Stops and recovery

- Missing identity, content, authority, binding or bounds stop this record only.
- Never create a duplicate; reconcile uncertain writes through complete reads before a retry.
- A duplicate request returns the saved disposition and repeats no write.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | mechanical |
| Batch | One record per call |
| Budget | Finite bounds, permitted effects, attempt cap and fallback owner come from the ticket; unset values block the work |
| Readiness | Authored contract only; the pinned Assistant Base source still names a work-record adapter instead of Publisher; no evaluation of this revision |

