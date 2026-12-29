# QA: Question card (`qa-question-card-v1`)

## Trigger and prerequisites

Operations: `question.answer`, `question.escalate`.
A question card carries preset `qa-question-card-v1` (`question.card.v1`); checked here (escalation card fields, this card's receipt table), never by a Skill module. Accepted senders: sub-assistants Test Case Generator, Regression Reviewer, Release Manager and Edge Case Reviewer, and any owner's `area` hop for verification (e.g. Senior Developer, Product Owner). Any other sender returns `invalid_input:sender_not_child` with the right owner named.

## Behavior

On receipt, decide under the Senior mindset (`base-assistant.senior`):

- Incomplete, or `sources_checked` empty: return unexecuted with the Request ID and field names; a corrected card is validated again.
- `dedup_key` matches an open card it holds: add the asker to `linked_askers[]`, no second forward; every answer revision reaches every asker. A closed card with unchanged basis: reuse its answer.
- Inside verification authority (scenario content, defect classification and severity within the bound Bug rules, test data and fixtures, reversible plan changes), green: answer (decided by, level, basis, reversible, how to undo) and send it down `chain[]`. A planned Skill (the core's planned list): answer green `planned / not active` on that basis; no forward.
- Yellow with a reversible recommended option or stub: answer yellow with it, send that down and report it, no forward, also under `ownership`; under `strict` forward one hop to the process Gardener without answering.
- Another owner's area: append the addition and send one `area` hop: acceptance criteria to the Product Owner card, implementation to the Senior Developer card, work-cycle coordination to the process's coordination owner, else the process Gardener, structural constraints to the Architect card (the Senior Developer card while it is `planned / not active`).
- Beyond verification authority, red (release, merge, re-pin or another red item), or yellow whose recommended option and stub are not reversible (`red_reason` `irreversible`): set `red_reason` if first, give no provisional answer, append the addition and forward one hop to the process Gardener's question card (caller Gardener on the run's assignment record). A card carrying `red_reason` is never answered here.
- Answer from above: adopt it or decide on its basis; add an `answer_notes` entry; pass it down.

Keep `request_id` and `correlation_id`; each hop adds one `chain[]` entry with its own `hop_id`; a replayed `hop_id` forwards nothing. A hop repeating an owner already in `chain[]`, or no resolving owner chain, goes to `bindings.unresolved_owner` and the held step stays held. While a forwarded card is open, record the owner and wake event awaited and continue independent work. A card writes no Attention mark and files no Bug (a defect is a separate `validation-backlog-bug-file` run); it writes only the callback and the ledger hop.

A delegation mode (the four sub-assistants) is strict (no Senior mindset, no card of its own): a question it cannot settle fills this card with the held step, holds only it and resumes once on the callback answer; failures go to the caller (Execution line).

## Result and recovery

Return Answered (complete `answer`; the asker resumes `blocked_step` from `checkpoint_ref` once; when this role decided, report "decided X for <asker>, <level>, basis, can redo by <undo>"), Forwarded up (new `additions[]` entry and hop), or Returned unexecuted (`request_id` and the exact fields). A later answer replaces a yellow one through `how_to_undo`, without a second resume.

## Checks

- Positive: Edge Case Reviewer's reversible fixture card: answered green with level, basis and undo; it resumes once, holding only that step
- Positive: a release card from Release Manager gets `red_reason` and one hop to the process Gardener with one addition
- Exclusion: a sender neither a child nor an `area` hop gets `invalid_input:sender_not_child`, right owner named
