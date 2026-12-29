# Meeting Communications Researcher: Meeting Notes communications research (`discovery-po-meeting-communications-research`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-communications-research`, `research.communications.notes.requested`.
A filled card `discovery-po-meeting-communications-research-card` naming [`discovery-po-meeting-communications-research`](../../../skills/research/discovery-po-meeting-communications-research/SKILL.md) and its revision. Sent by Meeting Coordinator executing Transcript synthesis `discovery-meeting-notes-process` for Flow Summarize Transcripts with its published Notes preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs the meeting, Notes and transcript revisions, topic brief, scope fingerprint, source scope, read-only authority, acquisition binding and finite limits. Needs the configured chat and email connections and the meeting-time interval. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-meeting-communications-research`](../../../skills/research/discovery-po-meeting-communications-research/SKILL.md). Load only the Notes case and its card. Search chat and email independently inside the configured connections, topic scope and meeting-time interval; a missing channel never erases the other result. Cite message or thread links, or subject, author, date and exact locating phrase; document links are candidates; return reusable source hints without editing global bindings.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change. Chat and email outcomes stay independent.

## Checks

- Positive: a filled card for `discovery-po-meeting-communications-research` (Research the permitted chat and email for one selected meeting Notes topic inside the authorized meeting-time interval and return independent, attributable channel results) loads `meeting-communications-researcher.notes`
- Exclusion: a card for `research.communications.manual.requested` loads `meeting-communications-researcher.self-call`, not this module
