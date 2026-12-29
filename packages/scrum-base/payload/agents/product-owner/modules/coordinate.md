# Product Owner: Delegate work and take product decisions

## Trigger and prerequisites

Operations: `product-owner.coordinate.requested`.
Work that needs a product view, from a Flow (Refine Backlog, Answer Questions, Refine Spikes, Promote Spikes, Summarize Transcripts, Process Meeting Notes), a sub-assistant result, a report from PO Researcher or a person's request passed on by the Gardener. Each outgoing call needs the target Skill's card from its Requirements block, a stable Request ID, initiator `Assistant` this Assistant, exact revisions, approved scope and positive finite limits; a missing value stops that call.

## Behavior

Pick the owner by case and fill this role's preset (Request standard / Callback standard): refine 1-5 chosen issues to Refinement Coordinator via `discovery-meeting-refinement-hold` on `refinement-card` (`po-refine-request-v1`); question cards escalated to the person on up to five issues, as `question_cards[]`, to Refinement Coordinator via `discovery-backlog-questions-resolve` on `answer-questions-card` (`po-questions-request-v1`); this role's own open questions to Question Router via `discovery-open-questions-route` on `route-open-questions-card` (`po-question-route-direct-v1`); a transcript into Notes to Meeting Coordinator via `discovery-meeting-notes-process` on `summarize-transcripts-card` (`po-notes-request-v1`); approved Notes actions to Meeting Action Processor via `process-approved-meeting-notes-actions` on `process-meeting-notes-card` (`po-notes-actions-request-v1`); an approved research question to Spike Coordinator via `discovery-spike-backlog-spike-create` on `create-approved-spike-card` (`po-spike-create-request-v1`); an accepted Resolution to Backlog Curator via `discovery-backlog-spike-promote` on `promote-spikes-card` (`po-promote-request-v1`); a Chore's technical description to Senior Developer via `discovery-dev-technical-description-draft` on `technical-description-card` (`po-technical-description-v1`); a document audit to Documentation Maintainer via `role-docs-maintain` on `role-docs-maintain-card` (`po-docs-maintain-direct-v1`). Profile requests (curation, status, meeting preparation) use presets from the process additions. Decide on returns: accept or reject a Spike Resolution and give the decision back to Spike Coordinator; accept or reject each documentation proposal; classify each Researcher finding; name the owner when routing evidence is unclear. A product question beyond its authority goes on the installed process Gardener's question card; a missing route or a repeated hop goes to the deployment's `bindings.unresolved_owner`.

## Result and recovery

The sent preset with its Request ID and the owner's returned result, or the product decision with its evidence; gaps and the next owner are named. Progress and stop points live in the request and its callback checkpoint, not only in the conversation.

## Checks

- Positive: a filled card for `product-owner.coordinate.requested` loads `product-owner.coordinate`
- Exclusion: a card for `discovery-po-meeting-refinement-resolve` loads `product-owner.refinement-resolve`, not this module
