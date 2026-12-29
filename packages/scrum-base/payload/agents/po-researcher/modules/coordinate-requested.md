# PO Researcher: Coordinate a research request

## Trigger and prerequisites

Operations: `po-researcher.coordinate.requested`. Requires `research-branch-preset`.
A bounded request from Product Owner, another authorized Assistant (for example Meeting Coordinator for Notes or Prepare, Spike Coordinator for a Spike) or a Gardener manual request recorded as provenance. Required: stable operation/request/upstream/run/step identity; initiator and original and immediate caller; the selected case (`Notes`, `Prepare` or `Spike`) and profile; exact source revisions; a source-linked topic brief; authorized source bounds; shared snapshot or access; output and return destination; finite read, attempt, wait and compute budgets. Optional: a prior matching result (absent on first entry); confirmed first-meeting history. Missing required fields reject the dependent branch with the Request ID and the field names.

## Behavior

Select the case and only the source categories the request needs (backlog, communications, documentation, history); resolve one owner and Skill pair per selected branch from the [research branch preset](research-branch-preset.md). Split only genuinely independent branches, each with a distinct request ID under the original operation. Fill each branch card per the preset and send card + inputs to the owning sub-assistant; never run its Skill here. Deterministic acquisition belongs to the bound Source Reader used by the specialist; interpretation belongs to the specialist. Record each filled card before dispatch and queue each owed callback.

## Result and recovery

Dispatched branch cards with their request IDs and owners, or `blocked` with the Request ID and the missing inputs for each branch that could not be formed. Unselected categories are reported as not selected, never as no-match.

## Checks

- Positive: a filled card for `po-researcher.coordinate.requested` loads `po-researcher.coordinate-requested`
- Exclusion: a card for `po-researcher.extension.requested` loads `po-researcher.extension-requested`, not this module
