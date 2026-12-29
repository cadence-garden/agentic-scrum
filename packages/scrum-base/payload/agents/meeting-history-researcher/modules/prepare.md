# Meeting History Researcher: Meeting preparation history research (`discovery-po-meeting-prepare-history-research`)

## Trigger and prerequisites

Operations: `discovery-po-meeting-prepare-history-research`, `research.history.prepare.requested`.
A filled card `prepare-history-research-card` naming [`discovery-po-meeting-prepare-history-research`](../../../skills/research/discovery-po-meeting-prepare-history-research/SKILL.md) and its revision. Sent by Meeting Coordinator running the selected profile's meeting-preparation Skill with its published Prepare preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs `previousNotes` (the previous same-context Notes chain delivered by the caller) or an explicit first-meeting confirmation, the selected parent process's normalized question fields, read-only authority and finite limits; no future transcript is required. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-meeting-prepare-history-research`](../../../skills/research/discovery-po-meeting-prepare-history-research/SKILL.md). Load only the Prepare case and its card. Read the delivered chain only (never re-select or widen it), every unresolved question and the available later answers; keep stable note and question identities, origins and continuations; reject cycles and wrong-context continuations; deduplicate only evidence-backed same-question lineage; preserve conflicting answers and unknown answering roles. Return the parent process's normalized evidence alongside the receipt.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change. Adds the normalized questions, later-answer evidence and same-question lineage.

## Checks

- Positive: a filled card for `discovery-po-meeting-prepare-history-research` (Read the caller-delivered previous same-context Notes chain for an upcoming meeting and carry forward every still-unanswered question with its origin, later-answer checks and lineage) loads `meeting-history-researcher.prepare`
- Exclusion: a card for `discovery-po-meeting-history-research` loads `meeting-history-researcher.notes`, not this module
