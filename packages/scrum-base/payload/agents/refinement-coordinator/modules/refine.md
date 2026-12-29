# Refinement Coordinator: Refinement entry (`discovery-meeting-refinement-hold`)

## Trigger and prerequisites

Operations: `discovery-meeting-refinement-hold`, `refinement-coordinator.refine.requested`.
A filled card on ticket `refinement-card` naming Skill `discovery-meeting-refinement-hold`: `issue_set` of one to five issues with revisions, `process_profile`, `return_destination`, `provenance`, `requested_scope`, `acceptance_sources` and `contribution_bindings`, plus finite bounds. It arrives from Flow Refine Backlog or a profile variant (`refinement.flow.172.entry.v1`), from the Product Owner (`po-refine-request-v1`), from a composing process's tree run (its own preset) or from this Assistant's own *Refine selected work · direct request*, where the Coordinator forms the set (at most five) from the named issues or a query the request scopes, and records a manual request from the Gardener as provenance. A missing required field returns the Request ID and the field names; nothing is written.

## Behavior

Follow [`discovery-meeting-refinement-hold`](../../../skills/refinement-coordinator/discovery-meeting-refinement-hold/SKILL.md). Check input integrity only and return a failing issue untouched as `invalid_input:<reason>`; never select, filter or reorder. Refine each admitted issue on its own: `Refinement / In Progress` at its start, contributions through the facilitate module (Dev first, then QA with the Dev predecessor), a completeness check, then `refine-po-resolution-v1` to the Product Owner only on a complete set. Architect stays disabled: `refine-arch-review-v1` is never sent. Keep QA's comment link and revision with the result. Compose comments, Story Points and the per-item status writes and hand them to Publisher; `Refinement / Done` only when the item's decision is recorded and read back. Contribution comments keep their numbered questions for the Product Owner resolution; each question still open at the hold becomes one question card on the Product Owner question card (`po-question-card-v1`) with `sources_checked`, options, recommendation, held step and checkpoint. Report `QUESTION_SENT` per card, record `waiting_on_cards[]` at the checkpoint and resume once when every card has an answer or `stub_if_unanswered` applies past `answer_by`; a replacing answer applies `how_to_undo`, without a second resume. The profile's `questions_comment` is `none` by default (no comment); `render` writes one comment through Publisher listing exactly the filed cards' `request_id`s. Attention is never written here.

## Result and recovery

Return the `refinement-card` output to the immediate caller: one result per delivered issue (`refined`, `blocked`, `partial`, `incomplete` with the pending contributor, or `invalid_input:<reason>`), every contributor's disposition, the Product Owner decision or the accept/revise/defer recommendation, `question_cards[]` (the `request_id`s of the cards filed at a hold; never a free-text question list), the QA plan reference, an eligible estimate or null with the reason, the status receipts and a checkpoint for unfinished issues of this set.

## Checks

- Positive: a filled card for `discovery-meeting-refinement-hold` (Refine the one to five issues delivered in a filled Refinement ticket) loads `refinement-coordinator.refine`
- Exclusion: a card for `discovery-po-meeting-refinement-facilitate` loads `refinement-coordinator.facilitate`, not this module
