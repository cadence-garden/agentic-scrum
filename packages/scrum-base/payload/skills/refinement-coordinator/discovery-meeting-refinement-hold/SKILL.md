---
name: discovery-meeting-refinement-hold
description: Refine the one to five issues delivered in a filled Refinement ticket. Collect an explicit Dev and QA disposition per issue, let the Product Owner resolve complete sets, write each issue's own Refinement status through Publisher and return one result per issue to the caller.
---

Owner: Refinement Coordinator

# Refinement

Takes the issue set handed over in the [Refinement ticket](ticket.md) and refines
each issue on its own. Every issue ends with every invited contributor's explicit
answer, a Product Owner decision or a named hold, and its own status in the
Refinement stage. **This Skill only refines.** The caller already chose, filtered
and ordered the issues; nothing here selects, schedules or picks up extra work.
Profile child Skills that inherit this procedure supply only the profile values it
needs; they are not extra callers of this Skill.

**Executor.** [Refinement Coordinator](../../../agents/refinement-coordinator/core.md)
 runs this
procedure. The Product Owner
keeps the final product decision. The Coordinator recommends; it never decides for
the Product Owner and never runs another owner's Skill.

## Requirements

**Card:** [Refinement ticket](ticket.md).
The caller fills it, attaches the issues and sends card and issues to the Refinement
Coordinator. A card with a required field missing comes back unexecuted, naming the
field.

**Required fields:** `issue_set` (one to five issues) · `process_profile`
· `return_destination` · `provenance` · `requested_scope` · `acceptance_sources`
· `contribution_bindings`.

## Invocation cases

These are documented cases, not proof of a live dispatch. There are two entry kinds,
Flow and Assistant. Every caller sends the same input: the issue set, the process
profile and where the answer goes. A manual request from the owner travels through
the Gardener to an Assistant, which forms the set, becomes the initiator and records
the request as provenance.

| Caller | When | Who forms the issue set | Preset · return |
| --- | --- | --- | --- |
| Flow Refine Backlog and its installed profile variants | The Flow's trigger or a manual run of the Flow | The Flow's board configuration, at most five per run | `refinement.flow.172.entry.v1` · back to the Flow |
| Refinement Coordinator (owner) | A direct request, including a manual one routed by the Gardener | The Coordinator, from the named issues or a query scoped by the request, at most five | *Refine selected work · direct request* · back to the immediate caller |
| Product Owner | The Product Owner wants chosen items refined | The Product Owner, at most five | `po-refine-request-v1`, delivered to the Coordinator · back |
| A composing process's tree run (its own preset) | The owner asks the profile's owner Assistant to take a tree through Refinement | That owner Assistant; only gates the nodes and splits them into calls of at most five | `tree-stage-refinement-v1` · back to that tree run |

## Procedure

The Coordinator receives the filled card, checks it and runs these steps.

1. **Check input integrity, nothing more.** For each issue: it exists, can be read,
   is open, has a body worth refining and is not claimed by another run; the set has
   no duplicates and no more than five issues. A failing issue goes back untouched as
   `invalid_input:<reason>` (`closed`, `duplicate`, `over_limit`, `no_content`,
   `claimed`); the others go on. No label, board field, order or eligibility rule runs
   here. Each admitted issue is refined separately (separate issues may run in
   parallel and never share a decision). When an issue's own work starts, Publisher
   moves it to `Refinement / In Progress` (an item of a ticket-contract pair has no
   Flow and gets the Status `In Progress` only). This Skill owns every status write of
   the Refinement stage; callers never write them.
   A later round after Questions is admitted despite earlier refinement comments
   only under the [re-refinement contract](../../../docs/scrum/tasks/refinement.md#re-refinement-after-questions); ambiguous history is skipped and reported.
2. **Collect contributions.** Run [contribution facilitation](../discovery-po-meeting-refinement-facilitate/SKILL.md)
   for the admitted issues. The expected contributors are Dev and QA, always. Dev goes
   first, QA second with Dev's contribution as its predecessor. Architect is disabled
   in refinement until the Architect role is described.
3. **Keep the QA scenarios.** QA prepares or refines its scenarios and names missing
   coverage or bindings. Scenarios that do not exist yet are an output to produce, never
   an assumed input.
4. **Check completeness, then resolve.** Compare the expected contributors with the
   answers received. Each must be `contributed` (comment), `not_applicable`
   (with a short reason, for example "nothing for QA to test here") or `blocked` (with
   the missing input). A contributor that stayed silent past the bound is recorded as
   `missing_response`; the issue then stays `incomplete` in Refinement with that
   contributor named, and readiness and acceptance are blocked. Only a complete set
   goes to Product Owner resolution, which returns `accept`, `revise` or `defer`.
   Verify criteria, dependencies, the estimate or the decomposition, and sort open
   questions and readiness. Contributions stay comment-only.
5. **Publish and return.** Prepare every allowed change locally, have Publisher apply
   it and read it back. Per issue: once its decision is recorded and verified it moves
   to `Refinement / Done` (ticket-contract pair items: Status `Done` only). An issue
   held by a missing answer, a `revise` decision or an open question stays in
   `Refinement / In Progress` with the pending contributor or its question cards
   named (see *Open questions at a hold*). This Skill writes no Attention. There is
   no move of the whole set at once. Return the output ticket to the caller.

### Open questions at a hold

Contribution comments (Dev, QA, the facilitation summary) keep their numbered
questions; the Product Owner resolution answers them in this run. Only a question
still open at the hold becomes a card: the Coordinator files one
question card per
question on the Product Owner · Question card
(`po-question-card-v1`), with `sources_checked`, options, recommendation, the held
step and `checkpoint_ref`, and reports a non-terminal `QUESTION_SENT` with its
`request_id`; the request stays open. The checkpoint records `waiting_on_cards[]`.
The issue resumes once from it when every waited card has an answer at any level,
or when `stub_if_unanswered` applies past `answer_by` (recorded); with no stub it
stays held and is reported. A later replacing answer is applied through
`how_to_undo`, without a second resume. A question a card can carry never ends
the run with `NEEDS_CONTEXT`.

A questions comment is only a rendering of the filed cards, written through
Publisher. The profile's `questions_comment` option decides it: `none` (default)
writes no comment; `render` writes one comment listing exactly the filed cards'
`request_id`s. A questions comment without cards is refused. Only the top Gardener
marks an item for the person, through Publisher.

### Owner handoffs

| Action | Receiving owner → Skill | Contract and preset | Step |
| --- | --- | --- | --- |
| Contribution facilitation | Refinement Coordinator (same owner) → [discovery-po-meeting-refinement-facilitate](../discovery-po-meeting-refinement-facilitate/SKILL.md) | `refine-facilitate-internal-v1` | 2–4, every admitted issue |
| Dev contribution (frontend view included when relevant) | Senior Developer → discovery-dev-refinement-comment | `refine-dev-contribution-v1` | 2, first |
| QA contribution and scenarios | QA → discovery-qa-refinement-comment | `refine-qa-contribution-v1` | 2, after Dev |
| Product Owner resolution | Product Owner → discovery-po-meeting-refinement-resolve | `refine-po-resolution-v1` | 4, complete set only |
| Architect review | Architect | `refine-arch-review-v1` | **Disabled**: never invited |
| Question still open at a hold | Product Owner · Product Owner · Question card | `po-question-card-v1` (question card); the card callback resumes the hold once | 5 |
| Writes: comments (a questions comment only under `questions_comment: render`), Story Points, `Refinement / In Progress` and `Refinement / Done` | Publisher | [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md); the Coordinator composes, Publisher writes and returns the receipt | 1 and 5, with the transition check and a current-status guard |

No row lets the Coordinator run another owner's Skill. Each contributor is reached
through its owner with that owner's own card.

## IN

| Field | Requirement |
| --- | --- |
| Issue set | Required: one to five repository-qualified issues with current revisions, no duplicates |
| Process profile | Required: the installed profile and its binding revision; used for context and question routing, never to select |
| Return destination | Required: immediate caller, callback correlation and allowed continuation |
| Provenance | Initiator kind (Flow or Assistant) and reference; for a manual request, the owner's request routed through the Gardener |
| Scope and bounds | Allowed contributions and publication targets, finite budget, attempt cap and fallback owner |
| QA plan context | The existing plan and revision, or null with the reason |

The [ticket](ticket.md) defines every field exactly.

## OUT

One result per delivered issue, in the order delivered:

- **refined**: contributor answers (`contributions[]` with role and disposition), the
  Product Owner decision, verified criteria and dependencies, an eligible Dev estimate
  or null with the reason, the QA comment link and revision, and
  `Refinement / Done`;
- **held** or **incomplete**: still in Refinement, naming the pending contributor,
  with `question_cards[]` listing the `request_id` of each card filed for a question
  still open (never a free-text question list);
- **`invalid_input:<reason>`**: returned untouched.

Each Story records its `question_cards[]` or its planning eligibility for the
selected profile's return router. A decomposed Epic stays where it is. This Skill
moves nothing onward: after `Refinement / Done` the profile's router sends a Story
with open question cards to Questions and a planning-eligible Story to Planning.

## Workflow

```mermaid
flowchart TD
  A["Coordinator receives the Refinement card: 1 to 5 issues, profile, return"] --> B{"Issue passes the integrity check?"}
  B -->|No| X["Return it untouched as invalid_input"]
  B -->|Yes| S["Publisher: Refinement / In Progress"]
  S --> D["Dev contribution"]
  D --> Q["QA contribution and scenarios, Dev as predecessor"]
  Q --> K{"Every expected contributor answered?"}
  K -->|No| I["Stays In Progress as incomplete; pending contributor named"]
  K -->|Yes| P{"Product Owner decision"}
  P -->|accept| G["Publisher: comments and Refinement / Done"]
  P -->|"revise or defer"| J["Stays in Refinement; each open question filed as a question card, QUESTION_SENT"]
  G --> R["Per-issue result to the caller"]
  J --> R
  I --> R
```

| Participant | Part in the round |
| --- | --- |
| Senior Developer | Approach, constraints and estimate; returns one disposition |
| QA | Scenarios and targeted regressions; QA owns them |
| Product Owner | Outcome, criteria and decision through only on a complete set |
| Publisher | Writes what the Coordinator composed and returns receipts |

The Coordinator keeps QA's comment link and source revisions with the result and
passes them to later implementation and verification owners. A missing contribution
or binding is reported, never filled with invented coverage.

## Stops and recovery

- A missing required field stops the whole call; nothing is written.
- A missing scope, authority, binding or finite limit stops only the affected issue.
- When an issue is interrupted, record the missing criterion or dependency on it and
  continue with the rest of the set. Nothing outside the set is picked up.
- Before a retry, reconcile the same request and checkpoint; a replay repeats no
  effect.
- Without a verified Publisher binding the drafted text comes back as a gap; no
  write is simulated.
- Estimates, dispatches and receipts are never invented.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Refinement Coordinator; the Product Owner keeps acceptance |
| compute | judgment |
| Batch | One to five issues per call, as delivered; callers never raise the limit |
| Order | Dev → QA → completeness check → Product Owner; Architect disabled |
| Scope and budget | From the ticket: finite bounds, allowed effects, attempts and fallback owner |
| Readiness | Authored candidate; runtime dispatch and the Publisher binding are not yet verified |

