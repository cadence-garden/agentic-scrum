# Design tokens · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to learn, per file being edited, which token system governs it and which tokens to use, with unsafe moves flagged and missing tokens returned as proposals. Send the filled card with the file list and the visual property involved to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | The visual change being made and why the token system matters for it |
| Which work does it concern? | The files being edited (paths) and the property: colour, theme, typography, spacing or layout |
| What may be done? | A decision only; no edits and no new tokens |
| What answer is expected? | System per file, tokens to use, flagged risks, missing-token proposals |
| Who receives the answer? | Named caller and where the result returns |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | The per-file decision with links to the design authority it cites |
| What is unresolved? | Unmapped files, missing bindings, missing tokens |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-design-tokens.input.v1` / `delivery-dev-design-tokens.output.v1`.

### Request envelope (Request)

| Group | Caller supplies |
| --- | --- |
| Identity | Stable request ID, upstream request ID or null, operation/run/step, actual source issue; a retry keeps the identity |
| Caller and target | Initiator kind `Flow` or `Assistant` and reference, target Skill, exact Skill and contract revisions, receiver, verified dispatch binding |
| Provenance | For a manual request: the owner's request routed through the Gardener to the initiating Assistant |
| Preset | The caller's preset reference and revision |
| Scope and bounds | Allowed inputs and effects, expected OUT, finite budget, attempt cap and used count, fallback owner; no implied authority |
| Return | Reply required, immediate destination, callback correlation, allowed continuation per outcome |
| Urgency | 1–10 or unknown with source; urgency grants no permission |

### Skill fields

| Field | Requirement |
| --- | --- |
| `files[]` | Required: repository-qualified paths being edited, with base revision |
| `change_intent` | Required: visual property and semantic role being changed |
| `token_systems` | Required deployment binding: file pattern → owning token system |
| `design_authority` | Required deployment binding: token catalogues, pairing rules, accessibility bar |
| `migration_item` | Optional: the item that makes the migration itself the task; relaxes the unsafe-move checks for that item only |
| `bounds`, `return_destination`, `provenance` | Required: finite bounds and fallback owner; immediate caller and correlation; initiator and, for a manual call, the routed owner request |

**Input integrity (the only validation).** Each file exists at the stated repository and revision; both bindings are present and resolve. A missing file returns `invalid_input:<reason>`; a missing binding returns blocked. The caller decides which files are in scope.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| Implementation call (running) | Initiator Assistant, target, same owner | Files and intended change of the current step, bindings, return to the implementation checkpoint |
| `design-tokens-direct-v1` (Senior Developer, published in the Request contract) | Initiator Assistant Senior Developer, target the Design tokens Skill | Named files, intended change, bindings, provenance, immediate return |

These are defined cases, not observed dispatches; unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`decided`) | Full OUT, cited authority references, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Unmapped files, missing bindings, pending missing-token proposals, wake condition | Decided files may be used; dependent files wait |
| Failed / unexpected | Observed error, safe checkpoint, next owner | Recompute from the same revisions; no automatic escalation |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `decided`, `partial`, `blocked` or `invalid_input:<reason>` |
| `files[].system` | Owning system from `token_systems`, or `unmapped` with reason |
| `files[].tokens` | Tokens for the traced semantic role, citing the design authority |
| `risks[]` | Mixing within a component and flagged unsafe moves |
| `missing_tokens[]` | Proposals for the design authority; never added |

Receipt, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect.

</details>
