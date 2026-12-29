# Release issue notes · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Senior Developer

The card a caller fills to have every in-scope issue shipped in one release receive a "Released in <tag>" comment and Attention 🟡, with a run summary back. Send the filled card with the release (repository and tag or URL) to Senior Developer. An incomplete card comes back unexecuted with the reason. **Definition only:** the executor and dispatch bindings must be verified before a real run.

## Request · caller fills (readable part)

| Question | Answer to give |
| --- | --- |
| What is needed, and why? | Which release was published and that its issues should show it |
| Which work does it concern? | The release (repository and tag or URL), tracker repositories, issue scope (assignee, types) |
| What may be done? | One comment and Attention 🟡 per in-scope issue; no status transitions |
| What answer is expected? | Run summary: counts, commented and skipped issues, ambiguities |
| Who receives the answer? | Named caller and where the result returns |

## Reply · Senior Developer fills (readable part)

| Question | Answer to give |
| --- | --- |
| What happened? | Result, skip, block or failure in one sentence |
| What is ready? | Commented issues with comment links and Attention receipts; drafts are never shown as posted |
| What is unresolved? | Ambiguous identities, blocked issues, uncertain writes |
| Who acts next? | Named owner and next action; a recommendation is kept apart from an action taken |

The readable part stays above the agent block and must describe the same scope and outcome as the fields; a conflict blocks acceptance.

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `delivery-dev-release-issues-notes.input.v1` / `delivery-dev-release-issues-notes.output.v1`.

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
| `release_ref` | Required: release repository plus tag, `latest`, or full release URL; never a bare number |
| `tracker_repositories` | Required: tracker repositories and any confirmed cross-repository binding |
| `issue_scope` | Required: assignee filter (default `@me`), included types (default Story/feature and Bug via the Type field or label mapping), exclusions (default Chore, Spike) |
| `post_authorization` | Required: explicit authority to post |
| `comment_binding` | Required: comment authority on the tracker; Senior Developer composes the comment and hands it to Publisher |
| `attention_binding` | Required: authority to set Attention 🟡 through the same Publisher, after the comment reads back |
| `bounds`, `return_destination`, `provenance` | Required: finite bounds and fallback owner; immediate caller and correlation; initiator and, for a manual call, the routed owner request |

**Input integrity (the only validation).** Exactly one release; it exists; release and tracker repositories are readable; scope and authorization are present. Otherwise blocked or `invalid_input:<reason>`. The Skill applies `issue_scope` and never widens or chooses it.

### Caller presets

| Preset (owner) | Fixed values | Per call |
| --- | --- | --- |
| `release-issue-notes.flow.667.entry.v1` (Flow) | Initiator Flow, target, receiver | Release, tracker repositories, scope, authorization, bindings, bounds, return to the Flow |
| `release-issue-notes-direct-v1` (Senior Developer, published in the Request contract) | Initiator Assistant Senior Developer, target the Release issue notes Skill, default scope assignee `@me`, Story and Bug | Release (tag or `latest`), owner authorization, bindings, provenance, immediate return |

These are defined cases, not observed dispatches; unknown required bindings return blocked.

### Callback (Callback)

| Outcome | Content | Continuation |
| --- | --- | --- |
| Accepted (`complete`) | Full summary, read-backs and receipts, correlation, remaining gaps | Caller checks the OUT and follows only its declared continuation |
| Partial / blocked | Blocked issues and reasons, outstanding drafts, missing fields or bindings, pending owner, wake condition | Keep the checkpoint; only independent authorized work continues |
| Failed / uncertain | Observed error, effects that happened, safe checkpoint, next owner | Reconcile the affected threads before any separately permitted retry |

### Output fields

| Field | Content |
| --- | --- |
| `outcome` | `complete`, `partial`, `blocked` or `invalid_input:<reason>` |
| `release` | Canonical release URL and display tag |
| `counts` | Pull requests scanned, issues linked, in scope, commented, skipped as duplicate, skipped by scope |
| `commented[]` | Issue link, pull requests, comment link, Attention receipt |
| `skipped[]`, `ambiguities[]` | Issue or pull request with reason; unresolved repository or tracker identities |
| `partial_effects` | Uncertain publications and their reconciliation state |

Receipt, acceptance and executed continuation are separate. A duplicate reply reuses the saved disposition and repeats no effect.

</details>
