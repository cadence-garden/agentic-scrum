# QA: Prepare a Bug report (`validation-qa-backlog-bug-prepare`)

## Trigger and prerequisites

Operations: `validation-qa-backlog-bug-prepare`.
A card on ticket `prepare-a-bug-report-card`: project, symptom, expectation sources, reproduction status and the return route (from `qa.bug-file` step 4, `qa.bug-create` with `qa_report_status: needed`, Backlog Curator, or a direct request).

## Behavior

Follow [`validation-qa-backlog-bug-prepare`](../../../skills/qa/validation-qa-backlog-bug-prepare/SKILL.md). Write an observation-based report: symptom, expected behavior with its source, evidence and reproduction status. Content only; no tracker effect. Ready means usable, not independently reproduced.

## Result and recovery

Return the report and its evidence to the suspended checkpoint or the caller; no issue is created.

## Checks

- Positive: a filled card for `validation-qa-backlog-bug-prepare` (QA prepares an observation-based Bug report for an existing caller) loads `qa.bug-prepare`
- Exclusion: a card for `validation-qa-backlog-bug-create` loads `qa.bug-create`, not this module
