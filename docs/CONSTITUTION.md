# Constitutional Boundaries

## Status and authority

- Status: `ADOPTED`
- Adopted: 2026-08-13
- Authority: explicit project-owner direction
- Applies to: archive ingestion, book and editorial work, the Compendium, Ask Nemo, Emergence Sequence, infrastructure integrations, deployments, field evidence, and future scholarship

This constitution governs epistemic authority across the Greco Continuity Project. Architecture decisions, product behavior, generated output, commercial interests, and implementation results MUST conform to it.

## Article I — Two connected systems

The project contains two systems with different purposes and authorities.

### Continuity system

```text
Preserve → attribute → interpret → teach → extend intellectual lineage
```

The Continuity system determines source identity, provenance, attribution, canon, doctrine, commentary, related work, publication eligibility, and scholarly correction.

### Implementation system

```text
Discover intent → imagine → diagnose → design → deploy → observe
```

The Implementation system creates situated hypotheses, institutional designs, infrastructure configurations, deployments, and bounded observations.

The systems MAY exchange references and evidence through governed interfaces. They MUST NOT share or substitute epistemic authority.

## Article II — The epistemic boundary

```text
GRECO / RELATED CORPUS
        ↓
attributed knowledge
        ↓
COMPENDIUM
        ↓
Ask Nemo
        ↓
inquiry / imagination
════════ EPISTEMIC BOUNDARY ════════
        ↓
Emergence Sequence
        ↓
local design hypothesis
        ↓
Scend / other infrastructure
        ↓
deployment
        ↓
observed evidence
        ↓
LIVING FIELD
```

Crossing the boundary changes the kind of claim being made:

- above the boundary, the system describes attributed knowledge and interpretation;
- at the boundary, a user deliberately moves from inquiry into a situated hypothesis;
- below the boundary, the system designs, tests, and observes a particular intervention.

The transition MUST be visible in product behavior, data contracts, permissions, receipts, and public language.

## Article III — Prohibited upward authority transfer

```text
Living Field ──X──> Greco Canon
Deployment    ──X──> Greco Doctrine
Product use   ──X──> historical truth
Commercial success ──X──> intellectual authority
```

No deployment, field observation, customer outcome, Scend capability, generated answer, popularity signal, or commercial result may:

- create or modify Greco Canon;
- upgrade a proposition into Greco Doctrine;
- change the meaning or provenance of a historical passage;
- establish what Greco would have believed about a later system;
- erase contradictory or limiting corpus evidence;
- determine corpus ranking or interpretation for sales purposes.

Only evidence and authority inside the Continuity system may change corpus classifications, through the documented editorial adjudication process.

## Article IV — Permitted return paths

Living Field evidence MAY:

- support or challenge a contemporary application claim;
- inform Continuity Commentary;
- generate new scholarship or research questions;
- reveal where a Greco proposition appears useful, limited, or untested in a stated context;
- motivate a new search of the corpus;
- become a separately attributed case or Field Insight;
- contribute to an editorial argument that is visibly identified as later evidence.

Each return path MUST retain its origin, scope, date, participants, method, limitations, rights, and interpretation. Field evidence may be related to Greco Canon or Doctrine; it may not become them.

## Article V — Canon is not implementation proof

Greco Canon and Doctrine establish what Greco authored or what the corpus supports as a reconstruction. They do not prove that:

- a local design is feasible;
- a community has authority or readiness;
- a policy is lawful in a jurisdiction;
- infrastructure expresses the required rules;
- participants will adopt or benefit from a system;
- a deployment will be safe, effective, scalable, or sustainable.

Implementation claims require situated evidence below the boundary.

## Article VI — Direct source and empirical truth are separable

A source may canonically prove that Greco made a statement without proving the external truth of that statement.

For example:

```text
“Greco asserted X in source S”
    = a corpus claim governed by source identity and attribution.

“X is empirically true”
    = an external evidence claim requiring appropriate independent support.
```

The Compendium and Nemo MUST preserve that distinction, particularly for historical counts, performance claims, causal claims, predictions, and implementation success claims.

## Article VII — Data and service separation

At minimum:

- Canon and Doctrine changes require Continuity-system adjudication receipts.
- Scenario, design, deployment, and observation services MUST have no write path to Canon or Doctrine records.
- Field records reference stable corpus IDs; they do not overwrite corpus records.
- Search and model projections remain non-authoritative.
- Public answers identify whether evidence originated above or below the boundary.
- A product release MUST test that prohibited authority transfers fail closed.

## Article VIII — Amendment

This constitution may be amended only by an explicit project-owner decision recorded with:

- exact amended text;
- rationale and alternatives;
- affected documents, schemas, products, and releases;
- editorial, rights, technical, and implementation implications;
- migration or correction requirements.

An ADR may implement this constitution but may not silently weaken it.

## Article IX — World identity and sovereign emergence

The Greco Continuity Project is constitutionally recognized as the **Greco Continuity World**: a bounded context of shared meaning whose purpose is to preserve and activate an intellectual lineage under explicit authority, provenance, memory, participation, and correction rules.

This semantic recognition does not assert that a durable organism record, World ID, blueprint, steward binding, formation receipt, witness, runtime, or deployment exists.

The Greco Continuity World may help independently governed Worlds emerge from the lineage, subject to these laws:

1. **Sibling sovereignty.** An emerging local World is a sovereign sibling, not a tenant, branch, child authority, or subordinate instance of Greco.
2. **Provenance, not hierarchy.** `inspiredBy`, `sourceLineage`, and `formationOrigin` may record exact relationships; none grants authority, membership, ownership, or cross-World equivalence.
3. **Independent authority.** Each sibling earns its own legitimate stewards, participants, consent, purpose, governance, roles, memory, obligations, stop conditions, World identity, blueprint, and receipts.
4. **Portable identity.** Greco does not own participant identity. Greco participation, Nemo inquiry, or private continuity does not create sibling membership.
5. **Explicit linkage.** Coordination between Greco and a sibling requires a bounded, visible, revocable, receipted linkage.
6. **Local truth.** Greco cannot determine sibling-local meaning, governance, outcomes, or field truth. A sibling cannot determine Greco Canon or Doctrine.
7. **Exit.** A sibling and its participants must be able to exit Greco linkage without loss of identity, dignity, lawful local memory, or automatic global penalty.

The governing statement is:

> The Greco Continuity World preserves and activates an intellectual lineage. It may help independently governed Worlds emerge from that lineage, but it neither confers their authority nor owns their participants, governance, outcomes, or local truth.

## Article X — Infrastructure neutrality and World configuration

Greco is the proving World for reusable knowledge and continuity infrastructure; it is not the product boundary of that infrastructure.

Fundamental Compendium, contribution, evidence, adjudication, correction, release, inquiry, Nemo, and implementation-handoff primitives MUST NOT depend on Greco-specific terminology or authority. Greco meaning belongs in the Greco World profile, constitution, ontology, policy, corpus, and projection layers.

Shared infrastructure MUST preserve:

1. **World scope.** Every local authority, policy, vocabulary, release, contribution, and assertion is resolved within an explicit World context.
2. **Local configuration.** A World may define its own authority classes, evidence rules, ontology, publication thresholds, contribution policy, Nemo behavior, memory, and public vocabulary.
3. **No hidden Greco defaults.** A reusable component cannot require Greco Canon, Doctrine, concepts, roles, or implementation assumptions.
4. **No platform sovereignty.** Reusable infrastructure supplies capability but does not become a World’s constitutional, editorial, or local-truth authority.
5. **Portability and exit.** A World must be able to preserve its lawful identity, records, policies, and history without permanent subordination to Greco or a particular infrastructure provider.

Every fundamental implementation MUST pass the Greco Removal Test and the Sovereignty Test defined in ADR-0003 before it can be accepted as reusable infrastructure.

This article adopts an architecture boundary only. It does not form or persist a World, grant authority, authorize a public release, activate a runtime, or amend the authority rules in Articles I–IX.
