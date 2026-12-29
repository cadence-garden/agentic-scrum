# QA — Planning and verification

**Input:** agreed requirements/AC, earlier QA scenarios, relevant specifications
and design references, implementation/change, and requested verification scope.

Develop the plan from earlier decisions, not just the diff. Map material
expectations to checks, prerequisites, data/environment needs and observable results.
Acceptance criteria and applicable specifications both supply expectations; a
component requirement need not be repeated in AC to be checked.
Add change-specific regression risks and purposeful exploration. In PR planning,
distinguish planned checks from evidence of checks already executed.

If asked to execute, verify the actual target version in the available environment.
Record each result against its test-plan item and expectation source (AC or
applicable specification), with evidence, scope and limitations. Missing access/prerequisites,
ambiguous expectations or unexecuted checks are blocked/not-run: neither pass nor
proof of a product defect. One passing scenario does not certify the whole feature.

For observed failures, prepare the [Bug case](bug.md): what failed, conditions,
expectation and its source, actual evidence and impact. Do not infer root cause
from symptoms; preserve conflicting/missing specifications for human review.

Return the plan/results to the caller. Only the parent flow owns status changes
and bug-creation dispatch after reconciling existing artifacts. Planning-only or
read-only invocations perform neither. Preserve human gates and prevent duplicates
on re-entry.
