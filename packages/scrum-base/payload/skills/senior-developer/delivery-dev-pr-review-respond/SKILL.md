---
name: delivery-dev-pr-review-respond
description: When Peer Review returns a PR, Senior Developer traces each finding to the reviewed revision, corrects or explains it, re-verifies, has Publisher republish the corrected package and thread replies, and returns the new head with per-finding dispositions to the reviewer.
---

# PR Return response

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Answer one PR Return from Peer Review: for each finding on the reviewed revision, change the code or explain why not, refresh tests and evidence, get the corrected package published, and give the reviewer the new head with a disposition per finding. It does not merge, does not move the PR or story to a QA state and does not decide whether a finding is resolved; the PR stays in review and the reviewer decides. Its contract comes from the PR Return handoff of [Story delivery](../delivery-dev-story-ship/SKILL.md).

**Executor.** Senior Developer. The reviewer never runs this Skill itself.

## Who calls it

Entry kinds are Flow and Assistant only. A manual request reaches Senior Developer through the Gardener and is recorded as `provenance`.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer at the [Story delivery](../delivery-dev-story-ship/SKILL.md) checkpoint, `delivery-pr-return-v1` | Technical Reviewer sends a PR Return from Review the PR (OUT `pr_return`) | PR, reviewed SHA, review URL, inline threads, Test Plan gaps, requested correction, originating Delivery context, reviewer return chat | The reviewer chat under the original request ID |
| Senior Developer directly, `delivery-pr-return-v1` | A direct request to correct a returned PR, including a manual one | The same fields for the PR named in the request | The requester, once |

## Inputs and prerequisites

One filled [ticket.md](ticket.md): `pr`, `source`, `findings[]`, `return`, `publication`, plus `provenance` when manual. A verified Publisher binding for the corrected package is required before any write.

## Procedure

1. **Recover the context.** Find the owning issue, originating Delivery checkpoint, reviewed SHA, review URL, threads and Test Plan gaps. If a request for this review already exists, reconcile it first; a redelivery reuses the saved callback and receipt and repeats nothing.
2. **Correct.** Fill the card of [Implement scoped change](../delivery-dev-story-implement/SKILL.md) (preset `delivery-implement-v1`, context `review-response`) for the findings that need a change. A finding left as is gets a written explanation; one that needs an owner's choice is marked `needs_decision`.
3. **Re-verify.** Fill the card of [Pre-publication verification](../delivery-dev-pr-verify/SKILL.md) (preset `delivery-verify-v1`) with the refreshed Test Plan for the corrected revision. A product failure loops back to step 2.
4. **Commit, then request push and republish.** Commit locally. Compose publication requests for the `branch.push` of the verified commit to the PR branch (never force), the corrected package (updated description and Test Plan comment under the PR template, each screenshot at its `{{media:<id>}}` marker) and one `comment` reply per review thread, and send them with preset `pr-return-republish-v1` to Publisher. On the callback, check the hosted PR at the new head.
5. **Return.** Send the reviewer a filled Callback under the original request ID with the new head, dispositions and evidence links; that callback lets review resume at the corrected head. Record the new head at the Story delivery checkpoint.

```mermaid
flowchart TD
  A["Receive the PR Return card"] --> B{"Request for this review already handled?"}
  B -->|Yes| R["Reuse the saved callback and receipt"]
  B -->|No| C["Recover issue, Delivery context, findings"]
  C --> D["Correct via Implement scoped change"]
  D --> E["Re-verify via Pre-publication verification"]
  E -->|"Product failure"| D
  E -->|Passed| F["Commit locally; Publisher pushes, republishes and replies"]
  F --> Z["Callback to the reviewer with new head and dispositions"]
```

## Result / OUT

`accepted`, `partial`, `blocked` or `failed`, with the updated head SHA and its verification result, a disposition per finding (`addressed`, `explained` or `needs_decision`) with evidence, the refreshed Test Plan and evidence links, Publisher's receipts and the filled callback to the reviewer.

## Handoffs to other owners

| Situation | Goes to | Contract and preset |
| --- | --- | --- |
| Corrected package and review-thread replies | Publisher → publication-execute (context `development-ship`) | `pr-return-republish-v1` |
| New head for re-review | Technical Reviewer | Callback under the original request |
| A finding that needs a product or scope decision | Product Owner through the Delivery caller | Marked `needs_decision` in the OUT |

## Stops and recovery

- A missing Publisher binding, unclear finding or unset limit blocks only the dependent step; nothing is posted without Publisher and no reply link is invented.
- Reconcile the existing request, commit and receipts before any retry; a redelivered PR Return gets the saved callback.
- A head that moved since review is reported to the reviewer with the observed SHA; work continues only on the current head.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | implementation |
| Batch | One returned PR per call |
| Budget | Supplied by the ticket; unset limits block dispatch |
| Readiness | catalog status planned; no pinned evaluation of this revision. PR Return evidence from a Story delivery comment used an isolated Git fixture without production publication and does not qualify this revision. |

