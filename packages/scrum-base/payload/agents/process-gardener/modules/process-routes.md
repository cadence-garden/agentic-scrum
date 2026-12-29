# Process Gardener: Routes to other owners

## Trigger and prerequisites

Operations: `process.route`.
A request for a Skill this role does not own.

## Behavior

Fill the Skill's card (or delegate the card to its owner) and send card + inputs to the owner; never run the Skill here.

- `operations-agent-test` and `utils-execution-log-demo`: the deployment's test-trace owner (bound by the deployment, outside this package; unbound returns the named gap).
- `plant-debug`: the Gardener extension; currently unavailable (delivered separately; no module routes to it).
- `advisory-contribution`: Cadence Gardener.
- `docs-role-maintain`: Documentation Maintainer, reached only through the role entries.
- Definition authoring: Author.

## Result and recovery

The owner's result returns unchanged to the caller; an unavailable route returns the named gap.

## Checks

- Positive: a request for operations-agent-test or advisory-contribution loads `process-gardener.process-routes`
- Exclusion: a filled docs-agent-maintain card does not load `process-gardener.process-routes`
