# Create source-linked Meeting Notes · Ticket contracts

Skill: [SKILL.md](SKILL.md) · Receiver: Meeting Coordinator

<!-- Installed copy of the card. Change the source card first, then re-sync this file. -->

**This is the card for — callers take this template, fill it, attach the transcript, topic draft, four research dispositions and current Notes (or verified absence), and send card + inputs to Meeting Coordinator. An incomplete card is returned unexecuted with a reason.**

## What this ticket is for

Reconcile one meeting's transcript, topic draft and research into one readable Notes document and save it through Publisher, or return a recoverable draft and the exact gap.

**Participants:** Meeting Coordinator executing Notes (same owner, preset `notes-assessment-v1`), or an Assistant that received a manual one-time request through the Gardener (provenance). Flows reach this Skill only. The caller forms the input; the Skill does only synthesis and the requested save and validates input integrity only.

**Required fields:** transcript and meeting identity · topic draft · four research dispositions · `priorNotes` or verified first-run absence · action lineage · destination and save authority (or draft-only) · finite bounds · return destination and provenance (shared envelope).

### Human-readable request · caller fills

| Question | Information to provide |
| --- | --- |
| What is needed, and why? | Which meeting needs Notes reconciled and what they are for |
| What work does this concern? | The transcript, topic draft, research results and current Notes. Use descriptive links to the actual items. |
| What may be done? | Where the Notes may be saved (or draft only) and meaningful limits in ordinary language |
| What answer is expected? | Saved Notes with readback (or a draft and the save gap), research coverage and open actions |
| Who receives the answer? | Named caller and return location; expected next decision |

### Human-readable reply · receiver fills

| Question | Information to provide |
| --- | --- |
| What happened? | Result, skipped work, block or failure in one clear sentence |
| What is ready? | Saved Notes with evidence links; a draft is not presented as saved, and a saved draft is not human approval |
| What remains unresolved? | Missing research, unanswered questions, unsaved outputs and partial effects |
| Who does what next? | Named owner and next action |

Every filled request and reply keeps this readable summary visible above its collapsed agent block.

<details><summary><strong>Agent contract</strong> (input/output, validation and callback; <a href="">template</a>)</summary>

**Request:** ask Meeting Coordinator to reconcile the supplied transcript, topic draft and research into one readable Notes document, preserving human edits, decisions and unresolved actions. Return verified save evidence or a recoverable draft and exact gap.

**Reply:** Reconciled Notes/draft and source references, research coverage, unresolved actions/annotations/holds, proposed action handoff, exact document identity/revision/readback or draft/partial/save gap, and next owner/checkpoint. A saved draft is not human approval. State the observed outcome, evidence, remaining work and responsible next owner in plain language above the structured return.

Reusable child contract of discovery-po-meeting-assessment-create; inherits the full Request and Callback protocols and applicable rules. This defines reusable messages; it is not a filled invocation or runtime result. Concrete presets and actual request instances remain with their initiating Flow or Assistant/source Run.

**Scope:** Synthesis and the requested Notes save only. Meeting Coordinator accepts content; the existing Publisher performs the exact notes.document persistence assignment. No commit/push, tracker comment/issue creation, email, follow-up execution or automatic approval.

<details><summary>Typed input/output pair · v1 (<a href="">Request</a>; <a href="">Callback</a>)</summary>

The schema below describes reusable messages, not filled instance values. `reference`/`revision` identify retrievable exact sources; a declared digest or schema is not evidence of actual loading. The initiating Flow or Assistant fills its own preset, owner validates the required IN before effects, and the caller checks OUT before acceptance. Keep upstream and immediate return chains distinct. Urgency/Emergency does not widen permissions or bypass holds.

Machine-readable schema: [discovery-po-meeting-assessment-create.ticket.schema.json](../../../schemas/discovery-po-meeting-assessment-create.ticket.schema.json).

### Semantic validation beyond structure

Account for exactly one disposition for each of backlog, documentation, history and communications; missing_response never counts as a search. priorNotes=null needs verifiedFirstRunAbsence; unreadable is not absent. destination=null is valid only for draft_only/save-gap handling, never an alternate destination. A saved result needs document identity/revision and actual content/readback evidence. Preserve humanApprovalGranted=false. Source statements authorizing the requested save do not authorize another document or destination.

Retain the inherited protocol’s source/standard references, optional precedent/loop extensions and caller-owned callback map. A consuming adapter may compose this domain pair with the full inherited envelope; it must not silently drop additional required fields. Runtime schema enforcement is unverified by authoring.

### Callback outcomes and recovery

| Outcome | Required caller check and continuation |
| --- | --- |
| Verified success |Check request/operation/source/revision, every required output and actual evidence. Record acceptance separately from delivery, then execute only the predeclared permitted continuation once. |
| Draft / waiting / partial / blocked |Use only outcomes supported by this Skill. Retain successful and uncertain effects, exact missing input/capability, remaining budget/checkpoint, next owner and wake condition. Continue independent authorized work. |
| Failed / unexpected / cancelled |Preserve observed errors, raw evidence and state. No automatic retry, upgrade, alternate destination or fabricated response. Reconcile before any expressly authorized recovery. |
| Duplicate / delayed / stale |Match stable request/operation and input revisions; reuse saved result/receipt and do not repeat confirmed effects or continuation. A changed candidate/input is not silently treated as the same result. |

On receipt of a reply-required request, persist’s callback queue entry immediately. Each caller retains its own return destination and receipt even when compatible work is combined. Ready callbacks follow arrival order without a waiting earlier entry blocking later ready replies; delivery uncertainty remains pending until reconciled. Original and immediate caller correlation survives delegation.

</details>

</details>

**Exemplar:** Refinement · Ticket contracts (card exemplar; the Skill exemplar is Skill · discovery-meeting-refinement-hold, label `cadence-exemplar`).
