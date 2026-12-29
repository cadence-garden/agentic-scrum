# Meeting Action Processor: Process approved Meeting Notes actions

## Trigger and prerequisites

Operations: `process-approved-meeting-notes-actions`, `meeting-action-processor.action.requested`.
A filled card on ticket naming Skill, from Flow Process Meeting Notes (through one profile variant), from Product Owner (preset `po-notes-actions-request-v1`), or a direct request (a Gardener manual request is recorded as provenance). Required: `notes` (reviewed Notes reference and exact revision), `actions[]` (stable `action_id`, kind, disposition, assignee, destination, approval evidence), `context`, `profile` (with its declared routing mode), `bindings`, `prior_effects`, `checkpoint_ref`, `return_destination`, finite overall and per-action bounds, attempt cap and fallback owner. A missing required field returns the card unexecuted with the Request ID and the field names.

## Behavior

Follow [`process-approved-meeting-notes-actions`](../../../skills/meetings/process-approved-meeting-notes-actions/SKILL.md): validate approvals against the current Notes revision, reconcile prior effects per `action_id`, route each admitted action to its owner, verify receipts against the approved text, scope and destination, then hand the verified Notes return links to Publisher. Action handoff presets (each inherits Request and Callback; initiator kind `Assistant`, initiator, return to at the suspended checkpoint, filled request recorded before dispatch):
- `notes-action-publish-v1`: Publisher executes publication-execute with card for one approved agenda placement (payload and digest, destination identity, permitted operation, revision guards, required readback).
- Other writes through Publisher: one approved linked-issue comment (exact bytes, digest, dedupe marker, live revision guard; byte-exact readback) and the Notes return-link update (body edit with the expected `updated_at`, human content preserved; saved revision and readback).
- `notes-document-change-v1`: Publisher executes document-persist with contract for one approved document change (content and digest, expected revision, authority and lease).
- `notes-approved-spike-v1`: Spike Coordinator executes Create approved Spike with card for one approved research question (Notes revision and action ID, question, areas with reasons, known facts, profile route, dedupe key). Profile routing follows as the selected profile declares it: the meeting route executes approved agenda placements and linked-issue comments; the domain route carries the needed information, affected domains, known facts and owner route in each approved Spike, with calendar or agenda work only under a separately configured and approved exception. Preserve `Auto-approved` (within policy) and `Awaiting decision` dispositions.

## Result and recovery

Return the OUT to the immediate return destination: `outcome` (`accepted|partial|blocked|failed`) with request correlation and exact revisions, `results[]` per `action_id` with link, receipt and readback, `spikes[]`, `notes_links`, `withheld[]` with decision owner and `outstanding` with next owner and resume condition. On interruption keep verified changes, retry only missing outputs within the caller's retry limit and continue independent actions. A Publisher receipt alone never completes the source; the caller decides `Meeting Notes / Done`.

## Checks

- Positive: a filled card for `process-approved-meeting-notes-actions` (Execute the actions a human approved in one reviewed Meeting Notes item (agenda placements, linked-issue comments, document changes, approved Spikes) through their proper owners, and return verified links, withheld actions and the outstanding scope) loads `meeting-action-processor.process-approved-actions`
- Exclusion: a request outside this role's owned capabilities loads no module of this role
