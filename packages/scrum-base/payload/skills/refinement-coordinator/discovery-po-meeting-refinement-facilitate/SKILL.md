---
name: discovery-po-meeting-refinement-facilitate
description: Facilitate one admitted refinement round for the Refinement Skill. Send Dev and QA their own cards in order, record one explicit disposition each, verify the contributions and estimate eligibility, merge questions and prepare the facilitation summary the Product Owner resolves.
---

Owner: Refinement Coordinator

# Contribution facilitation

Runs one refinement round for issues the [Refinement Skill](../discovery-meeting-refinement-hold/SKILL.md)
already admitted. It asks each expected contributor through that contributor's own
card, records an explicit answer from every one, checks what came back, merges the
questions and drafts the summary the Product Owner resolves. **It never writes a
contribution for another owner and never reads silence as "nothing to do".**

**Executor.** [Refinement Coordinator](../../../agents/refinement-coordinator/core.md)
as part of
its own run of Refine Backlog; same owner, no separate transport. The
Product Owner keeps
product policy and final acceptance.

## Requirements

**Card:** [Contribution facilitation ticket](ticket.md).
A card with a required field missing returns `blocked`, naming the field.

**Required fields:** `items` · `expected_contributors[]` · `estimate_policy`
· `publication_binding` · `checkpoint`.

## Invocation cases

Documented cases, not proof of a live dispatch.

| Caller | When | Context supplied | Preset · return |
| --- | --- | --- | --- |
| Refinement Coordinator running Refine Backlog | Every admitted issue of the current round | Admitted issues with revisions, profile, expected contributors, comment-only scope, bounds, the Refine Backlog checkpoint | `refine-facilitate-internal-v1` · back to Refine Backlog step 4 |
| Manual one-time request through the Gardener | The owner asks the Coordinator to facilitate one admitted issue | The same fields; the owner's request is recorded as provenance | Same card · back once to the receiving Assistant |
| Flow Refine Backlog | Never directly | — | Reaches this Skill only |

## Procedure

1. **Check the round.** Each issue was admitted by Refine Backlog and its expected
   contributor list is present: Dev always, QA always. Architect is disabled in
   refinement until the Architect role is described.
   Missing input returns `blocked`. No board gate is checked here.
2. **Ask in order.** Send Dev its card first, then QA with Dev's contribution as the
   predecessor (table below). Each must answer `contributed` (with its comment or
   plan), `not_applicable` (with a short reason, for example "nothing for QA to test
   here") or `blocked` (with the missing input).
3. **Record dispositions.** A contributor silent past the bound is recorded as
   `missing_response`, never as "no scope". The issue becomes `incomplete`, names the
   pending contributor and skips steps 4–6.
4. **Verify contributions.** Confirm the issue type and whether it is functional
   yourself. Only a confirmed functional User Story may carry a Story Points
   estimate; any other estimate is dropped from the summary and the field, and an
   existing field value is never cleared. Check that comments are sized to the issue,
   that Dev opens with the plain outcome and leaves a usable handoff for development,
   and that QA scenarios read as walk-throughs. Flag an estimate of **5** or **8**
   only on an eligible Story.
5. **Merge questions.** Read the description and criteria, gather Dev, QA and Product
   Owner questions, and merge only new unnumbered duplicates. Questions that already
   carry a number keep their number, order, wording and answer status.
6. **Draft the summary** (layout below): outcome first, one line per contributor,
   open questions, evidence and access gaps, and for an eligible Story the estimate
   and the Story Points field outcome. Hand it to Publisher; the Coordinator composes,
   Publisher posts and returns the link and read-back. Human review stays pending.
   Aggregate the contributors' verdicts after **Open questions**, and keep the
   estimate provisional while it says `needed` ([re-refinement contract](../../../docs/scrum/tasks/refinement.md#re-refinement-after-questions)).
7. **Return** the dispositions, summary link, estimate and field outcome and the
   questions to Refine Backlog, which sends only a complete set to Product Owner resolution.

### Owner handoffs

| Action | Receiving owner → Skill | Contract and preset | Step |
| --- | --- | --- | --- |
| Dev contribution | Senior Developer | `refine-dev-contribution-v1` | 2, first |
| QA contribution | QA | `refine-qa-contribution-v1` | 2, after Dev |
| Architect review | Architect | `refine-arch-review-v1` | **Disabled**: never invited |
| Writes: summary comment; Story Points (eligible Story only) | Publisher | [Patterns 13 · Write through the Publisher](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md); outcomes `written`, `already-matching`, `skipped-absent`, `failed`, `uncertain` | Summary in 6; Story Points in 5–6 |

### Summary layout

Follows the comment layout:
the point first, detail after, agent fields in a closed block. Empty sections are
left out.

```markdown
<!-- refinement:summary:<item> -->
## Refinement summary

**Outcome:** <ready for Product Owner | incomplete, waiting on the <Dev or QA> contribution | blocked, needs <input>>

| Who | Answer | In one line |
| --- | --- | --- |
| Dev | <disposition> | <point> · comment `<link>` |
| QA | <disposition> | <point or reason> · comment `<link>` |

**Estimate** (eligible functional Story only): <n> SP · field: <outcome>

**Open questions**
1. <question> · raised by <contributor> · to be answered by @<respondent-handle>

**Gaps:** <evidence or access gap>

<details><summary>Agent details</summary>

status · contributions[] · estimate and field outcome · card
preset refine-facilitate-internal-v1 · item and revision · run · checkpoint

</details>
```

## IN

Admitted issues with revisions, bodies and comments; the process profile; the
expected contributors per issue; comment-only scope; the estimate policy and whether
a Story Points field exists; finite bounds; the Refine Backlog checkpoint. The
[ticket](ticket.md) defines each field.

## OUT

Per issue: `contributions[]` (role, Skill, card, disposition `contributed`,
`not_applicable`, `blocked` or `missing_response`, link or reason), `status`
(`facilitated`, `incomplete`, `blocked` or `skipped`), the summary link and
read-back, the eligible estimate and Story Points outcome, and the merged open
questions. An `incomplete` issue names who is pending and never reaches Product
Owner resolution.

## Workflow

```mermaid
flowchart TD
  A["Coordinator, inside, fills the facilitation card"] --> B{"Round admitted and contributor list present?"}
  B -->|No| X["Return blocked with the missing input"]
  B -->|Yes| D["Dev card to Senior Developer"]
  D --> Q["QA card to QA, Dev as predecessor"]
  Q --> K{"Every expected contributor answered?"}
  K -->|No| I["Incomplete: name the pending contributor and stop"]
  K -->|Yes| V["Verify contributions and estimate eligibility"]
  V --> M["Merge questions; draft the summary"]
  M --> P["Publisher posts; return the dispositions to"]
```

## Stops and recovery

- Missing round input returns `blocked`; nothing is written.
- A missing answer keeps the issue `incomplete`; it is never passed on as complete.
- Without a verified Publisher binding the drafted summary returns as a gap; no
  write is simulated. A failed Story Points write is a partial outcome, not a stop.
- A replay reuses the saved summary; no second comment is posted.
- This Skill never takes over a partial earlier round.

## Compute and limits

| Setting | Contract |
| --- | --- |
| Executor | Refinement Coordinator; the Product Owner keeps acceptance |
| compute | judgment |
| Batch | The issues of the current round, at most five |
| Order | Dev → QA → completeness check → back to Refine Backlog for Product Owner resolution; Architect disabled |
| Scope | Comment-only, plus the Story Points field for an eligible Story; bounds, attempts and fallback owner from the card |
| Readiness | Authored candidate; dispatch and the Publisher binding are not yet verified |

