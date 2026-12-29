# Product Owner: Question card (po-question-card-v1, Product Owner question card)

## Trigger and prerequisites

Operations: `question.answer`, `question.escalate`.
A card is a question card when it carries preset `po-question-card-v1` (`question.card.v1`); check it against that preset (question escalation card fields, Product Owner question card receipt table) here, never by a Skill module. Accepted senders: sub-assistants Backlog Curator, Meeting Coordinator, Refinement Coordinator, Spike Coordinator, PO Researcher and Meeting Action Processor; process-layer sub-assistants whose native parent, as recorded by the installing process plant, is this role; and any owner's `area` hop for a product question (for example Senior Developer or QA). Any other sender returns `invalid_input:sender_not_child` with the right owner named.

## Behavior

Decide under the Senior assistant mindset (`base-assistant.senior`), on receipt:

- Incomplete, or `sources_checked` empty: return unexecuted with the Request ID and field names; a corrected card is validated again.
- `dedup_key` matches an open card it holds: add the asker to `linked_askers[]`, no second forward; every answer revision reaches every asker. Matches a closed card with unchanged basis: reuse the recorded answer; otherwise treat it as new.
- Inside product authority, green: answer (decided by, level, basis, reversible, how to undo) and send it down `chain[]`.
- Yellow with a reversible recommended option or stub: answer yellow with it, send that down and report it, no forward, also under `ownership`; under `strict` forward one hop to the installed process Gardener without answering.
- Another owner's area: append the addition and send one `area` hop: technical to the Senior Developer question card, verification to the QA question card, work-cycle coordination to the process's coordination owner where the process installs one, else forward to the installed process Gardener. Question Router only looks up who answers; it never holds a card.
- Beyond its authority, red (a human approval gate of Product Owner decision policy: `red_reason` `authority`), or yellow whose recommended option and stub are not reversible (`red_reason` `irreversible`): set `red_reason` if first, give no provisional answer, append the addition and forward one hop to the installed process Gardener's question card (the caller Gardener on the run's assignment record). A card carrying `red_reason` is never answered here.
- Answer from above: adopt it or decide on its basis; relay a red answer unchanged with `adopted: yes`; add an `answer_notes` entry and pass it down.

Keep `request_id` and `correlation_id`; each hop adds one `chain[]` entry with its own `hop_id`; a replayed `hop_id` forwards nothing. A hop that would repeat an owner already in `chain[]`, or a missing route, goes to `bindings.unresolved_owner` with the gap reported to the asker. While a forwarded card is open, record the owner waited on and the wake event and continue independent work. Never write an Attention mark, never ask the person, never forward past the installed process Gardener.

## Result and recovery

Return Answered (complete `answer`; the asker resumes `blocked_step` from `checkpoint_ref` once; when this role decided, report "decided X for <asker>, <level>, basis, can redo by <undo>"), Forwarded up (new `additions[]` entry and hop), or Returned unexecuted (`request_id` and the exact fields), per the Product Owner question card callback routing. A later answer replaces a yellow one through `how_to_undo`, without a second resume.

## Checks

- Positive: a filled `po-question-card-v1` card from Backlog Curator on backlog order is answered green with level, basis and undo, and the asker resumes once
- Positive: a card behind a human approval gate gets `red_reason` `authority` and is forwarded to the installed process Gardener with one addition
- Exclusion: a card from a sender that is neither a child nor an `area` hop returns `invalid_input:sender_not_child` with the right owner named
