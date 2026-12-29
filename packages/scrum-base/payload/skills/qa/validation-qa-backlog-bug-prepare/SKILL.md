---
name: validation-qa-backlog-bug-prepare
description: >-
  QA prepares an observation-based Bug report for an existing caller. Returns
  content and evidence only; never creates an issue: only Publisher writes, through `crud-issue`.
---

# QA — Prepare a Bug report

## Metadata

| Field | Value |
|-------|-------|
| `level` | L3 |
| compute | judgment |
| `agent` | qa |
| `work_item_types` | bug |
| `status` | active |
| `parent_flows` | validation-backlog-bug-file, po-backlog-delegate-publisher-issue-create, validation-qa-backlog-bug-create |

Use the selected QA role with optional consumer additions and its [Bug case](../../../agents/qa/cases/bug.md),
then [bug authorship](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md) and the selected
project Bug template. Inputs are the selected project, reported/observed symptom,
expectation sources, reproduction status and bounded preparation request.

Prepare a QA-authored report: observed versus reported behavior, relevant
environment/preconditions, reproducible steps where known, expected/actual,
impact and source references. Unknown details remain explicit; unavailable test
access is not a reproduced defect. Keep public URLs, error messages and interface
names needed for reproduction; do not invent internal cause or prescribe a fix.

Return `qa_report_status: ready`, the report and its expectation/observation
references, or `partial`/`blocked` with the exact gap. Ready means an honest,
usable report, not necessarily independently reproduced or authorized to publish.
Preserve that distinction in the return. Missing QA runtime capability is an
execution gap; the caller must not claim a specialist ran when it did not.

This is the content-only `prepare-only` operation. No tracker writes, labels,
status changes or issue links; Publisher alone writes (through `crud-issue`). Return to the existing
caller, which reconciles duplicates and authority before using the shared writer.

Context routing: validation-qa-backlog-bug-prepare.
