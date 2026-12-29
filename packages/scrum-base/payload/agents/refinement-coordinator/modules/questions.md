# Refinement Coordinator: Answer Questions (`discovery-backlog-questions-resolve`)

## Trigger and prerequisites

Operations: `discovery-backlog-questions-resolve`, `refinement-coordinator.questions.requested`.
A filled card on ticket `answer-questions-card` naming Skill `discovery-backlog-questions-resolve`: `issue_set` of one to five issues, `question_cards[]` (card `request_id`s, or `[]` to read by item), `process_profile` with its write mode (`status` or `label`), `return_destination`, `provenance`, `origin`, `session` with the operator present and `permitted_effects`. It arrives from Flow Answer Questions through one profile variant, from the Product Owner (`po-questions-request-v1`), from Spike Coordinator (`spike-question-handoff-v1`) or from this Assistant's own *Answer Questions · direct request*. No operator present: return `blocked` naming the session; an unresolved `bindings.card_ledger`: return `blocked` with that gap; a ticket with both `questions` (deprecated v1) and `question_cards[]`: return it unexecuted naming `question_cards`. Nothing is written.

## Behavior

Follow [the Answer Questions Skill](../../../skills/refinement-coordinator/discovery-backlog-questions-resolve/SKILL.md). Check input integrity only. Read per issue, through `bindings.card_ledger`, the open question cards whose `human_escalation.item` is the issue, or only the supplied `question_cards[]`; refuse a supplied card that is closed, not escalated or escalated for another item, and never take a question from the comment thread. Show each card at the level the top Gardener recorded (`human_escalation.mark`; a `red_reason` card never as yellow). For a card that needs an `area` hop send `questions-respondent-route-v1` to Question Router (Skill `discovery-open-questions-route`, card `route-open-questions-card`). Record answers in the operator's or respondent's own words with basis, reversibility and `how_to_undo`, and confirm; a recommendation is never an answer and this Assistant never answers for another domain owner. Re-read each card: a card closed since listing refuses the handoff; otherwise hand the answer to the escalating top Gardener as a reply to the open card. Never record or relay an answer on a card; the asker resumes once from the card's `checkpoint_ref`, a yellow asker applies `how_to_undo`. Compose one answers comment per issue rendering only recorded answers (`answer.revision`; pending otherwise) and, in `status` mode, `Questions / In Progress` and `Questions / Done`, or in `label` mode the gate-label removal, and hand them to Publisher. Never write the attention mark; never edit a body or title.

## Result and recovery

Return the `answer-questions-card` output: per issue `answered`, `held` with its open and pending cards, `skipped` or `invalid_input:<reason>`; per card its `request_id`, the level shown and `answered` (recorded revision), `pending`, `open` or `refused:<reason>`; the answer handoffs with their respondents; `unnecessary_escalations[]` for the top Gardener; the comment and status or label receipts. Answers reach askers only through their cards; Spike answers never replace an accepted Resolution.

## Checks

- Positive: a filled card for `discovery-backlog-questions-resolve` (Answer the open question cards escalated to the person for the one to five issues delivered in a filled Answer Questions ticket, with the operator present) loads `refinement-coordinator.questions`
- Exclusion: a card for `discovery-po-meeting-refinement-facilitate` loads `refinement-coordinator.facilitate`, not this module
