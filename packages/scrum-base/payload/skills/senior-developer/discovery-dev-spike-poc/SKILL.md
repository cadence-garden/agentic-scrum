---
name: discovery-dev-spike-poc
description: Senior Developer runs only the exact proof-of-concept experiment a human selected for a Spike, within its approved scope and finite budget, and returns the raw evidence and limitations to the caller for human review.
---

# Human-selected Spike PoC

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Turn one human decision into one executed experiment and its evidence. A person picked the exact experiment for a Spike; this Skill checks that the decision matches what is about to run, runs only the approved actions inside the approved scope and budget, and hands back what was actually observed. It is an optional internal helper of Spike investigation. A finished run means a validated result for the same experiment returned to the caller; it grants no tracker write, no fallback experiment and no refinement or delivery authority.

**Executor.** Senior Developer. Product Owner records the returned evidence and brings it to human review.

## Who calls it

 The Flow Discovery · Refine Spikes does not call this Skill directly.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Spike Coordinator running Spike investigation, its investigation preset | Only after a human chooses the exact PoC; the preset carries the matching decision, payload and digest, QA observations and bounds | for human review |
| A calling Assistant, including Senior Developer itself, with an explicit bounded request | A direct or manual request (routed by the Gardener and recorded as `provenance`) with the exact human authorization and finite scope | The recorded immediate caller |

A manual entry cannot skip `pocGate`.

## Inputs and prerequisites

One filled [ticket.md](ticket.md): the Spike with its research/input revision; the experiment payload and `experimentDigest`; an attributable `humanDecision` matching that digest; `qaObservations`; a positive finite `budgetMs` and other limits; exact `authority`; request identity, original and immediate caller and callback. The complete experiment names approach, exact scope, environment and data, a nonempty list of permitted actions, the QA observations and a stopping rule. Every required capability and permission must be checked as actually present; a saved or example configuration does not count.

## Procedure

1. **Restore and check identity.** Match the request identity, Spike and input revision, any checkpoint and any saved result; reconcile a duplicate delivery before any effect. Load Senior Developer's `spike-poc` case, the Spike records and the capabilities the experiment needs, and nothing from delivery or breakdown work.
2. **Apply `pocGate` on entry.** It needs `spikeId`, `inputRevision` and a decision from a verified source with `human: true` for the same Spike and revision, of kind `test`, `not-required`, `clarify`, `defer` or `stop`. A `test` decision also carries `experimentDigest` equal to the digest of the experiment. Any change to environment, action, criterion or budget voids the approval and needs a new matching decision.
3. **Follow the human branch.** No decision: wait. `not-required`: return acceptance without a PoC. `clarify`, `defer`, `stop`: return that checkpoint without running anything. Only a matching `test` continues, and only once `capabilitiesReady` is true from real checks.
4. **Run the approved experiment.** Do only the authorized actions, inside the exact scope and the finite budget, and keep raw observations and actual conditions. Stop on cancellation, exhausted budget or a missing capability and keep the partial evidence. No tracker write, no delivery, no alternative test, no automatic fallback.
5. **Apply `pocGate` on exit and return.** The result must name the same Spike, input revision and digest, an outcome of success, failure or inconclusive, the actual conditions, evidence and limitations; anything else is incomplete. Return it to the immediate caller. Claim a human review only after its receipt is verified.

```mermaid
flowchart TD
  A["PoC ticket arrives"] --> B{"Identity, inputs and human decision match?"}
  B -->|No| X["Return waiting or blocked; keep checkpoint"]
  B -->|Yes| C{"Decision kind?"}
  C -->|"not-required, clarify, defer, stop"| Y["Return that branch; nothing runs"]
  C -->|test| D{"Digest, scope, finite budget, real capabilities?"}
  D -->|No| X
  D -->|Yes| E["Run only the approved experiment"]
  E --> F{"Cancelled or budget spent?"}
  F -->|Yes| P["Keep partial evidence; return checkpoint"]
  F -->|No| G["pocGate checks the same-experiment result"]
  G --> H["Return to caller; PO records it for human review"]
```

## Result / OUT

The same Spike, input revision and `experimentDigest`; `outcome` success, failure, inconclusive, or an explicit blocked, cancelled or exhausted; actual conditions, raw evidence, observations and limitations; requested versus observed runtime; partial effects, remaining questions, checkpoint and callback receipt. A missing response never counts as completion, and an inconclusive result stays inconclusive.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Recording the evidence and human review | The immediate caller, then Product Owner |
| A changed experiment or a follow-up test | Back to the human through the caller for a new matching decision |
| Any tracker write | None from this Skill; a later write goes through Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)) under its owner |

## Stops and recovery

- A missing or stale decision, a changed experiment, absent QA observations or an unverified capability returns a specific `blocked` or waiting result before any effect.
- On re-entry restore the same request and checkpoint and reconcile partial effects before any authorized retry; a replay returns the saved matching result.
- An uncertain callback is retried only under its saved callback identity. A failed experiment creates no new authority.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | implementation |
| Batch | One experiment per call |
| Budget | Positive finite time, turn or operation bounds from the ticket; at most one authorized retry after reconciliation |
| Escalation | No automatic model escalation and no extra spend; return the gap to the immediate caller |
| Readiness | Authored contract; native dispatch, capabilities and execution evidence are still runtime gates |

