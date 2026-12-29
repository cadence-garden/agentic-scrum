# Meeting workspace policy

This selected Scrum extension governs meeting preparation, transcript acquisition
and notes. Existing Assistant Base entry identities and PO/Publisher responsibilities
remain. Load the relevant part only; notes preparation never executes follow-ups.
The helpers are portable adapter interfaces, not native dispatch or provider proof.

## Storage and preservation

The default remains the selected tree/standalone meeting binding. An explicitly
confirmed `long-lived` profile may select one collection per output kind, with
meeting-type sections and newest-first occurrence blocks. Stable project,
collection, output-kind, meeting and contribution IDs are required. PO uses
[`planMeetingDocument`](../../scripts/scrum/meeting-workspace.cjs)
to prepare the selected occurrence while preserving unrelated history and human
content. A same-source rerun preserves even edited generated content. Changed
source may replace a contribution only when its entire current digest matches the
explicit previous digest; conflicts return for reconciliation. Never derive that
approval digest by merely reading a new human edit.

Native tabs, collapsible history, pageless layout and review dropdowns require
actual provider methods and verified readback. Capability labels in fixtures are
not live evidence. A selected collapsible profile may require pageless; confirm
that requirement for this provider and selected document. Do not change global
layout defaults. If native controls are unavailable, report the gap or request an
explicit profile change; never pretend text is a native control.

After PO accepts the complete current preimage and planned result, dispatch the
existing Publisher at the selected existing document site with an immutable
`document-batch-persistence` assignment and a separately trusted digest. Load its
[document-persist skill](cadence-resource:@cadence-garden/assistant-base/toolshed:skills/publisher/document-persist/SKILL.md),
which selects `persistDocumentBatches` for this assignment. Publisher translates
fresh positions and persists exact accepted results; it does not run the semantic
meeting planner or synthesize a new result. `saveMeetingDocument` is only an alias
to that typed persistence helper for deterministic tests/integration. Calling it
from PO is not dispatch and is not an allowed fallback. Require actual authorized
Publisher dispatch, trusted policy/lease/account verification, immutable assignment
and digest, and durable receipts; a missing route blocks the save.

Translate the accepted plan into native requests from the freshly read document, then use
[guarded batches](cadence-resource:@cadence-garden/assistant-base:docs/process/document-write-batches.md).
Apply that per-batch contract to all writes, including annotations and review
controls. Verify the complete affected document, not only the inserted text.
Rollover is a configured provider-size proposal, retaining old history and links;
verify the continuation before using it. No implicit archive, delete or rename.

## Evidence and historical coverage

[`discoverTranscripts`](../../scripts/scrum/meeting-evidence.cjs) searches only
explicitly permitted bounded sources using confirmed meeting identity, title and
occurrence. Shared locations need explicit shared-source authority. Pass finite
page/candidate/time budgets; preserve per-source pagination coverage and ambiguous
matches. Select only a unique verified match with complete coverage. Feed that
selected result to the existing transcript importer, which still verifies source
provenance and meeting identity. Missing results never expand to account-wide search.

Historical backfill is a separate explicit bounded request. `backfillQuestions`
visits newest meetings first, retains source history, merges only verified lineage,
and reports empty meetings, missing evidence and unreviewed budget remainder.
Issue closure does not answer a question. Resolution needs a specific evidenced
answer, supersession or dismissal tied to the question; uncertainty stays open.
Preserve each question and answer's originating meeting/date. A lineage match
does not let an older answer resolve a later recurrence. A resolution must name
the current question key and revision (`questionKey`, `questionRevision`), or
explicitly list all latest question snapshots in `covers: [{questionKey, revision}]`.
Its verified occurrence must be later than those questions, or the same occurrence
with evidence specifically covering them. A later date alone is not coverage.
Recompute current resolution on re-entry, including prior-only history; retain old
answers and unresolved recurrences with explicit gaps when chronology, current
revision coverage or source consistency is uncertain. Missing legacy dates require
verified source rereads rather than inferred ordering. Original evidence remains.
For normal Notes re-entry, retain existing unresolved history without silently
starting a full historical scan. `mapMeetingDomains` uses only confirmed consumer
anchors, labels, keywords and optional catchall; ancestry needs verification.
Compare against the complete permitted open-item inventory and report unmatched,
ambiguous and missing items rather than claiming full coverage.

## Notes and review

### Visible question and answer followups

For meeting/refinement followups and approved backlog answers, retain the complete
original question inventory, grouped by its original source. Preserve source
identity and revision, original numbers (including gaps), order and recognizable
question text. Two sources may both have question 2; source-qualified identity
keeps them distinct. Do not deduplicate already-published questions away, renumber
them into an answer-only list, or replace them with a reference the reader must
open merely to understand the answer. Link the original source beside each group.

Use `questionAnswerTrace` and `renderQuestionAnswers` from the existing
[meeting evidence helper](../../scripts/scrum/meeting-evidence.cjs). Supply
`{sources, answers, additionalFacts}`. Each source has `id`, `title`, verified
`evidence: {reference, revision, verified}`, `complete: true`, and its ordered
`questions: [{id, number, text}]`. The trusted caller must reread the authorized
original source to establish completeness; never reconstruct the inventory from
the supplied answers or treat a boolean as provider verification.

Each answer names `sourceId`, exact `sourceRevision`, `questionId`, original
`number` and `questionText`, plus `status`, `answer`, factual `reason` and verified
`evidence`. Cover every source question exactly once. `answered` requires an answer;
`partly-answered` requires the known answer and a reason identifying what remains;
`open` has no invented answer (`null` or empty string) and explains the evidenced
gap. All statuses require a factual reason. Invalid, duplicate, missing, extra,
renumbered or stale-revision entries stop preparation. This validates the supplied
snapshot, not the truth of an uninspected source. Existing source authority and
approval requirements still apply; an answer status never changes issue state.

The helper returns document-facing source groups and ordered rows with visible
status labels. `meetingReview({questionAnswers, ...})` exposes that model and its
Markdown projection regardless of optional layout profiles. Native document
adapters place the original question, status and answer/reason in adjacent table
cells or clearly paired blocks, retaining links and source order. Markdown uses
explicit number cells rather than ordered-list syntax, which can auto-renumber.
Answered, Partly answered and Open are readable text; underlining, color and native
controls are not required. Keep `additionalFacts: [{text, evidence}]` in a separate
section; these facts cannot replace an unanswered source question.

An additive `answer` record carries this complete input as `questionAnswers`, and
its `text` must equal `renderQuestionAnswers(questionAnswers)`. A replacement
answer block carries `questionAnswers` on the replacement change and the same
rendered text as `after`. The updater checks both the complete mapping and the
visible payload before provider calls, including when a caller supplies a freshly
hashed plan. Free-text legacy answer records require source reconciliation before
admission; ordinary decisions and non-answer field edits retain their contract.
Keep the exact validated payload inside the approved action/digest. Followups
without an action remain document content; they do not authorize updates.

Inspect the actual rendered document and Markdown comment at a realistic width:
source groups, original numbers/text, adjacent status/answer/reason, wrapping and
source links must remain clear. Preserve human edits and use existing Publisher
guarded persistence/readback; a synthetic preview is not live provider proof.

Finish notes with the exact `createActionPlan` from
[the meeting action plan helper](../../scripts/scrum/meeting-action-plan.cjs).
Include meeting/source revisions, scope and digest, and each action's evidence and
reason. Updates specify target and exact field old-to-new or additive record;
creates specify logical type, title, parent and scope; covered work includes a
verified result link. Do not infer status, assignee or type changes.

`meetingReview` builds a distinct action-review region with exact proposals,
reasons, covered results and an explicit no-action result. Review states are
awaiting, approved, discuss, hold and skip; execution outcomes remain separate.
Approval is bound to item and plan digests. Changed scope invalidates it. A native
chip is a presentation value, never authenticated reviewer evidence by itself.
Selected scan-first profiles show the outcome, evidenced counts and textual item
labels. Color never carries meaning alone. Reuse shared concise conduct and the
selected publication template; impose no fixed paragraph count, palette or shading.

Consumer lexicon/style and phrase/reference maps are optional. Use the neutral
annotation planner and preserve text, existing links, chips, headings and
accessibility. Style evidence and reference verification are required; private,
secret-bearing and ambiguous links are excluded. Human edits remain local unless
the user explicitly confirms a recurring rule and its scope. Optional sentence-per-
line and label capitalization are document-profile settings, never chat defaults.

Planning-field decisions use `proposePlanningFields` with confirmed logical-to-
provider field/value mappings. Show old-to-new and conflicts. An empty field is a
proposal opportunity, never permission. Send approved update proposals to a
separately invoked [Update authorized issue](../../skills/backlog-curator/po-backlog-delegate-publisher-issue-update/SKILL.md)
(Backlog Curator); creations/structural work still go to their existing
authoring flows. Do not apply updates while processing notes.

Provider facts and remaining runtime requirements are documented in
[provider evidence](meeting-provider-evidence.md).
