---
name: validation-qa-backlog-bug-create
description: >-
  QA — create Bug only via po-backlog-delegate-publisher-issue-create. Context: bug.
  Level: L3. Parent flows: validation-backlog-bug-file and the
  validation-story-qa-verify fail path. Delegated wrapper with a required-field gate.
---

# QA — create a Bug (bug only)

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| compute | judgment |
| `agent` | qa |
| `work_item_types` | bug |
| `status` | active |
| `parent_flows` | validation-backlog-bug-file, validation-story-qa-verify |
| `constraint` | bug_only |

QA owns report preparation and defect creation; the shared canonical writer
preserves the QA-authored payload with `type: Bug` only.

## Before you start

1. [QA role](../../../agents/qa/core.md) and [Bug case](../../../agents/qa/cases/bug.md).
2. `po-backlog-delegate-publisher-issue-create` (Backlog Curator, Create authorized issue)
3. [bug-authorship.md](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md) — who writes what, and where
4. [qa-context.md](cadence-resource:@cadence-garden/assistant-base:docs/instances/templates/agent-context.template.md) (from the agent-context template; when present)

## Preconditions

- A failed QA verification (`validation-qa-story-verify`) or a scoped user/PO defect report. A reported symptom is not proof of independent reproduction.
- Repro steps, expected vs actual documented, or marked unknown in the template.

## Report preparation

Bug requests from PO or anyone else arrive through
[File a bug](../validation-backlog-bug-file/SKILL.md). The separate content-only
[`validation-qa-backlog-bug-prepare`](../validation-qa-backlog-bug-prepare/SKILL.md) returns a report to
its caller without tracker writes or recursion.
This wrapper's direct QA creation uses `mode: create`. When its report is missing
(`qa_report_status: needed`), use the same prepare skill; mark it `ready` only
after QA has supplied a usable report with honest reproduction/evidence status.
A ready report does not itself grant creation authority.

## Authorship boundary

The body is a **report** of observed behavior, expected behavior and its basis.
Preserve links to relevant requirements, behavior/technical specifications, design
or component-library entries and observation evidence. These references explain
why a behavior is expected; they are not root-cause analysis. Keep code analysis
and fix proposals with Dev investigation.

No description of your own edits goes anywhere in the item. Full spec and
checklist: [bug-authorship.md](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md).

## Required-field gate

Only QA submits bugs. Before the write, check the payload and fail closed with
the missing items listed when any of these is absent:

- every section of the tracker's own bug template, filled or marked unknown;
- exactly one type: the bug type binding. Drop template default labels that name
  another type (a bug is never also a chore);
- the gate, set at creation, through the deployment's gate binding: a label
  (`labels.attention`) or a board field (for example Project field Attention),
  whichever the deployment declares;
- the configured default assignee ([tracker default assignee](cadence-resource:@cadence-garden/assistant-base:instructions/tracker-default-assignee.md));
- the area label when the report establishes the area;
- the parent or direct placement when the parent flow supplies one (a verified
  native parent for a description-only verification-run case).

After the write, read the issue back and compare title, body sections, labels,
assignee and board fields with the payload. A mismatch is reported, not
recreated.

## Steps

1. Apply the QA Bug case and shared authorship contract: reconcile existing in-scope reports; prepare observation, conditions, expected/actual, expectation sources, evidence, impact, source Story/AC and failed test-plan item when discovered in verification. An unavailable test environment is not a product failure. Preserve uncertainty rather than inventing a requirement.
2. Hand off to the Backlog Curator (role `backlog-curator`) with a Skill ticket for `po-backlog-delegate-publisher-issue-create`; that Skill belongs to the Backlog Curator, so QA never runs it itself and its trace shows this handoff. Use delegated mode only when the parent already has authority to create this defect; otherwise present the complete report through interactive confirmation. Preserve the parent's approval context:

```
create_issue_delegated:
  source_skill: validation-qa-backlog-bug-create
  type: Bug
  title: "[Short descriptive title]"
  body: [report including expectation sources and observation evidence; each screenshot at its own {{media:<id>}} marker]
  format_rules: [the tracker's Bug template: required sections, labels and fields]
  media: [one attached file per marker]
  qa_report_status: ready
  labels: [bug type label when bound as a label, area label when known, gate label when bound as a label]
  fields: [issue type field, gate field and board fields (status, flow) when bound as fields]
  assignee: configured default
```

3. Link the bug to its source story only when a source Story exists and linking is authorized: the `item.link` is part of the same write request that reaches Publisher through Backlog Curator. Place the Bug under a native parent only when the parent flow supplies a verified parent; never invent one. A Publisher gap returns `blocked` and starts the Publisher learning flow; QA never files or links the Bug itself.
4. Read back and verify the required fields; return bug URL and the verified field list.

## Delegation

| Direction | Skill |
|-----------|-------|
| **Called by** | `validation-backlog-bug-file`, `validation-story-qa-verify` (fail path); PO preparation uses the separate prepare skill |
| **Calls** | `validation-qa-backlog-bug-prepare` when report is missing |
| **Hands off to** | Backlog Curator: `po-backlog-delegate-publisher-issue-create` (Skill ticket) when ready |

**Cannot** create Spike, Epic, or Story — hand off to the Backlog Curator.

## Status transitions

Status and other board fields come from the deployment binding the parent flow
passes (for example Flow Delivery, Status Ready). The PO create matrix default
(`to do`) applies only when no status is bound.

## Checklist

- [ ] Bug only — exactly one type (label or field, as bound); no other type from template defaults
- [ ] Required-field gate passed; gate (label or field, as bound) and assignee set; read back
- [ ] Source Story linked when present; no invented parent
- [ ] Repro/observed conditions and impact in description
- [ ] Expectation basis and relevant specification/technical/design links preserved
- [ ] Existing reports and uncertain prior writes reconciled before creation

Context routing: validation-qa-backlog-bug-create.
