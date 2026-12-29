---
name: process-approved-meeting-notes-actions
description: Execute the actions a human approved in one reviewed Meeting Notes item (agenda placements, linked-issue comments, document changes, approved Spikes) through their proper owners, and return verified links, withheld actions and the outstanding scope. Selected by a filled Process Meeting Notes card sent to Meeting Action Processor.
---

Owner: Meeting Action Processor · Ticket: [ticket.md](ticket.md)

# Process approved Meeting Notes actions

[Meeting Action Processor](../../../agents/meeting-action-processor/core.md) executes
this Skill for one reviewed Meeting Notes item per call. It executes; it never
approves. Product Owner
keeps approval scope, product accountability and final acceptance.

Summarize Transcripts
owns synthesis and proposed actions. This Skill starts at the separate
approved-action handoff; Notes synthesis never authorizes execution.

**Invoked by:** Flow [Process Meeting Notes](../../flows/process-meeting-notes/SKILL.md)
 through exactly
one installed profile variant; Meeting Action Processor directly; Product Owner,
which delegates to and never bypasses it. A manual request reaches one of these
Assistants through the Gardener and is recorded as provenance, not as another
initiator kind. The caller owns queue selection, claims, iteration and the source
completion decision.

## Inputs and prerequisites

The caller takes the card,
fills it, attaches the reviewed Notes issue (and the transcript or document
references it cites) and sends card + inputs to Meeting Action Processor

Required: `notes`, `actions[]`, `context`, `profile`, `bindings`, `prior_effects`,
`checkpoint_ref`, the return destination, and finite overall and per-action bounds
with an attempt cap and fallback owner. An incomplete card is returned unexecuted
with the Request ID and the missing field names; nothing is written.

Input integrity only (Patterns 04 · this Skill does its own job): the Notes exist,
are readable and open, the call holds one Notes item, actions carry no duplicate
`action_id`, content is assessable and the item is not claimed by another run.
Invalid input returns to the caller untouched as `invalid_input:<reason>`.

A missing binding for one operation blocks only the actions that need it. Readable
definitions do not establish a callable binding.

## Procedure

1. **Validate the assignment.** Re-read the current Notes revision and its action
   plan, and check them with the [meeting action plan helper](../../../scripts/scrum/meeting-action-plan.cjs):
   `planDigest(plan)` equals the saved plan digest, and each approval is bound to
   its item `actionDigest` and that plan digest. Use the helper's
   review states (`awaiting`, `approved`, `discuss`, `hold`, `skip`).
   Admit only `approved` actions with an assignee; an auto-approval is `approved`
   with the confirmed policy as its approval evidence. `awaiting`, `discuss`,
   `hold` and unassigned actions are withheld with their decision owner; `skip` is
   no action. A changed digest, scope, destination or authority invalidates the
   approval.
2. **Reconcile prior effects.** For each stable `action_id`, read existing
   destination state and saved receipts. Resume only missing outputs; an uncertain
   prior effect blocks that action until reconciled.
3. **Route each admitted action to its owner** with its own correlated card
   (Request,
   Callback).
   The concrete presets live with the [Processor module](../../../agents/meeting-action-processor/modules/process-approved-actions.md).
   The route the selected profile declares (area ownership and profile routing
) decides
   whether agenda or calendar work is allowed.

   | Action kind | Receiving owner → capability | Card / preset | When |
   | --- | --- | --- | --- |
   | Agenda placement | Publisher → publication-execute | `notes-action-publish-v1` | Meeting route; domain route only with a configured, approved exception |
   | Linked-issue comment | Publisher | Processor composes the content | Each approved comment |
   | Document change | Publisher → document-persist | `notes-document-change-v1` | Each approved document change |
   | Approved research question | Spike Coordinator → Create approved Spike | `notes-approved-spike-v1` | Each approved Spike; independent questions may get separate Spikes |

   Every write goes through Publisher (Patterns 13 · Write through the Publisher):
   this Skill composes the content and hands it over, never through a CRUD card,
   a per-type write Skill or a direct tool write. In the domain route each approved
   Spike carries the needed information, affected domains with a brief reason,
   known facts, transcript links and the owner route; the investigation is not
   started here.
4. **Verify receipts.** Check each returned receipt and link against the approved
   action text, scope and destination, with readback.
5. **Return links to the Notes.** Compose the Notes return-link update (body edit
   guarded by the expected `updated_at`, human content preserved) and hand it to
   Publisher. Then return the OUT. Never change the source status.

## Effects and completion

Permitted effects: one correlated Publisher request per approved write and one
Create approved Spike request per approved research question. No status change,
queue claim, investigation start or unapproved action.

Completion is the OUT with every admitted action either `created|reused` with
a verified link and readback, or `blocked|failed` with its reason, plus withheld
actions with their decision owner and the outstanding scope. A Publisher receipt
alone does not authorize a source status transition: the caller moves the Notes to
`Meeting Notes / Done` only after all required outputs are verified. Each resulting
Spike has its own `Spike Refinement / Ready` entry.

## Recovery

Before each effect re-read the current source revision and the action disposition.
Carry the same logical `action_id` through request, receipt and Notes return. On
interruption keep verified changes, retry only the missing output within the
caller's retry limit, and continue independent actions. Never create a second Spike
or repeat a publication because a callback was delayed; a duplicate reply reuses
the saved disposition. Missing capability, a changed revision or an uncertain prior
effect blocks only the dependent action and returns to the caller with the
checkpoint, the pending owner and the wake condition.

## Communication Ticket

Card: Process Meeting Notes · Ticket contracts
(`process-approved-meeting-notes-actions.input.v1` / `.output.v1`). Callers own
their presets; this Skill owns the schema.

| Part | Fields |
| --- | --- |
| **Request** | Request ID, upstream request ID or null, operation/run/step and source issue; initiator kind `Flow` or `Assistant` and reference; target Skill and receiving Assistant with exact Skill, contract and preset revisions; scope, allowed effects and expected OUT; positive finite budget, attempt cap and used count, fallback owner; reply required and immediate return destination; urgency 1–10 or unknown (grants no permission) |
| **IN** | `notes` (reviewed reference, exact revision, transcript references) · `actions[]` (`action_id`, text, `kind` `agenda\|comment\|document_change\|spike`, review state `approved` (helper `reviewStates`), item and plan digests, assignee, destination, approval evidence (reviewer or confirmed policy); withheld listed separately) · `context` (areas with reasons, known facts, agreed constraints and research directions) · `profile` (routing mode, calendar/agenda exception) · `bindings` (verified capability per operation) · `prior_effects` (destination state and receipts per `action_id`, or verified absence) · `checkpoint_ref` |
| **OUT** | `outcome` `accepted\|partial\|blocked\|failed` with correlation and revisions · `results[]` per `action_id` (`created\|reused\|blocked\|failed`, link, receipt, readback) · `spikes[]` (Spike and Objectives links, `Spike Refinement / Ready` readback) · `notes_links` (saved revision and readback, or the gap) · `withheld[]` (disposition, decision owner) · `outstanding` (remaining work, next owner, resume condition) |
| **Callback** | Accepted: complete OUT, evidence, correlation, remaining gaps. Partial / blocked: missing or stale fields, completed items and receipts, pending owner, wake condition; checkpoint preserved. Failed / unexpected: observed error, known and uncertain effects, safe checkpoint, next owner. Receipt, acknowledgement, acceptance and continuation stay separate |

Every filled request and reply keeps a short human-readable summary above its
collapsed agent block.

## Metadata

| Setting | Contract |
| --- | --- |
| Executor | Meeting Action Processor; Product Owner keeps approval and final acceptance |
| compute | drafting |
| Batch | One admitted Notes item per invocation; per-action processing inside it |
| Bounds | Caller supplies finite overall and per-action budgets, attempt cap and fallback owner; unset limits block the affected action |
| Readiness | Authored definition only; production Publisher bindings and general issue creation are unverified; no runtime activation |
