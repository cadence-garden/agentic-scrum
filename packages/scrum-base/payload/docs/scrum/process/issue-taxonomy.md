# Scrum work-item taxonomy
Type describes the work item; Status describes its workflow position; labels add
context or human gates. Provider open/closed state, activity names and process
headings are distinct from these concepts. Resolve actual provider identities from
confirmed project configuration before operational use.

| Logical type | Scrum meaning |
|---|---|
| Spike | Time-bounded investigation of a question, with evidence and a human decision |
| Epic | Product outcome grouping related Stories |
| Story | User-facing capability and observable acceptance |
| Task | Bounded participant work under a parent, including investigation or implementation |
| Bug | Observable incorrect behavior reported by QA |
| Chore | Standalone technical/supporting work without a new user-facing capability |
| Doc | Specifications, research records and other maintained documents |
| Meeting Notes | Decisions, open questions and follow-ups of one meeting, linked to its source |
| Transcript | Attributed conversation or excerpt of one meeting with a stable reference |

Research normally maps to Doc and Release to Chore. Each declared type, including
Meeting Notes and Transcript, binds through one Issue Type option in the target binding;
the required headings and parent rule of each type are in the
[type table](../../../schemas/issue-types.json). A deployment may declare more types in
its binding; they are not Scrum types.
Use [tracker mechanics](cadence-resource:@cadence-garden/assistant-base:schemas/tracker.schema.yaml)
and preserve unrelated field options. No reference page authorizes provisioning.

Specifications may use a confirmed `area/spec` label with Doc. It describes context,
not a new Spec type.
Existing project labels remain authoritative until an authorized mapping update.
Do not infer that proposed area labels are already allowed or provisioned.

A Spike's functional context is the default interpretation when no alternative area
is supplied; `area/design` describes design exploration and `area/infra` technical
or supporting work. They are context labels, not separate Spike flows or a substitute
for source inspection and role selection. An infrastructure Spike may inform a Chore
without becoming that Chore. Overlapping areas require confirmed project policy.

The human inbox gate is the binding's attention gate: an Attention field value or,
where a deployment binds it as a label, `process/needs-attention`. `process/ready-for-refinement`
selects refinement candidates. `process/ready-for-planning` records delivery-planning
readiness and is removed when an issue is admitted to delivery. These gates are distinct;
none independently proves development readiness or authorizes a transition.
Preserve existing bindings and resolve allowed/forbidden prefixes before changes.

Only confirmed functional Stories receive Story Points under
[refinement policy](../tasks/refinement.md). Other or unknown classifications receive
no SP. [Status permissions](agent-status-permissions.md) and the selected capability
control transitions; completion and cancellation may share a provider Done option
while retaining their separate resolution evidence.

During setup inspect complete scoped metadata, map actual values, propose any missing
or conflicting bindings and apply only authorized additions with readback. Keep
consumer identities, decisions and evidence in the project workspace.

For GitHub configuration, the [canonical six-label and Work type policy](../platform/github-taxonomy.md)
is authoritative; do not substitute suggested labels or a native Issue Type.
