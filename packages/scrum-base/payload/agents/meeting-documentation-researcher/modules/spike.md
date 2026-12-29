# Meeting Documentation Researcher: Spike documentation research (`discovery-po-spike-documentation-research`)

## Trigger and prerequisites

Operations: `discovery-po-spike-documentation-research`, `research.documentation.spike.requested`.
A filled card `discovery-po-spike-documentation-research-card` naming [`discovery-po-spike-documentation-research`](../../../skills/research/discovery-po-spike-documentation-research/SKILL.md) and its revision. Sent by Spike Coordinator executing Spike Investigation `discovery-backlog-spike-refinement` with its Spike-source preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs the exact Spike, run, input revision, topic, scope fingerprint, source scope, read-only authority, acquisition binding and finite limits. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-spike-documentation-research`](../../../skills/research/discovery-po-spike-documentation-research/SKILL.md). Load only the Spike case and its card; Notes and Prepare rules stay unloaded. Read the assigned documents and verify actual passages; a link is a candidate until checked. Keep source versions and evidenced acceptance or obsolescence; never infer content from a title, index or message.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change. The Spike caller owns reconciliation and persistence; this result never substitutes for a Designer, QA or Dev contribution.

## Checks

- Positive: a filled card for `discovery-po-spike-documentation-research` (Research the authorized project documentation for one Spike question and return the passages that support or qualify its conclusions, with contradictions and gaps) loads `meeting-documentation-researcher.spike`
- Exclusion: a card for `discovery-po-meeting-documentation-research` loads `meeting-documentation-researcher.notes`, not this module
