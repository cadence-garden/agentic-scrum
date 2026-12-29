---
name: discovery-backlog-spike-refinement
description: Coordinate the bounded investigation of the Spikes delivered in one Refine Spikes ticket; Spike Coordinator gathers context-ordered Designer, QA and Senior Developer contributions and any selected source lookups into one research record, hands the decision package to Product Owner for the Resolution, and keeps a proof of concept behind its own human decision.
---

# Refine Spikes · Spike investigation

Owner: Spike Coordinator · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

A Spike exists because a decision cannot be made yet. This Skill gathers what is needed to make it: it keeps one research record per Spike, asks each relevant discipline in the right order, adds a source lookup only where one is needed, and assembles a decision package. Product Owner turns that package into the accepted **Resolution**; a human alone decides whether any proof of concept runs.

It refines what it receives. Which Spikes, in what order and when is the caller's choice (ownership rule); this Skill re-checks input integrity only. It creates no delivery work, does not close the Spike, does not run the Q&A session and never starts Promotion. Planned Skill Investigate Spike stays planned and is not activated by this Skill.

**Executor.** Spike Coordinator coordinates and synthesizes. Product Owner keeps every final product decision and Resolution acceptance; Spike Coordinator never accepts a Resolution on its behalf.

## Who calls it

The caller fills the card and sends it to Spike Coordinator; nobody runs this Skill around its owner.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Flow [Refine Spikes](../../flows/refine-spikes/SKILL.md), directly or through exactly one installed profile variant, with the Flow's caller-owned preset | A manual or configured pass picked an eligible Spike from its queue | The same Flow checkpoint |
| Spike Coordinator, *Refine Spikes* direct-request preset | An explicit bounded request for named Spikes; no queue claim | The requester, with upstream correlation kept |
| Product Owner, through Spike Coordinator | Product Owner never calls this Skill itself; its request reaches Spike Coordinator either through Flow or as a Spike Coordinator direct request | Product Owner, through the Spike Coordinator checkpoint |

A manual request reaches an Assistant through the Gardener and is recorded as provenance, not as another initiator kind. Research helpers and downstream Flows that link here are not callers.

## Requirements

**Card.** Refine Spikes · Ticket contracts (local summary [ticket.md](ticket.md)). Fill it, attach each Spike with its source evidence and any existing research record, and send card and inputs to Spike Coordinator. An incomplete card comes back unexecuted with the reason.

### IN

| Field | Required content |
| --- | --- |
| `spike` | Reference and current input revision, the decision the Spike must unlock, linked Notes or equivalent source passages with locators, known facts, affected domains |
| `research` | The existing logical research record (or null), earlier contributions, child research Tasks and the contribution IDs already consumed; an unreadable record is a gap, not an absence |
| `routes` | Resolved profile; `context` functional or infrastructure; `functionalUI` and `designRelevant` flags; accountable domain owners; Designer, QA, Dev and source-research bindings with their order (the QA binding only when the profile enables QA's Spike contribution); selected source branches (may be empty) |
| `authority` | Approved research scope, permitted record destinations and effects, finite bounds, and a `pocDecision` that is null unless a human chose an exact experiment for this Spike revision |
| Envelope | Identity, invocation, scope, bounds and return groups of Request; return through Callback |

Integrity check only: each Spike exists, is readable and open, is not held by another run, and the batch stays within five Spikes. Anything else is the caller's concern.

## Procedure

1. **Admit and recover.** Validate the card against the actual current Spike, question and input revisions, the selected profile, source scope, earlier research, comments, child Tasks and human constraints. Reconcile existing claims and any uncertain earlier effect before new work. Failures return `invalid_input:<reason>` with the Spike untouched. A completed, unchanged investigation is reported from its record with no new write.
2. **Fix one research record.** Reuse a readable current document, the Spike's comments or a child research Task's comments, keeping human edits and the original identity. If a child research Task is the chosen record and none exists, Spike Coordinator fills the *Optional research Task creation* preset for Backlog Curator, which runs [Create authorized issue](../../backlog-curator/po-backlog-delegate-publisher-issue-create/SKILL.md) (ticket, `request_kind: research-task`) with the Senior Developer's research objective. No milestone, delivery split or implicit Chore. If no create capability is bound, Publisher returns the prepared payload and the gap; a writable existing Spike record is the alternative.
3. **Ask the disciplines in order.** Each contribution is a role/case request on the Refine Spikes contribution extension, carrying the bounded question, predecessor contribution IDs and digests, exact read-only scope and a return to this checkpoint:

   | Context | Order |
   | --- | --- |
   | Functional with UI | Designer → QA (if the profile enables it) → Senior Developer → Product Owner |
   | Functional, no design impact | Designer's evidenced applicability answer where invited, then QA (if the profile enables it) → Senior Developer → Product Owner |
   | Infrastructure | Senior Developer leads the comparison of approaches; QA (if the profile enables it) adds requirements, risks, data, environment and one-time and ongoing test costs before any human choice; relevant Designer constraints come before the assessment they affect |

   Designer returns checked screens, components and constraints (no full design work); QA returns independently sourced expectations, testability and cost assumptions; Senior Developer returns inspected scope, real alternatives or a justified single path, and the remaining uncertainty. None of these grants implementation, Ship, Breakdown or PoC authority.

   **QA is optional and profile-controlled.** QA's Spike contribution is requested only when the resolved profile's `routes` enable it. When the profile leaves it off (for example a profile where QA only writes the refinement comment), QA is not asked, its absence is recorded as `not-applicable` with the profile as the basis, and the join does not wait for it.
4. **Add source lookups only when needed.** Spike Coordinator fills its own source presets (source research presets) and sends each to its owner, returning to this same checkpoint:

   | Branch | Owner → Skill | Ticket |
   | --- | --- | --- |
   | Backlog | Backlog Researcher → [discovery-po-spike-backlog-research](../../backlog-researcher/discovery-po-spike-backlog-research/SKILL.md) | — |
   | Documentation | Meeting Documentation Researcher → [discovery-po-spike-documentation-research](../../research/discovery-po-spike-documentation-research/SKILL.md) | — |
   | History | Meeting History Researcher → [discovery-po-spike-history-research](../../research/discovery-po-spike-history-research/SKILL.md) | — |
   | Communications | Meeting Communications Researcher → [discovery-po-spike-communications-research](../../research/discovery-po-spike-communications-research/SKILL.md) | — |

   There is no mandatory fan-out to all four, no meeting or Notes-interval prerequisite, and a lookup never replaces a discipline contribution. PO Researcher may coordinate a composite request by delegating to those owners and relaying their attributed results; it never runs their Skills. Communications runs only with an explicit chat or email assignment; the combined mode stays blocked until a verified binding keeps the Spike identity through the merge.
5. **Domain questions.** Under area routing, each affected domain gets one bounded question (Spike and question reference, needed information, known facts, evidence) to its accountable owner. The owner answers with evidence or keeps the point open; Spike Coordinator keeps every answer attributed and never invents agreement. The selected profile declares whether a human meeting or the domain route is the default.
6. **Account and assemble.** At admission, reuse and final join check matching Spike, run, input revision and branch, checked scope and consumed predecessors. Keep `included`, evidenced `not-applicable`, searched `no-match`, `unavailable`, `blocked`, cancelled and missing response distinct; a missing response never fills a join, and code alone is not the source of expected behaviour. Spike Coordinator composes the record content and the short readiness review and hands every write to Publisher.
7. **Product Owner decision package.** Spike Coordinator sends Product Owner the exact Spike, input revision and question, the attributed findings, options, recommendation and uncertainty, open questions with their answering owners, and any proposed action scope. Product Owner returns an accepted Resolution (findings and decision, contribution and answer links, actual approvals, exact agreed actions: per issue its type, scope, destination, parent and dependencies; per document its destination and create or update intent; an empty list is valid) or pending, clarify, defer or stop with the answering owner.
8. **Human choice and optional PoC.** The human chooses: accept without PoC, run a specified test, clarify, defer or stop. Only an exact human-selected experiment, matched to this Spike revision, goes to Senior Developer for Human-selected proof of concept, with approach, scope, environment, data, permitted actions, QA observations, digest and finite budget bound together. A changed payload needs a new decision. Success, failure or inconclusive evidence goes back to human review; a failed or inconclusive result authorizes no fallback and no delivery.
9. **Return.** Return the OUT below. Research completion and an accepted Resolution are reported separately. Q&A (Answer Questions) and Promotion ([Promote Spikes](../../flows/promote-spikes/SKILL.md)) are separate invocations with their own tickets and authority; no callback starts them.

```mermaid
flowchart TD
  A["Spike Coordinator admits the Spike refinement card and recovers the record"] --> B{"Inputs, authority and bounds resolved?"}
  B -- No --> X["blocked or partial: gap, owner, checkpoint"]
  B -- Yes --> C["Designer / QA / Senior Developer in context order"]
  B -. "research Task chosen" .-> T["Backlog Curator via Publisher"]
  T --> C
  C -. "lookup needed" .-> S["Source researchers-255"]
  S --> D
  C --> D{"Required contributions evidenced?"}
  D -- No --> X
  D -- Yes --> E["Coordinator assembles; Product Owner decides the Resolution"]
  E --> F{"Human selects an exact PoC?"}
  F -- Yes --> G["Senior Developer; evidence back to human review"]
  G --> E
  F -- "No / accept / defer / stop" --> R["Return OUT or safe checkpoint"]
```

### Research record outline

One logical record per Spike, holding: the question, source Spike, context and decision needed; a sources table (locator, revision or checked scope, availability); one attributed section per contribution, headed **Role (Area)**, with assigned question, evidence links, finding, implications and open points; the current conclusion; open questions, each naming its recommended respondent by tracker tag only, never with a role label. Record the publishing account apart from the contributing role and its originating session or request; a relayed contribution names its source and never impersonates a stakeholder. The readiness review on the Spike links the record and states recommendation, the human decision or `pending`, one row per discipline outcome and the next step. A PoC entry records the decision source, setup, observations, evidence, outcome and limitations.

The same naming holds for the readiness review, the decision package, the accepted Resolution and every return text others read: name people by their looked-up tracker handle only (`@handle`), never with a role label such as `(Product Owner)`, `, Product Owner` or `lead Product Owner @handle`; a role may stay only in internal routing fields. "Accepted by" names the accepting person by handle, for example `**Accepted by** @handle`, never `Name (product owner)`.

## Effects and completion

### OUT

| Field | Content |
| --- | --- |
| `outcome` | `accepted`, `partial`, `blocked`, `failed`, `cancelled` or `invalid_input:<reason>`, with correlation and exact input and contract revisions |
| `findings` | The one linked research record and revision, attributed Role (Area) contributions with source revisions, applicability decisions, missing responses and gaps |
| `questions` | Stable question IDs, evidence, respondent and originating return; unanswered or conflicting points stay open |
| `decision` | Product Owner synthesis and recommendation, the actual human decision or the pending reason, and a PoC result only if one was authorized and observed |
| `handoff` | Accepted Resolution permalink and exact actions only when Product Owner actually accepted it; otherwise checkpoint, next owner and wake condition |

Every write (record, contribution comments, readiness review) is composed by Spike Coordinator and executed by Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Spike Coordinator never writes to a tool directly. The candidate `Spike Refinement / Done` disposition is returned only when the declared research criteria are met; the stage itself changes only when a separately authorized board stage adapter of the binding writes it and returns a read-back. Without that adapter the transition stays unverified. The selected profile's return routing, not this Skill, decides whether the Spike goes on to `Questions / Ready` or, after an accepted Resolution, `Spike Promotion / Ready`.

## Recovery

- On re-entry, read the actual record, comments, children and human edits first; reuse matching receipts and invalidate only descendants of changed evidence.
- Reconcile an uncertain write before any retry; retry an unresolved authorized effect at most once within the bound, then return the exact blocker.
- A failed read is not an absence; a missing binding blocks only its own branch and the rest of the evidence and checkpoint are kept.
- On interruption, record the open questions and their owners for later routing; when a service call fails, record its actual error for the service owner.
- Never overwrite changed human text; reconcile it.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | spike-coordinator |
| compute | judgment |
| Batch | At most five Spikes per invocation |
| Bounds | Positive finite time, turn, token or operation budget per invocation, plus branch and wait caps; one shared budget covers child work; no recursive escalation |
| Retry | One reconciled retry of an unresolved authorized effect; stricter role caps apply |
| Readiness | Authored contract only. Observed runtime is unknown until real receipts exist; the stage adapter, Reader acquisition sites, the research Task create binding and combined communications mode are open bindings |

