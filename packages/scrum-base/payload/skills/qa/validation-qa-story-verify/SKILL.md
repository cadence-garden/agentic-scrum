---
name: validation-qa-story-verify
description: >-
  QA — execute Test Plan for a Story at Delivery / Evaluation. Context: story. Level: L3.
  Status: planned. Parent flow: validation-story-qa-verify.
---

# QA — Verify Story (planned)

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| compute | adversarial |
| `agent` | qa |
| `work_item_types` | story |
| `status` | planned |
| `parent_flows` | validation-story-qa-verify |

Execute Test Plan from Story/PR and return evidence. The parent flow alone owns status changes and bug creation.

## Before you start

1. [QA role](../../../agents/qa/core.md) and [verification case](../../../agents/qa/cases/verification.md).
2. [validation-story-qa-verify/SKILL.md](../validation-story-qa-verify/SKILL.md)
3. Open PR Test Plan section or story test plan

## Preconditions

- The parent has picked up the human-approved Story at `Delivery / Evaluation`, or supplied an explicitly authorized resumed verification. This helper does not change status.
- Test Plan available and executable.

## Intended steps

1. Read the Story and linked PR/test plan, requirements and earlier QA scenarios.
2. Apply the role's verification case to the actual target version/environment.
3. Return per-check results, evidence, expectation sources and limitations. Missing
   access, ambiguous expectations or unexecuted checks remain blocked/not-run.
4. For observed failures return a prepared Bug report with expectation/evidence
   links. The caller reconciles and dispatches any authorized creation.

## Delegation and effects

Called by `validation-story-qa-verify`. Returns verification evidence to that
parent; no status transitions, bug creation or tracker comment from this helper.
A standalone read-only verification also returns its result without those effects.

## Checklist

- [ ] Every Test Plan item executed or explicitly blocked
- [ ] Results and source/evidence references returned to caller
- [ ] Observed failures separated from blocked/not-run checks
- [ ] No duplicate parent effects

Context routing: validation-qa-story-verify.
