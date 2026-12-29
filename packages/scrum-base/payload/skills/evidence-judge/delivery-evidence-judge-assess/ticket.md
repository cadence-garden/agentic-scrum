# Independent evidence judgment · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Evidence Judge

The card a caller fills to get an independent verdict on one exact revision. Attach the verbatim criteria and the raw evidence and send card + inputs to Evidence Judge. An incomplete card comes back unexecuted with the reason. **Definition only:** this contract establishes no runtime dispatch, schedule or activation; executor and dispatch bindings need verification before execution.

Participants: Senior Developer running → Evidence Judge. A manual request reaches an Assistant through the Gardener; that Assistant becomes the initiator and the request is recorded as provenance.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | An independent verdict on whether the captured evidence proves each criterion |
| Which work does it concern? | The exact revision, the verbatim criteria, and the raw evidence with the claimed mapping |
| What may be done? | Read-only judgment; no repair, no substitute evidence, no writes |
| What answer is expected? | One verdict row per criterion, missing proof and contradictions, counts |
| Who receives the answer? | The calling Assistant and its suspended verification step |

## Reply · Evidence Judge fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Judged, blocked or failed, in one sentence |
| What is ready? | The verdict table with evidence references |
| What is unresolved? | Criteria not proven, contradictions, biasing input reported |
| Who acts next? | The caller repairs or gathers evidence; it keeps completion authority |

Every filled request and reply keeps this readable summary visible above its collapsed agent block.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `evidence-judgment.input.v1` / `evidence-judgment.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID (the verification step), run/step; a retry keeps the identity |
| Caller and target | Initiator kind `Assistant`, initiator reference, target Skill, receiver Evidence Judge |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Read-only; finite budget and attempt cap |
| Return | Immediate return destination and correlation |

### Skill fields

| Field | Requirement |
| --- | --- |
| `criteria[]` | Required, verbatim |
| `evidence[]` | Required raw artifacts with capture references |
| `claimed_mapping` | Required: criterion → evidence claims |
| `revision` | Required exact fingerprint or head |
| `provenance` | Initiator and, for a manual request, the owner's request via the Gardener |
| Forbidden | Diff, plan, implementation rationale (ignored and reported) |

Input integrity is the only check. A card missing a required field returns `blocked` with the Request ID and the field names; nothing is judged. Missing or unreadable evidence is not a card error: it makes that criterion `not proven`.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `verify-evidence-judgment-v1` (Senior Developer; installed in [its preset module](../../../agents/senior-developer/modules/verify-evidence-judgment-preset.md)), running | Initiator Assistant; target; receiver; upstream card | Criteria, raw evidence, mapping and revision from the current run |

A manual request is not a separate caller: it reaches an Assistant through the Gardener and is recorded as `provenance`. No Flow preset.

Readiness: the receiver Evidence Judge is installed (`agents/evidence-judge/`, `@cadence-garden/assistant-base/toolshed` 0.1.6 or later) and the caller preset is installed on Senior Developer. Requested / not delivered: a runtime dispatch binding and an executed judgment.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| `judged` | Verdict table, counts, coverage | Caller applies its gate; any criterion not `proven` means not passed |
| `blocked` | Missing required field | Caller completes the card and resends |
| `failed` | Reason | Caller records a verification gap |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `judged`, `blocked` or `failed` |
| `verdicts[]` | Per criterion: `proven`, `not proven` or `contradicted`, evidence reference, reasoning |
| `missing_proof[]` | What evidence would be required |
| `contradictions[]` | Evidence contradicting a claim |
| `counts` | Count per verdict |
| `coverage` | Explicit coverage statement, including what stays unproven |
| `biasing_input_reported` | True when a diff, plan or rationale was supplied |

</details>
