# Release-line port · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have one change from the default branch ported to one maintained release line by translation, verified in the line's tree and opened as a pull request against the release base. Send the filled card with the source change and the target line to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which change must also ship on which release line, and why |
| Which work does it concern? | The source change (pull request), the release line and the item it addresses |
| What may be done? | Local branch and commits in the release tree; the push and one pull request as publication requests to Publisher; nothing beyond the original change |
| What answer is expected? | Pull request link, path translations, test results and named skips |
| Who receives the answer? | Named caller and where the result returns |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | Branch and read-back pull request with test evidence; a drafted body is never shown as opened |
| What is unresolved? | Failing tests, missing bindings, unmapped paths, partial effects |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-release-line-port.input.v1` / `delivery-dev-release-line-port.output.v1`.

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
| `source_change` | Required: repository-qualified pull request on the default branch, merged or open with a completed review |
| `release_line` | Required unless exactly one line exists |
| `release_lines` | Required binding: base branch, working tree and `branch_suffix` per line |
| `layout_map` | Required binding: default-branch path → release-line path for that line |
| `addressed_item` | Required: the issue the change addresses, named in the pull request body |
| `pr_binding` | Required: authority to open the pull request; Senior Developer composes it and hands it to Publisher |
| `bounds`, `return_destination`, `provenance` | Required: finite bounds and fallback owner; immediate caller and correlation; initiator and, for a manual call, the routed owner request |

**Input integrity (the only validation).** The source change exists and is merged, or open with a completed review; the line is named or unique; its working tree exists and is clean; bindings resolve. Otherwise blocked or `invalid_input:<reason>`.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `release-line-port-direct-v1` inside Story delivery (Senior Developer) | Initiator Assistant Senior Developer, target the Release line port Skill, same owner | Source change from the ship run, explicit release target, bindings, addressed item, return to the Story delivery checkpoint |
| `release-line-port-direct-v1` direct (Senior Developer, published in the Request contract) | Initiator Assistant Senior Developer, target the Release line port Skill | Source change, release line, bindings, addressed item, provenance, immediate return |

These are defined cases, not observed dispatches; unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`ported`) | Full OUT, pull request read-back, test evidence, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Failing tests, outstanding drafted body, missing fields or bindings, pending owner, wake condition | Keep the branch and checkpoint; only independent authorized work continues |
| Failed / uncertain | Observed error, effects that happened (branch, push, PR), safe checkpoint, next owner | Reconcile branch and pull request state before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `ported`, `partial`, `blocked` or `invalid_input:<reason>` |
| `branch` | Port branch name in the release tree |
| `pr_ref` | Pull request against the release base, read back, or null with the outstanding drafted body |
| `translations[]` | Source path → release path, or re-expressed behaviour where unmapped |
| `skips[]` | Skipped tests or fixtures with reasons |
| `tests` | Command and result in the release tree |
| `line_behaviour_kept` | Line-specific behaviour preserved, or none |

Receipt, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect.

</details>
