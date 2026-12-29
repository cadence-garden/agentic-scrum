# Meeting History Researcher: Meeting Notes history research (`discovery-po-meeting-history-research`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-history-research`, `research.history.notes.requested`.
A filled card `discovery-po-meeting-history-research-card` naming [`discovery-po-meeting-history-research`](../../../skills/research/discovery-po-meeting-history-research/SKILL.md) and its revision. Sent by Meeting Coordinator executing Transcript synthesis `discovery-meeting-notes-process` for Flow Summarize Transcripts with its published Notes preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs the meeting, Notes and transcript revisions, topic brief, scope fingerprint, source scope, read-only authority, acquisition binding and finite limits. Needs the immediately previous notes or an explicit first-meeting confirmation. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-meeting-history-research`](../../../skills/research/discovery-po-meeting-history-research/SKILL.md). Load only the Notes case and its card. Start at the immediately previous same-context meeting; follow only relevant topic links, stop cycles and deduplicate; read the entire unresolved-action section including topics absent from the transcript; keep origin, annotations, assignments and holds. Age or silence never completes an action; failed archive access never confirms a first meeting.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change. Includes the actual chain and range coverage.

## Checks

- Positive: a filled card for `discovery-po-meeting-history-research` (Research the previous same-context meeting chain for one selected meeting Notes topic and return every unresolved action, annotation, assignment and hold with actual chain coverage) loads `meeting-history-researcher.notes`
- Exclusion: a card for `discovery-po-meeting-prepare-history-research` loads `meeting-history-researcher.prepare`, not this module
