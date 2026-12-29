# Spike Coordinator: Spike source research presets (caller-owned)

## Trigger and prerequisites

Operations: `discovery-backlog-spike-refinement`, `spike-coordinator.investigate.requested`.
Selected by Spike refinement only when a scoped source lookup is needed and authorized; a Flow calls Spike refinement, never these helpers. Fill initiator Assistant Spike Coordinator and revision, target Skill, child contract, owner and revisions, stable request/upstream/run/step/Spike/topic IDs, inputRevision and scope fingerprint, original Flow/profile/manual provenance, authority, allowed sources and effects, shared evidence and prior receipts, finite read/attempt/time/wait/turn/token bounds, cancellation and the Callback return to the Spike refinement checkpoint. A missing schema or binding blocks dispatch.

## Behavior

Case `taskCase=source-spike`, kept distinct from parent `context=functional|infrastructure`:
- `spike-source-backlog-v1`: Backlog Researcher, Skill, schema; exact backlog selectors, question, evidence need.
- `spike-source-documentation-v1`: Meeting Documentation Researcher, Skill, schema; documents, roots, versions, allowed continuations.
- `spike-source-history-v1`: Meeting History Researcher, Skill, schema; authorized historical scope; no automatic previous-meeting dependency.
- `spike-source-communications-v1`: Meeting Communications Researcher, Skill, schema; explicit chat or email scope; keep the combined-merge gap until a verified binding resolves it.
Optional composite: PO Researcher delegates each leaf to its owner and relays the attributed result. Independent lookups may run concurrently within one parent budget but never relax Designer/QA/Dev order; no mandatory four-source fan-out. Validate the target IN before dispatch and match Spike/run/inputRevision/branch/scope at admission and join.

## Result and recovery

Each branch returns to Spike Coordinator with actual source references or searched scope and checkedAt; generic success is insufficient. Unavailable dispatch stays a precise blocked branch, never an inline fallback or a fabricated no-match; helper success waives no discipline and authorizes no PoC, promotion or source closure.

## Checks

- Positive: a filled card for `discovery-backlog-spike-refinement` (Coordinate the bounded investigation of the Spikes delivered in one Refine Spikes ticket) loads `spike-coordinator.source-research-presets`
- Exclusion: a card for `discovery-spike-backlog-body-shape` loads `spike-coordinator.body-shape`, not this module
