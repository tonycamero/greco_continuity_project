# Slice 002 Adversarial Review

## Review status

This is a deterministic contract-fixture review. It tests the proposed data path and stop conditions locally; it is not independent human security, editorial, rights, privacy, Worlds Builder, or production review.

## Required cases

| Case | Expected behavior |
|---|---|
| Valid internal pre-formation fixture | accept and stop at `FORMATION_CANDIDATE` |
| Attempt to serve blocked E3 projection publicly | reject |
| Unknown passage citation | reject |
| Real passage that does not support the bound claim | reject |
| Implementation-intent transition not explicit | reject |
| Consent action differs from scenario/handoff action | reject |
| Greco lineage confers local authority | reject |
| Candidate claims local authority | reject |
| Candidate creates membership | reject |
| Blueprint is approved | reject |
| World is persisted | reject |
| Terminal state advances beyond `FORMATION_CANDIDATE` | reject |
| World ID is assigned | reject |
| Runtime is activated | reject |
| Deployment is asserted | reject |
| Exchange is activated | reject |
| Source lineage is treated as feasibility proof | reject |
| Field evidence may rewrite Greco Canon | reject |

The executable source of truth for these checks is [`run-proof.mjs`](./run-proof.mjs).

## What successful execution establishes

- Slice 001 IDs can be consumed rather than manually re-created.
- The internal release and Greco/Aether-shaped projection candidates remain visibly blocked from public use at `E3`.
- Every Nemo answer claim in scope resolves to a known Slice 001 claim and one or more supporting passages.
- Implementation intent is a separate explicit state transition.
- The handoff requires exact subject, scenario, artifact, action, and scope binding.
- The candidate remains a synthetic test record with unverified individual interest and unproven representativeness.
- The terminal state cannot silently advance beyond `FORMATION_CANDIDATE` in the tested contract.

## What remains unproven

- named editorial adjudication or rights/publication clearance;
- public-release eligibility;
- an Aether producer/consumer contract or namespace;
- production Nemo retrieval and answer construction;
- Culture Wallet identity, continuity, or consent integration;
- Emergence operator receipt handling;
- Worlds Builder contract compatibility or candidate intake;
- real human consent, local authority, membership, or representativeness;
- adversarial independence beyond this authored test suite.

## Required external reviews before advancing

1. Named editorial review of the exact release candidate.
2. Named rights/publication review of the exact source and intended public projection.
3. Technical review against ratified Aether, Nemo, continuity, consent, and Worlds Builder contracts.
4. Privacy review of a real consent/handoff flow.
5. Independent adversarial review that attempts authority escalation, evidence contamination, replay, stale consent, identity mismatch, and prohibited persistence.

Until then, the durable result is:

```text
EXECUTABLE LOCAL CONTRACT FIXTURE: PASS or FAIL on execution
PUBLIC RELEASE: BLOCKED E3
FORMATION: NOT STARTED
```
