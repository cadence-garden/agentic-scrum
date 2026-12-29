# Run the Scrum Master

The role is disabled in a new project. The included runner supports manual invocation, lifecycle control, event delivery, receipt reconciliation and due-time checks. No daemon, GitHub App or scheduled job is installed. Choose a trusted project-owned tracker adapter before enabling live work.

## Reproduce a local cycle

From the source checkout, copy the two files in `.cadence/scrum/examples` named `scrum-master.example.json` and `fixture-adapter.cjs` into a writable directory. Set `CONFIG` below to the copied JSON file. The fixture writes its synthetic receipts alongside the example and does not contact a provider.

```sh
node scripts/scrum/scrum-master-runner.cjs enable "$CONFIG"
node scripts/scrum/scrum-master-runner.cjs invoke "$CONFIG" change-001
node scripts/scrum/scrum-master-runner.cjs invoke "$CONFIG" change-001
node scripts/scrum/scrum-master-runner.cjs wake "$CONFIG"
node scripts/scrum/scrum-master-runner.cjs disable "$CONFIG"
node scripts/scrum/scrum-master-runner.cjs resume "$CONFIG"
node scripts/scrum/scrum-master-runner.cjs status "$CONFIG"
```

For the installed package use `cadence-plant scrum-master <operation> <config> [event-id]`. The second invoke returns `duplicate-event`. A due wake rereads current state. A premature wake returns `not-due`. Disabled runs dispatch nothing. Resume preserves prior receipts, makes a recovery wake due, and rechecks the tracker and pending requests on the next event or wake.

## Bind real execution

For a foreground worker, run `cadence-plant scrum-master serve <config>` in an authorized process. It watches `stateDirectory/events` for atomically delivered JSON files containing a stable `id`, drains retained events on startup, and calls recovery at the configured interval. Pending or disabled events are retained. Stop it with SIGINT/SIGTERM. Deployment, webhook transport and supervision across restarts remain host responsibilities. An existing host scheduler may instead call the one-shot commands.

The project owns `stateDirectory` on a local persistent filesystem, one logical writer set per project, trusted adapter path, tracker reference, PO, specialist roles, refinement batch (1–5), and action budget per invocation. The base recovery cadence is hourly; an operator may configure a different interval independently of the board iteration calendar. Connect authorized tracker transitions to `invoke` with durable event IDs. Configure the host to call `wake` on schedule; enable/disable controls admission even if an existing host timer still fires. Multiple hosts need a shared transactional worker/lease and receipt store before deployment. Inspect an abandoned local lock and pending external receipt before supervised recovery.

The synchronous adapter implements:

- `snapshot(tracker)` returns a verified, complete snapshot bound to project and tracker. Include active and upcoming iteration IDs, an iteration revision when a slot is absent, the current priority revision and matching confirmation, ordered eligible refinement items, all currently active refinement issue IDs (`refinementActive`), terminal refinement items and their admitted revisions (`refinementFinished`), and active work stages. Each work item has a stable ID, actionable revision, gate state and in-progress state. Include `planPending` and `planRevision` for a needed plan, and `limit: {blocked, evidence}` for observed provider limits.
- `lookup(key)` returns a verified receipt with the same key and stable reference, or precisely `null` for verified absence. Throw on unreadable history. An empty response with unknown provenance cannot authorize retry.
- `dispatch(request)` rechecks authority, item eligibility and the confirmed iteration/priority revision against current tracker state, then invokes the bound PO or specialist. PO handles priority confirmation, refinement and the existing planning flow with its approval gate. It performs Dev/QA contribution handoffs through the selected refinement contract. Delivery/review requests go to the appropriate specialist. Return `{accepted:true}` only after idempotent acceptance; receipts must be queryable after an uncertain result. Preserve the configured model, budget and approval limits. A dispatch receipt is never completion evidence.

A missing iteration creates a PO proposal. Existing active/upcoming IDs remain untouched; duplicate or ambiguous slots stop the run. A fresh priority revision requires confirmation before a plan is requested. Count externally active and receipted unfinished refinement work toward the configured limit of at most five. Admit at most one batch into the remaining slots and cap total actions per invocation. Count consumption from verified provider evidence; checkpoint limits and missing bindings without inventing a reset or buying extra capacity.

## Projects with concurrent iteration lines

The default supports one current iteration and one successor and accepts the existing snapshot format. To authorize two concurrent lines, for example, set `"iterationLines": ["main", "maintenance"]` in the trusted project configuration. The number of configured names limits the active and upcoming slots. Only the operator can change this configuration. An event or tracker snapshot cannot add lines.

Supply the complete flat `active` and `upcoming` ID lists and one snapshot record per configured line, in any order. Each record explicitly pairs its current slot with its successor. Use `null` for a missing slot and supply an `iterationRevision` on that record for the PO proposal. Set `planPending` and its `planRevision` on each line that needs planning.

```json
{
  "active": ["a1", "a2"],
  "upcoming": ["b1"],
  "iterationLines": [
    {"id": "main", "active": "a1", "upcoming": "b1", "planPending": true, "planRevision": "p1"},
    {"id": "maintenance", "active": "a2", "upcoming": null, "iterationRevision": "i2"}
  ]
}
```

The adapter receives `lineId`, `active` and `upcoming` on each targeted proposal. Recheck the configured line, current and successor pairing, and revision before acting. Priority confirmation and the refinement limit apply across the project. Existing active work is addressed by its globally unique iteration ID.

Lifecycle commands trust the operator and local filesystem permissions. Restrict access to the configuration, adapter, state and inbox. A busy lock means disable has not taken effect. Retry and read back disabled status. Remove an abandoned lock only after stopping every writer and inspecting the pending external receipt.

## Role scope

Facilitation and blocker handling belong to the coordination module; documentation/ceremony helpers are available but never auto-invoked. Activation and recovery belong to the lifecycle module; deployment facts and model selection stay project-owned. The role core has a 1,500-byte, one-resource budget to allow bounded identity and routing. The caller loads the delegate interface and the child loads only relevant modules. Local fixtures establish executable control flow, not native GitHub, scheduler or model dispatch.
