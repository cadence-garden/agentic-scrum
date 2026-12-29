---
name: delivery-dev-breakdown-plan
description: Build a proportional engineering plan for caller-admitted scope (targets, ordered steps, risks, acceptance checks) and state, for each proposed Dev Task, what it includes, what it excludes and which parent criteria it owns; a planning-only helper of Senior Developer, writing nothing.
---

# Engineering plan

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Turn scope that the caller has already admitted into a plan sized to the work: repository and base targets, ordered steps, dependencies, risks and acceptance checks. For each proposed Dev Task the plan says what it includes, what it excludes and which parent acceptance criteria, or parts of them, it owns. That is the whole job. The helper does not select work, infer lifecycle policy, write records, implement or bring in other roles. Persisting an accepted plan is the caller's choice and goes to [Persist engineering plan](../delivery-dev-subtasks-update/SKILL.md).

**Executor.** Senior Developer. It is an internal helper of [Technical Breakdown](../delivery-technical-breakdown/SKILL.md), which owns the wider process.

## Who calls it

Only Senior Developer calls this helper; no Flow does. Flow reaches it only. A manual request goes through the Gardener to Senior Developer and is kept as `provenance`.

| Caller and preset | When | What it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Technical Breakdown](../delivery-technical-breakdown/SKILL.md), `breakdown-plan-v1` | Every breakdown prepares its plan here | Admitted items, criteria, evidence and targets from the Technical Breakdown ticket; upstream request: the Technical Breakdown request | The suspended Technical Breakdown checkpoint |
| Senior Developer, direct (presets) | A plan request without breakdown records, including a manual one | Admitted requirements, acceptance evidence, confirmed targets, immediate return | The requester, through Senior Developer |

## Inputs and prerequisites

One filled [ticket.md](ticket.md) (card). Required: `scope` (admitted requirements and acceptance criteria by ID or quoted wording, with exact source revisions), `targets` (confirmed repository, base and profile), `return_mode` (`return` or `for_persistence`), return destination and provenance. Optional: `evidence` (Dev/QA refinement, material comments, any approximate plan, which counts as guidance only). An incomplete card is returned unexecuted with the reason.

## Procedure

1. **Check input integrity only.** Requirements are admitted, criteria are identifiable and every target is confirmed; anything missing returns `blocked` naming it. No selection or lifecycle logic runs.
2. **Plan.** Read the requirements, criteria and material evidence; look at the code only as far as the plan needs. Write ordered steps with purpose, dependencies, risks and acceptance checks for each target. Keep every confirmed target separate; never invent a repository, backport or release base, and never fold several targets into the first one. A conflicting or missing target is a gap, not a guess.
3. **Assign scope.** For each proposed Dev Task give a `Dev: <name>` title, In scope, Out of scope and Parent acceptance criteria covered. Partial ownership names the observable result delivered and the task that owns the rest.
4. **Mark shared and uncovered parts.** For a criterion several tasks share, state each task's contribution and where the combined result is verified. List each uncovered part with its decision owner.
5. **Return** the plan through the OUT, ready for the caller to accept and, if it chooses, persist.

```mermaid
flowchart TD
  A["Senior Developer receives card"] --> B{"Scope, criteria and targets complete?"}
  B -->|No| X["blocked: missing input"]
  B -->|Yes| C["Ordered steps, risks, checks per target"]
  C --> D["Per task: In scope, Out of scope, criteria covered"]
  D --> E["Shared contributions and uncovered parts"]
  E --> Z["Return plan to caller; nothing written"]
```

## Result / OUT

`outcome` = `accepted`, `partial` or `blocked`, with correlation and revisions; `plan`; `tasks[]`; `shared_criteria`; `uncovered` with decision owner. Nothing is written. A later authorized implementation may adjust the plan within the confirmed requirements.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| Persisting the accepted plan | The caller sends it to [Persist engineering plan](../delivery-dev-subtasks-update/SKILL.md) (card); never called from here |
| An uncovered part or blocking question | Returned to the caller with the decision owner named; the caller routes it |

## Stops and recovery

- Missing scope, criteria, targets or bounds block the plan; nothing is assumed.
- Planning has no side effects; a retry recomputes from the same revisions, and a duplicate request returns the saved result.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | judgment |
| Batch | One admitted scope per call |
| Budget | Finite bounds, attempt cap and fallback owner come from the ticket; unset values block the work |
| Readiness | Authored contract only; standalone dispatch binding unverified; no evaluation of this revision |

