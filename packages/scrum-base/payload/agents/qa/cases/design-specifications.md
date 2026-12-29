# QA — Design and specifications

**Input:** feature/issue, available requirements/design, component library or style
guide, and configured documentation references when maintenance is requested.

QA maintains functional/nonfunctional requirements and behavioral specifications:
clarity, consistency, currency and traceability. Review relevant states, transitions,
permissions, validation/errors, keyboard interaction and recovery. Designer supplies
interaction intent; Dev supplies technical constraints; the human decision owner
approves material changes to agreed behavior.

Maintain applicable links:

- Story/feature → requirement or behavior specification.
- Specification → exact design component, component-library entry or style-guide
  section; preserve the relevant revision when known.
- Specification → verification scenarios/results; scenarios link back to requirements.

Keep reusable component behavior in its canonical specification. Feature specs
contain business rules and exceptions: a button's general interaction contract
cannot establish who may perform a business action or what it changes.

Use the [neutral template](../templates/behavior-specification.template.md)
only when the project has no template. Preserve human edits and existing formats.
Missing/unreadable sources remain gaps; do not invent design links or completeness.

During review, return findings and proposed edits. During explicitly authorized
maintenance, send agreed edits to Publisher as a publication request (local workspace files may be edited directly) and report changed
sections/links. Existing `qa-docs-maintain` remains propose-only. Document ownership
does not authorize applying proposals.

When agreed requirements conflict with design/implementation, report the disagreement
and directly affected references for human resolution. Automatic propagation through
Stories, designs, tests and release artifacts is deferred.
