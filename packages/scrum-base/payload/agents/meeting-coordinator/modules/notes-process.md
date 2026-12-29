# Meeting Coordinator: Meeting Notes from one transcript

## Trigger and prerequisites

Operations: `discovery-meeting-notes-process`, `meeting-coordinator.notes.requested`.
One filled card per meeting with the transcript issue attached: `meeting`, `scope` (with the selected profile), `records` (or verified first-run absence), `bindings`, `selection_evidence_ref` (Flow callers; null with reason otherwise), `checkpoint_ref`, plus Request ID, preset, authority, finite budget and attempt cap and return destination. Callers: Flow Summarize Transcripts through one profile variant (`summarize-transcripts.flow.184.entry.v1`), Product Owner (`po-notes-request-v1`), this Assistant for a direct or Gardener-routed manual request (provenance).

## Behavior

Follow [`discovery-meeting-notes-process`](../../../skills/meetings/discovery-meeting-notes-process/SKILL.md). Validate input integrity only. Fill and send, each on its owner's card: `notes-transcript-read-v1` to Source Reader at `notes.transcript`; `notes-backlog-v1` (card), `notes-documentation-v1` (card), `notes-history-v1` (card) and `notes-communications-v1` (card) for the selected branches, optionally through PO Researcher; then run `discovery-po-meeting-assessment-create` with `notes-assessment-v1`. Saves go to Publisher (document-persist, card) with `notes-document-persist-v1` at `notes.document`, `notes-transcript-copy-v1` at `notes.transcript` (selected meeting-tree storage only) and `notes-project-documentation-v1` at `notes.project-documentation` (completed customer sync only). Only for a proposed backlog action, send the classifier card the selected profile's addition declares to Backlog Curator. This Assistant is the only writer of the shared research record.

## Result and recovery

Return the OUT to the immediate caller: `outcome`, Notes reference and readback (or a recoverable draft with its blocker), four dispositions with consumed contribution IDs and check times, proposals and unresolved-action lineage with human holds preserved, conditional handoff evidence, effects and `next_owner`, correlated to the Request ID. Partial, blocked, failed or cancelled results keep receipts, checkpoint and wake condition.

## Checks

- Positive: a filled card for `discovery-meeting-notes-process` (Turn the actual transcript of one meeting into source-linked Meeting Notes and proposed actions for human review, with four owner-mediated research branches, Publisher persistence and conditional classification) loads `meeting-coordinator.notes-process`
- Exclusion: a card for `discovery-po-meeting-assessment-create` loads `meeting-coordinator.notes-synthesis`, not this module
