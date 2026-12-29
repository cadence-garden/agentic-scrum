---
name: discovery-dev-refinement-comment
description: Senior Developer's part of one refinement round for one admitted item; it checks feasibility, designs, risks and dependencies, has Publisher post one attributable Dev comment and always returns an explicit disposition to the Refinement Coordinator.
---

# Dev refinement contribution

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Give the Development view of one item that the current refinement round has admitted: can it be built, what does it touch, what could go wrong and what must come first. The view is written as one `## Refinement — Dev` comment, opening with a plain-language outcome, and carries an estimate only where the declared policy allows one. The Skill only comments: no status move and no body edit.

**Mandatory disposition.** Every call ends in exactly one of `contributed` (with its comment), `not_applicable` (a short comment saying why Development has nothing to add) or `blocked` (a comment naming the missing input). Silence is never a disposition.

**Executor.** Senior Developer. When the item has frontend scope, Senior Developer obtains the view of Frontend Developer through its configured specialist delegation and folds it into this same comment and disposition; there is no second ticket. Product Owner owns product acceptance criteria; Refinement Coordinator owns the order of contributions (Dev, then QA, then PO).

## Who calls it

 The Flow Discovery · Refine Backlog reaches this Skill only indirectly, through Refinement run by the Coordinator; it has no preset of its own.

| Caller and preset | When | Returns to |
| --- | --- | --- |
| Refinement Coordinator running through contribution coordination, `refine-dev-contribution-v1` | An admitted item of the current round, before QA | The checkpoint |
| Senior Developer, `dev-refinement-contribution-direct-v1` | Senior Developer is asked directly for one item's Dev view, including a manual request routed by the Gardener and recorded as `provenance` | The requester, immediately |

## Inputs and prerequisites

One filled [ticket.md](ticket.md): item reference, type and revision with current body and comments; the acceptance basis and linked designs; the dependency projection; process profile and estimate policy; the frontend scope indicator; the existing Dev comment for this round or its verified absence; finite bounds and the return checkpoint.

**Acceptance basis.** For a functional Story it is the acceptance criteria. For a definition item (Skill, Flow, Assistant, ticket contract, Doc) it is alignment with its governing standard and exemplar layout plus complete IN/OUT, so a missing criteria section alone does not make the item `blocked`.

## Procedure

1. **Confirm admission.** admitted the item and supplied its body, acceptance basis and design references. If something required is missing, go to step 5 with `blocked` and name it.
2. **Classify.** Read the item and settle its logical type before choosing context; load the common refinement context and only the matching type case. An unknown or conflicting type is reported as a gap, with no estimate and no specialist call.
3. **Assess.** Open the attached or linked designs and the relevant code; keep an absent design apart from a design that could not be opened. State feasibility, constraints, problems and gaps. Read the real incoming blocking links and prerequisite states; prose or parent links are not blocking links, and a missing link is surfaced, never written. Get the frontend view when frontend scope applies. If Development has nothing to do here, the disposition is `not_applicable` with a one-line reason.
4. **Draft** the comment with the layout below. Add an estimate only after checking that the declared policy allows it for this role, artifact, unit and scale; otherwise the estimate is null with the reason. Do not repeat the item or QA text and do not produce a full breakdown early.
   End the comment with the re-refinement verdict line of the [re-refinement contract](../../../docs/scrum/tasks/refinement.md#re-refinement-after-questions).
5. **Publish exactly one Dev comment** for every disposition: hand the composed bytes, the marker `refinement:dev:<item>` and the bounds to Publisher ([Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); Publisher picks the write path and returns the link and read-back. Without a Publisher binding, return the drafted comment as a gap; never claim it was posted.
6. **Return** the disposition, comment link and read-back, estimate or null with reason, dependency findings and open questions to the caller.

```mermaid
flowchart TD
  A["Dev ticket arrives from the Coordinator"] --> B{"Admitted with body, acceptance basis, designs?"}
  B -->|No| X["Comment and return blocked with the missing input"]
  B -->|Yes| C["Settle type; load its case only"]
  C --> N{"Any Development scope?"}
  N -->|No| NA["Comment and return not_applicable with reason"]
  N -->|Yes| D["Assess designs, code, dependencies; frontend view when relevant"]
  D --> E["Draft comment; check estimate eligibility"]
  E --> F["Publisher posts; read back"]
  F --> Z["Return contributed with link and estimate"]
```

### Comment layout

Simplest view first, machine fields last (comments layout); empty sections are left out.

```markdown
<!-- refinement:dev:<item> -->
## Refinement — Dev

**In short:** <how the logic or implementation changes and how it will work, 1–3 sentences>.
**Shared modules touched:** `<module>` (or "none").

### Technical approach
- `<file or module>` — <change>

### Visual & behavior *(user-facing items only)*
- <what the user sees and does>

### Risks and dependencies
- **Risk:** <risk> — <mitigation>
- **Depends on:** #<n> (<state>)

### Open questions
1. <question> — @<respondent-handle>

<details><summary>Agent details</summary>

- `disposition`: `contributed` | `not_applicable` | `blocked`
- `estimate`: <value> <unit> | `null` (<reason>)
- `card`: · `preset`: <preset> · `skill`: <skill>@<revision>
- `item`: #<n>@<revision> · `run`: <run-id>
- `dependencies`: <findings> · `gaps`: <missing sources or bindings>

</details>
```

An open question tags the person to answer by their looked-up tracker handle only when that person is known; otherwise the question stands alone. No role label is printed next to a person.

For `not_applicable` or `blocked`: the heading, one plain sentence (no Dev scope, or which input is missing), then the details block.

## Result / OUT

Required `disposition` (`contributed`, `not_applicable` or `blocked`) with correlation and revisions, the comment link and read-back for every disposition, an eligible estimate or null with reason, dependency and prerequisite findings, open questions with a suggested respondent (a routing role stays internal and is never printed next to a person), and gaps. A reply without a disposition is not accepted.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| The Dev comment (step 5) | Publisher |
| Frontend view (step 3) | Frontend Developer inside Senior Developer's delegation |
| Next contribution in the round | The Coordinator passes this comment as predecessor to QA refinement |
| Missing blocking links, product questions | Product Owner through the Coordinator; never written here |

## Stops and recovery

- An existing Dev comment for this round is reported, not duplicated; a duplicate request returns the saved disposition.
- Missing inputs stop only this item and still produce the `blocked` comment when Publisher is bound.
- Refinement does not authorize starting blocked work.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | judgment |
| Batch | One item per call, inside the parent batch (at most five in Refine Backlog) |
| Order | First contribution of the round |
| Budget | From the ticket: finite bounds, attempt cap, fallback owner |
| Readiness | Authored contract; the disposition rule is new, and the Publisher binding and dispatch are unverified |

