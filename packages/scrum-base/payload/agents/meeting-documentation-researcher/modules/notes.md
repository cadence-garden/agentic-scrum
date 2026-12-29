# Meeting Documentation Researcher: Meeting Notes documentation research (`discovery-po-meeting-documentation-research`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-documentation-research`, `research.documentation.notes.requested`.
A filled card `discovery-po-meeting-documentation-research-card` naming [`discovery-po-meeting-documentation-research`](../../../skills/research/discovery-po-meeting-documentation-research/SKILL.md) and its revision. Sent by Meeting Coordinator executing Transcript synthesis `discovery-meeting-notes-process` for Flow Summarize Transcripts with its published Notes preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs the meeting, Notes and transcript revisions, topic brief, scope fingerprint, source scope, read-only authority, acquisition binding and finite limits. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-meeting-documentation-research`](../../../skills/research/discovery-po-meeting-documentation-research/SKILL.md). Load only the Notes case and its card. Start on existing document references; return verified passages and accepted/draft/outdated requirement distinctions with a section anchor or document plus exact locating phrase; consume late references from other branches before claiming complete coverage.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change.

## Checks

- Positive: a filled card for `discovery-po-meeting-documentation-research` (Research the permitted project documentation for one selected meeting Notes topic and return verified passages with accepted, draft and outdated requirement distinctions) loads `meeting-documentation-researcher.notes`
- Exclusion: a card for `research.documentation.manual.requested` loads `meeting-documentation-researcher.self-call`, not this module
