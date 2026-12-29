# Spike Coordinator: Contribution request and result presets (caller-owned)

## Trigger and prerequisites

Operations: `discovery-backlog-spike-refinement`, `discovery-spike-backlog-spike-investigate`, `spike-coordinator.investigate.requested`.
Role/case assignments through the contribution extension; not invented callable Skills. Record request/run/Spike/question identity, selected case and pinned role/case revision, exact read-only scope, source and input revisions, predecessor contribution IDs and digests, finite bounds, expected evidence and the Callback return to Spike Coordinator.

## Behavior

- Designer, `source-spike` design case: checked screens, components and design constraints, applicability reason and gaps; no full design or PR.
- QA, Spike case: independently sourced expectations, testability, risks, data, environment and cost assumptions, PoC observations; no invented execution result.
- Senior Developer, `refinement-spike`: inspected technical scope, viable approaches or a justified single path, pros and cons, uncertainty, proposed experiment conditions; no Ship, Breakdown, implementation or PoC authority.
- Product Owner, decision package: exact Spike, input revision, question, original and immediate caller, attributable findings with checked sources, options, recommendation, uncertainty, approvals and proposed action scope. Returns an accepted Resolution with the exact agreed actions (an empty list is valid) or pending/clarify/defer/stop with the answering owner; starts nothing else.
Order: functional UI Designer→QA→Dev→PO; infrastructure Dev→QA before human choice, with relevant Designer constraints first. A non-applicable contribution needs a sourced reason.

## Result and recovery

Attributable answers per role saved at the caller checkpoint; a missing response or access is a gap, never "no evidence". The final accepted Resolution is Product Owner's decision, never inferred from a helper return.

## Checks

- Positive: a filled card for `discovery-backlog-spike-refinement` (Coordinate the bounded investigation of the Spikes delivered in one Refine Spikes ticket) loads `spike-coordinator.contribution-presets`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
