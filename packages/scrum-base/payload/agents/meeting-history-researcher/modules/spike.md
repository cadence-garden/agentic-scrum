# Meeting History Researcher: Spike history research (`discovery-po-spike-history-research`)

## Trigger and prerequisites

Operations: `discovery-po-spike-history-research`, `research.history.spike.requested`.
A filled card `discovery-po-spike-history-research-card` naming [`discovery-po-spike-history-research`](../../../skills/research/discovery-po-spike-history-research/SKILL.md) and its revision. Sent by Spike Coordinator executing Spike Investigation `discovery-backlog-spike-refinement` with its Spike-source preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs the exact Spike, run, input revision, topic, scope fingerprint, source scope, read-only authority, acquisition binding and finite limits. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-spike-history-research`](../../../skills/research/discovery-po-spike-history-research/SKILL.md). Load only the Spike case and its card. Read the assigned historical records and relevant continuations; keep dates, authorship and decision provenance; separate recorded decisions from inference or silence. Do not import the Notes immediately-previous-meeting, unresolved-action or first-meeting rules.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change. The Spike caller owns reconciliation and persistence; this result never substitutes for a Designer, QA or Dev contribution.

## Checks

- Positive: a filled card for `discovery-po-spike-history-research` (Research the authorized historical records for one Spike question and separate dated, attributable prior decisions from questions that remain unresolved) loads `meeting-history-researcher.spike`
- Exclusion: a card for `discovery-po-meeting-history-research` loads `meeting-history-researcher.notes`, not this module
