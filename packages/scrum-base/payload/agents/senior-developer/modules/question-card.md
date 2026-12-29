# Senior Developer: Question card (`sdev-question-card-v1`)

## Trigger and prerequisites

Operations: `question.answer`, `question.escalate`.
A question card carries preset `sdev-question-card-v1` (`question.card.v1`); check it here against that preset (escalation card fields, this card's receipt table), never by a Skill module. Accepted senders: children (Architect once active, Fullstack, Frontend, Backend Developer, Implementation Planner, Technical Reviewer), and any owner's `area` hop for a technical question (for example Product Owner or QA). Any other sender returns `invalid_input:sender_not_child` with the right owner named.

## Behavior

On receipt, decide under the Senior mindset (`base-assistant.senior`):

- Incomplete, or `sources_checked` empty: return unexecuted with the Request ID and field names; a corrected card is validated again.
- `dedup_key` matches an open card it holds: add the asker to `linked_askers[]`, no second forward; every answer revision reaches every asker. A closed card with unchanged basis: reuse its answer; else it is new.
- Inside technical authority (plan, approach, repository conventions, reversible technical choices, fixes for the Story's result, architecture and dependency inside the admitted Story), green: answer (decided by, level, basis, reversible, how to undo) and send it down `chain[]`.
- Architecture: decide it in the Story (Architect consulted through specialist delegation once active); never send a card to the Architect; a card the Architect returned `planned / not active` and resent here is handled here.
- Yellow with a reversible recommended option or stub: answer yellow with it, send that down and report it, no forward, also under `ownership`; under `strict` forward one hop to the installed process Gardener without answering.
- Another owner's area: append the addition and send one `area` hop: acceptance criteria or product scope to the Product Owner card, verification scope to the QA card, work-cycle coordination to the process's coordination owner where installed, else to the installed process Gardener. Question Router never holds a card.
- Beyond technical authority, red (merge, release or another red item), or yellow whose recommended option and stub are not reversible: set `red_reason` if first, give no provisional answer, append the addition and forward one hop to the installed process Gardener's question card (caller Gardener on the run's assignment record). A card carrying `red_reason` is never answered here.
- Answer from above: adopt it or decide on its basis; add an `answer_notes` entry; pass it down.

Keep `request_id` and `correlation_id` (a changed `correlation_id` is a mismatch); each hop adds one `chain[]` entry with its own `hop_id`; a replayed `hop_id` forwards nothing. A hop repeating an owner already in `chain[]`, or no resolving owner chain, goes to `bindings.unresolved_owner` and the held step stays held. While a forwarded card is open, record the owner waited on and the wake event and continue independent work.

## Result and recovery

Return Answered (complete `answer`; the asker resumes `blocked_step` from `checkpoint_ref` once; when this role decided, report "decided X for <asker>, <level>, basis, can redo by <undo>"), Forwarded up (new `additions[]` entry and hop), or Returned unexecuted (`request_id` and the exact fields), per this card's callback routing. A later answer replaces a yellow one through `how_to_undo`, without a second resume.

## Checks

- Positive: a filled `sdev-question-card-v1` card from Backend Developer on an implementation approach in an admitted Story is answered green with level, basis and undo; the asker resumes once
- Positive: a merge or release card gets `red_reason` and is forwarded one hop to the installed process Gardener with one addition
- Exclusion: a card from a sender that is neither a child nor an `area` hop returns `invalid_input:sender_not_child` with the right owner named
