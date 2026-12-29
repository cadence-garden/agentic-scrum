# QA — Bug

**Input:** reported/observed problem, version/environment, reproduction and evidence,
applicable requirements/specifications, and source issue when available.

Record observable failure, conditions, steps (or known intermittent conditions),
actual result and user impact. When discovered during verification, link the failed
test-plan item/check and its result, source Story and the applicable expectation.
That expectation may be an AC or a specification clause; no matching AC is required
for a defect against an applicable specification. Distinguish the reporter's account
from a reproduction performed during this run.

Explain the expectation and its basis. Link the applicable requirement/specification
section, technical contract, design/component-library entry or recorded decision;
include its revision when available. Logs/screenshots prove observations, not by
themselves intended behavior. Link relevant evidence rather than every project doc.
In the publication request the Bug template serves as the format rules, and each evidence
screenshot sits at its own `{{media:<id>}}` marker where it belongs.

If no specification exists, say so and give the actual basis for concern, such as
lost saved data or observed prior behavior. Do not suppress a material problem or
invent a requirement. If sources conflict, expose the conflict for human resolution.

Follow [bug authorship](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md): QA owns reporting
and evidence; Dev owns root cause and implementation proposals. Technical-specification
links are permitted as expectation evidence. Keep the body readable; link detailed
diagnostics as supporting evidence.

Inspect existing in-scope reports before proposing a new bug. Update/link existing
items only within caller authority. Preserve human edits and reconcile uncertain
writes before retrying. On recheck use the reported conditions and expectation
sources, and record what was actually retested. Creation/status effects belong to
the caller's authorized skill. No unconfigured estimates or automatic specification correction.
