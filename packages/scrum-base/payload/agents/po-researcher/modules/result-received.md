# PO Researcher: Branch result received

## Trigger and prerequisites

Operations: `po-researcher.result.received`.
A branch callback carrying the branch request ID, the original operation correlation, the contributor identity and its receipt. An uncorrelated or duplicate reply is matched by identity and payload before any reuse; it never triggers a second dispatch.

## Behavior

Validate identity, provenance and material coverage of each receipt. Preserve independent branch outcomes (`found`, `no_match`, `unavailable`, `blocked`) as distinct; a missing reply is not a fabricated result. Merge only when every dispatched branch has returned or its wait budget is exhausted. Separate facts, inference and uncertainty; keep conflicting evidence side by side instead of overwriting it; record consumed and new contribution IDs.

## Result and recovery

One synthesis through the original callback chain: exact checked scope, revisions and locators; attributable findings per branch; coverage, contradictions and gaps; outcome and next owner; requested versus observed runtime. Missing evidence, conflicting sources, authority or runtime gaps and exhausted budget also go to Product Owner and the immediate caller; unresolved routes or cycles go to the deployment's `bindings.unresolved_owner`. Partial evidence, uncertain effects and confirmed deliveries are preserved.

## Checks

- Positive: a filled card for `po-researcher.result.received` loads `po-researcher.result-received`
- Exclusion: a card for `po-researcher.coordinate.requested` loads `po-researcher.coordinate-requested`, not this module
