# Meeting Communications Researcher: Manual one-time request (self-call research branch preset)

## Trigger and prerequisites

Operations: `research.communications.manual.requested`.
A bounded manual request routed from the deployment's `bindings.unresolved_owner` (directly or through PO Researcher) naming one case (Spike or Notes), its source scope, finite budget and return destination. An unbounded or multi-case request is returned with the missing fields.

## Behavior

Fill this Assistant's own research branch preset: initiator kind `Assistant`, initiator this Assistant, read-only research, the selected owned Skill and its card, and the chosen case. Supply at dispatch exact revisions, source scope, topic brief and profile, operation/run/request/upstream IDs, the authorized acquisition binding, shared evidence, finite budgets and explicit accepted/blocked/unexpected callback destinations; no unresolved value is admitted. Keep the human request as provenance and original caller; this Assistant is initiator and executor and uses the same IN/OUT without inventing a transport. Then select the case module. No queue, schedule or wider process starts implicitly.

## Result and recovery

The selected case module's result, returned to the Gardener route with the human request as provenance.

## Checks

- Positive: a filled card for `research.communications.manual.requested` loads `meeting-communications-researcher.self-call`
- Exclusion: a card for `discovery-po-meeting-communications-research` loads `meeting-communications-researcher.notes`, not this module
