# PO Researcher: Research extension request

## Trigger and prerequisites

Operations: `po-researcher.extension.requested`.
A request to cover a new source category or research capability, with the proposed case, input and output, procedure and owner.

## Behavior

Reuse the relevant existing specialization when it fits. A genuinely new capability needs its own accepted IN/OUT contract, procedure, routing and exclusion checks before any use; route that contract work to its owner. Never create a role, activate a Skill or widen a specialist's scope implicitly.

## Result and recovery

Either the existing specialization and Skill to use, or `blocked` naming the missing accepted contract and its owner; nothing is created or activated.

## Checks

- Positive: a filled card for `po-researcher.extension.requested` loads `po-researcher.extension-requested`
- Exclusion: a card for `po-researcher.coordinate.requested` loads `po-researcher.coordinate-requested`, not this module
