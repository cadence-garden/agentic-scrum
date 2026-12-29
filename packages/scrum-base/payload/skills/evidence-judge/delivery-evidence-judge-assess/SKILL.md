---
name: delivery-evidence-judge-assess
description: Evidence Judge's read-only, blind judgment of one exact revision; it returns proven, not proven or contradicted for each verbatim criterion against raw captured evidence. Called by Senior Developer during pre-publication verification.
---

# Independent evidence judgment

Owner: Evidence Judge · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Tell the implementing developer, using only verbatim criteria and raw evidence, whether each criterion is **proven**. Author bias then cannot decide whether a change passed verification. The judge never sees the diff, plan or rationale, never collects substitute evidence, never suggests a repair and never decides completion.

**Executor.** Evidence Judge: a bounded, read-only verification delegate. This is the plant-supplied evidence judgment Skill that Evidence Judge executes. Native dispatch, model and tool profiles are caller bindings; they do not prove that an independent judge is available.

## Who calls it

No Flow calls this Skill. A manual request reaches an Assistant through the Gardener, and that Assistant becomes the initiator; the request is recorded as `provenance`, not as a third entry kind.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Pre-publication verification](../../senior-developer/delivery-dev-pr-verify/SKILL.md) (step 5), `verify-evidence-judgment-v1` (installed: [Senior Developer preset module](../../../agents/senior-developer/modules/verify-evidence-judgment-preset.md)) | Every verification run: first run, after each repair, and re-verification inside [PR Return response](../../senior-developer/delivery-dev-pr-review-respond/SKILL.md) | The verbatim Test Plan criteria, the raw evidence that the verification captured, the claimed mapping, one exact revision | The suspended verification step |
| Flow | None | — | — |

## Requirements

**Card:** [ticket.md](ticket.md). Fill it, attach the criteria and raw evidence and send card + inputs to Evidence Judge. An incomplete card returns `blocked` unexecuted, naming the missing field.

| Field | Required content |
| --- | --- |
| `criteria[]` | Verbatim acceptance criteria or Test Plan items |
| `evidence[]` | Raw screenshots, logs and command output, each with its capture reference |
| `claimed_mapping` | Which evidence the author claims proves which criterion |
| `revision` | The exact working-tree fingerprint or head the evidence belongs to |
| `return_destination` | Immediate caller and correlation |
| `provenance` | Initiator (Assistant) and, for a manual request, the owner's request routed through the Gardener |
| `bounds` | Finite budget and attempt cap |

> **Important** The card must not carry the diff, plan or implementation rationale. If it does, they are ignored and reported as biasing input.

## Procedure

1. **Check input integrity, and nothing else.** Criteria are present and verbatim, evidence items are readable, the revision is named and nothing is duplicated. Drop any diff, plan or rationale and set `biasing_input_reported`. Missing or unreadable evidence is not an error: it makes that criterion `not proven`.
2. **Judge each criterion.** Inspect the actual captured state and name the relevant region, element or output line. Check that the evidence excludes stale or unchanged behaviour for this revision.
3. **Assign one verdict per criterion:** `proven`, `not proven` or `contradicted`. Missing, unreadable or incomplete evidence is `not proven`, never a pass. Never infer unseen state or permission. An empty console is not behavioural proof. Give no repair suggestions.
4. **Return** one row per criterion (verdict, specific evidence, reasoning), the missing proof requirements, contradictions, the count for each verdict and an explicit coverage statement. If any criterion is not `proven`, the run has not passed; the caller repairs or gathers evidence and keeps completion authority.

| Action | Owner | Contract | When |
| --- | --- | --- | --- |
| None | — | — | Read-only judgment; no other owner is called and nothing is published |

```mermaid
flowchart TD
  A["Evidence Judge receives the filled judgment card"] --> B{"Card complete, revision named?"}
  B -->|No| X["Return blocked with the missing field"]
  B -->|Yes| C["Drop and report biasing input"]
  C --> D["Per criterion: inspect the captured state"]
  D --> E["Verdict: proven / not proven / contradicted"]
  E --> F["Return verdict table, counts, gaps"]
```

## Effects and completion (OUT)

| Field | Content |
| --- | --- |
| `outcome` | `judged`, `blocked` (card incomplete) or `failed` |
| `verdicts[]` | Per criterion: `proven`, `not proven` or `contradicted`, evidence reference, reasoning |
| `missing_proof[]` | Evidence that would be required |
| `contradictions[]` | Evidence that contradicts a claim |
| `counts` | Count for each verdict |
| `coverage` | Explicit statement of what the evidence did and did not cover |
| `biasing_input_reported` | True when a diff, plan or rationale was supplied |

The caller returns the verdicts unchanged and applies its own publication gate. No run has produced this output yet.

## Recovery

- A retry judges the same card again; the caller never edits verdicts.
- If independence from the author context cannot be kept, or a required binding is missing, stop and return `failed` with the concrete reason.

## Metadata

| Setting | Value |
| --- | --- |
| `agent` | evidence-judge |
| compute | adversarial |
| Batch | One revision per call; all its criteria on one card |
| Effects | None (read-only) |
| Readiness | Status `planned`: no executed judgment yet. Installed definitions: the executor Evidence Judge (`agents/evidence-judge/`, module `evidence-judge.evidence-judgment`, in `@cadence-garden/assistant-base/toolshed` 0.1.6 or later; this Skill is the plant-supplied child its Owned Skills row names) and the caller preset `verify-evidence-judgment-v1` in [Senior Developer preset module](../../../agents/senior-developer/modules/verify-evidence-judgment-preset.md). Requested / not delivered: a runtime dispatch binding for the judge and a run receipt. |

