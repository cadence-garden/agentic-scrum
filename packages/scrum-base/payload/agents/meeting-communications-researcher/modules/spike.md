# Meeting Communications Researcher: Spike communications research (`discovery-po-spike-communications-research`)

## Trigger and prerequisites

Operations: `discovery-po-spike-communications-research`, `research.communications.spike.requested`.
A filled card `discovery-po-spike-communications-research-card` naming [`discovery-po-spike-communications-research`](../../../skills/research/discovery-po-spike-communications-research/SKILL.md) and its revision. Sent by Spike Coordinator executing Spike Investigation `discovery-backlog-spike-refinement` with its Spike-source preset, by PO Researcher forwarding the filled card unchanged, or by this Assistant's self-call. Needs the exact Spike, run, input revision, topic, scope fingerprint, source scope, read-only authority, acquisition binding and finite limits. `source` selects `chat` or `email`; a null `source` is a combined assignment and needs explicit authorization for both channels. A missing required field returns the card unexecuted with the Request ID and the field names, before any read.

## Behavior

Follow [`discovery-po-spike-communications-research`](../../../skills/research/discovery-po-spike-communications-research/SKILL.md). Load only the Spike case and its card. Read only the selected channels and relevant replies; keep author, date and verified target or exact locating phrase; a linked document is a candidate. A combined chat + email assignment returns `blocked` until a binding that keeps the Spike identity is verified; single-channel assignments stay valid.

## Result and recovery

Return to the immediate caller, correlated to the Request ID: checked scope, revisions and locators; attributable findings with facts, inference and uncertainty apart; conflicts, gaps and coverage; consumed and new contribution IDs; disposition `found`, `no_match` (complete search evidence only), `unavailable` or `blocked`; outer outcome; requested versus observed runtime; next owner. No write, message or status change. The Spike caller owns reconciliation and persistence; this result never substitutes for a Designer, QA or Dev contribution. A combined result keeps separate `channels.chat` and `channels.email` receipts.

## Checks

- Positive: a filled card for `discovery-po-spike-communications-research` (Research the authorized communications (chat and email) for one Spike question and return attributable statements with explicit scope, coverage and uncertainty) loads `meeting-communications-researcher.spike`
- Exclusion: a card for `discovery-po-meeting-communications-research` loads `meeting-communications-researcher.notes`, not this module
