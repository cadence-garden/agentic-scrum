# Meeting History Researcher: Source acquisition preset (Source Reader)

## Trigger and prerequisites

Operations: `research.history.source.acquire`.
An executing owned Skill needs a **new** authorized read that the received card does not already supply as verified unchanged input, and the card's `acquisitionBinding` names this Assistant's own site and policy revision. No site, no Reader dispatch or no finite read limits: stop the dependent read and return `blocked` with the gap.

## Behavior

This Assistant is the caller of Source Reader and owns this preset; it never reads around Reader and never widens the scope it received. Target Skill `source-read` (card `bounded-source-read-card`); fill it and send card + inputs to Source Reader. Initiator: `Assistant` this Assistant, while executing `discovery-po-spike-history-research`, `discovery-po-meeting-history-research` or `discovery-po-meeting-prepare-history-research`; upstream Flow/Assistant identity and request IDs are preserved. Attached inputs: exact site and caller policy, adapter and selectors, project/account/source identity, revisions and the separately trusted assignment digest. Bounds: read-only; positive finite read, item, byte, time and attempt limits taken from the received card, never larger. Reader fetches mechanically; query design, source selection and interpretation stay here.

## Result and recovery

Reader returns to this Assistant at the suspended checkpoint: exact text, provenance and completeness, or an explicit gap. A failed read is `unavailable` with its gap, never `no_match`; missing Reader dispatch is `blocked`, never an inline substitute read.

## Checks

- Positive: a filled card for `research.history.source.acquire` loads `meeting-history-researcher.source-acquisition`
- Exclusion: a card for `discovery-po-meeting-history-research` loads `meeting-history-researcher.notes`, not this module
