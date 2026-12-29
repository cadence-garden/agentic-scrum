# Architect: Question card (arch-question-card-v1, Architect question card)

## Trigger and prerequisites

Operations: `question.answer`, `question.escalate`.
A question card carries preset `arch-question-card-v1` (`question.card.v1`); check it here against that preset (question escalation card fields, Architect question card receipt table), never by a Skill module. Check the sender first. Accepted: `area` hops from QA (structural constraints); no sub-assistants today. A card from Senior Developer (it consults this role through specialist delegation) or any other sender returns `invalid_input:sender_not_child` with the right route named. While this role is `planned / not active`, a card from an accepted sender returns unanswered with its `request_id` and `planned / not active` (not `invalid_input:kind_disabled`); nothing is forwarded, and the sender resends it to the Senior Developer question card with `correlation_id` unchanged.

## Behavior

Once active, decide under the Senior assistant mindset (`base-assistant.senior`), on receipt:

- Incomplete, or `sources_checked` empty: return unexecuted with the Request ID and field names; a corrected card is validated again.
- `dedup_key` matches an open card it holds: add the asker to `linked_askers[]`, no second forward; every answer revision reaches every asker. A closed card with unchanged basis: reuse its answer; else it is new.
- Inside its authority (recorded ADRs, documented constraints, current system structure; reversible structural recommendations inside one Story's scope), green: answer (decided by, level, basis, reversible, how to undo) and send it down `chain[]`.
- Yellow (for example a new cross-module recommendation) with a reversible recommended option or stub: answer yellow with it, send that down and report it, no forward, also under `ownership`; under `strict` forward one hop to the Senior Developer question card without answering.
- Product question: never decided here; append the addition and send one `area` hop to the Product Owner question card. Another owner's area also goes as one `area` hop to that owner.
- Beyond its authority, or a red row: set `red_reason` if first, append the addition (context, sources added, recommendation) and forward one hop to the Senior Developer question card. A card carrying `red_reason` is never answered here.
- Answer from above: adopt it or decide on its basis; add an `answer_notes` entry; pass it down.

Keep `request_id` and `correlation_id`; each hop adds one `chain[]` entry with its own `hop_id`; a replayed `hop_id` forwards nothing. A forward that would add an owner already in `chain[]` is not added and goes to `bindings.unresolved_owner`. While a forwarded card is open, record the owner waited on and the wake event and continue independent work.

## Result and recovery

Return Answered (complete `answer`; the asker resumes `blocked_step` from `checkpoint_ref` once; when this role decided, report "decided X for <asker>, <level>, basis, can redo by <undo>"), Forwarded up (new `additions[]` entry and hop), or Returned unexecuted (`request_id` and the exact fields, or `planned / not active` while inactive), per the Architect question card callback routing. A later answer replaces a yellow one through `how_to_undo`, without a second resume.

## Checks

- Positive: while inactive, a filled `arch-question-card-v1` card from QA returns `planned / not active` with its `request_id`, and nothing is forwarded
- Exclusion: a card from Senior Developer, or from any sender not listed, returns `invalid_input:sender_not_child` with the right route named
