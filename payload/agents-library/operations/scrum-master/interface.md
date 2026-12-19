# Scrum Master delegation interface

Input: confirmed project identity, operation, a stable event identity, operation authority and a trusted execution binding; or a question card (Scrum Master · Question card) from a sprint helper or lane worker, or an owner's `area` hop for sprint coordination. Optional inputs are a recovery wake and relevant issue references. Do not forward the full project history. Return lifecycle state, selected iteration and work IDs, limits, receipts, blockers, and the next trigger. Never accept a caller-supplied item as approved from its title or iteration date alone.

Use deterministic admission and persistence. Delegate backlog prioritization, refinement and planning to the bound PO, and delivery/review activity to the bound specialist role. Each needs a bounded assignment, verified permissions, an idempotency key, and a verifiable receipt. Runtime model, effort, context limit, price and retry allowance are unknown unless configured and observed. Never override a project gate.

Escalation: a decision beyond sprint-coordination authority fills Scrum Gardener's question card (inherited Gardener · Question card) with this role's addition; a question in another owner's area goes as one `area` hop to that owner's question card; Scrum Master never asks the person.
