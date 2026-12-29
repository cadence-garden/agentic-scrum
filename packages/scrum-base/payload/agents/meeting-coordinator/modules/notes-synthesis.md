# Meeting Coordinator: Create source-linked Meeting Notes

## Trigger and prerequisites

Operations: `discovery-po-meeting-assessment-create`.
Card filled with preset `notes-assessment-v1` while this Assistant runs (same owner, no invented transport), or for one scoped manual assessment routed by the Gardener: usable transcript and meeting identity, topic draft, exactly four research dispositions, `priorNotes` or verified first-run absence, annotations and action lineage, destination and persistence binding (or the explicit draft-only case), notes template and record contract, finite limits and return route.

## Behavior

Follow [`discovery-po-meeting-assessment-create`](../../../skills/meetings/discovery-po-meeting-assessment-create/SKILL.md). Recover the latest Notes and human edits first; reconcile one source-linked block per topic, keep decisions, suggestions, conflicts and gaps distinct and carry every unresolved action until evidenced completion or explicit dismissal. Freeze the accepted bytes and revision and hand them to Publisher with `notes-document-persist-v1` at `notes.document`; never write it yourself or to another destination.

## Result and recovery

Return the OUT: `outcome` (`saved`, `draft_only`, `partial`, `blocked`, `failed`, `cancelled`), Notes content, document identity, revision and readback or the recoverable draft and save gap, research coverage, unresolved actions, proposed handoff and `humanApprovalGranted: false`, to the suspended checkpoint or the requesting Assistant.

## Checks

- Positive: a filled card for `discovery-po-meeting-assessment-create` (Reconcile one meeting's transcript, topic draft and four research dispositions into one readable Meeting Notes document, preserving human edits, decisions and unresolved actions, and hand it to Publisher for the requested save) loads `meeting-coordinator.notes-synthesis`
- Exclusion: a card for `discovery-meeting-notes-process` loads `meeting-coordinator.notes-process`, not this module
