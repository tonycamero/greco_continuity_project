# Technical Architecture

## Status

This document is a proposed target architecture. The current repository contains a React/Vite interface and Express service for relationship and publishing operations; it does not yet implement this architecture.

Specific infrastructure vendors, databases, models, and hosting choices require architecture decision records.

The architecture is subordinate to the [Worlds Builder crosswalk](./12-worlds-builder-crosswalk.md). It MUST extend or integrate with current Scend Worlds ownership and earned seams rather than silently building a parallel Aether, Nemo, private-continuity, or Worlds Builder authority stack.

It is also governed by the [World Knowledge and Continuity substrate](./15-world-knowledge-continuity-substrate.md). Reusable schemas and services resolve an explicit World profile; Greco-specific semantics remain configuration and reference-application content.

## Architectural principles

1. Originals are immutable; derivatives are reproducible.
2. Canonical evidence is distinct from search, graph, and model projections.
3. Every public claim can resolve to eligible exact passages.
4. Rights and publication policy are enforced before generation, not after display.
5. AI proposes; human authority adjudicates protected classifications and actions.
6. Read-oriented compendium services are isolated from deployment authority.
7. Inquiry, commercial opportunity, and operational tenancy are distinct data domains.
8. Every consequential transition produces an inspectable receipt.
9. The first slice should be simple enough to verify end-to-end.
10. Scenario, deployment, and observation services have no write path to Canon or Doctrine records.
11. The Greco editorial ledger and Aether public projection are separate authorities.
12. The Greco Continuity World and each local sibling have distinct organism identity, authority, membership, memory, and receipts.
13. Cross-World links carry provenance and coordination scope, not hierarchy or inferred equivalence.
14. Passage is the atomic evidence unit; claim is the atomic reasoning unit.
15. Generic infrastructure MUST pass Greco Removal and Sovereignty tests.
16. World profiles configure authority, ontology, evidence, publication, contribution, Nemo, memory, and boundary behavior without becoming arbitrary code execution.

## Logical system map

This is the Greco reference instantiation. The underlying services accept explicit World and policy context; Greco-specific sources, labels, ontology, and experience are supplied by the Greco profile.

```text
Greco Archive Intake
    |
    v
Preservation Store ----> Extraction Workers ----> Review Queue
    |                          |                       |
    |                          v                       v
    +------------------> Evidence Ledger <------ Adjudication
                               |
                  +------------+-------------+
                  v            v             v
              Search Index  Graph View   Release Builder
                  +------------+-------------+
                               |
                   Greco eligible release
                               |
                               v
                    Aether public projection
                               |
                         Compendium API
                               |
                 +-------------+-------------+
                 v                           v
             Public Web                    Ask Nemo
                                                 |
                                      Explicit user transition
                                                 v
                                Culture Wallet / consented
                                    private continuity
                                                 |
                                      Scenario / Emergence API
                                                 |
                                      Worlds Builder formation
                                                 |
                                      Approved design contract
                                                 v
                                         Deployment adapter
                                                 |
                                             Scend or
                                      another fitting substrate
```

## Bounded contexts

### World profile and policy resolution

Owns versioned World identity, constitution references, enabled capabilities, authority domains, evidence and release policies, ontology/vocabulary bindings, Compendium projection, Nemo policy, and boundary rules. It does not own any World’s corpus or make local authority decisions.

Every read, contribution, adjudication, release, answer, correction, or handoff MUST identify the governing World and policy version.

### Preservation

Owns archive receipts, immutable objects, hashes, manifests, derivatives, and transformation lineage. It does not own interpretive claims.

### Evidence

Owns sources, passages, claims, concepts, relationship assertions, adjudication, rights decisions, and release membership.

### Discovery

The Greco editorial layer owns citation resolution to exact eligible corpus evidence. Aether owns governed public projections, public authority/provenance/freshness state, graph traversal, and public qualification. Search and Compendium views consume those projections without acquiring editorial authority.

### Nemo

Owns inquiry orchestration, response planning, evidence binding, navigation state, and evaluation receipts. It does not change evidence classifications.

### Scenario and Emergence

Owns private local-solution briefs, readiness, mandates, discovery, design, and pilot artifacts. It may reference public evidence without changing it.

When a scenario seeks durable organism formation, it produces a consented candidate for Worlds Builder rather than creating a World itself.

### Greco Continuity World formation

Worlds Builder owns the authoritative organism assessment, formation report, blueprint, witness, and eventual World-formation truth. Greco project documents may describe a semantic blueprint, but only the authoritative formation path may create a durable organism/World record.

### Participant continuity

Culture Wallet or the ratified private-context owner carries participant-controlled continuity after explicit consent and claim. The public Compendium and Aether do not own private participant context, and continuity does not imply Greco or sibling membership.

### Cross-World lineage

Owns explicit links such as `inspiredBy`, `sourceLineage`, and `formationOrigin`, each bound to exact Worlds, artifacts, scope, visibility, and receipts. The relationship layer MUST NOT express Greco as a parent authority or silently project roles, membership, recognition, or trust across Worlds.

### Deployment

Owns capability matching, authorized configuration, environment identity, activation, operation, and exported evidence. It is not reachable through an unconstrained chat tool.

Deployment and observation outputs may create only Implementation-system records such as designs, deployments, observations, Field Insights, and proposed commentary links. Canon and Doctrine mutations MUST fail closed at the service and authorization layers.

### Relationship and publishing operations

The existing Greco Continuity OS prototype belongs here. It can consume knowledge and generate human-approved outreach context but should remain separate from canonical evidence adjudication.

## Proposed storage pattern

| Need | Proposed role | Authority |
|---|---|---|
| Original binaries and derivatives | content-addressed object storage | canonical bytes |
| Metadata, provenance, adjudication, rights, releases | transactional relational store | canonical structured state |
| Full-text and faceted retrieval | search index | rebuildable projection |
| Semantic retrieval | vector index | rebuildable projection |
| Concept and lineage traversal | graph projection or graph-capable relational model | rebuildable unless explicitly promoted |
| Operational receipts | append-only receipt ledger | canonical event evidence |
| Analytics | privacy-bounded event store | derived product telemetry |

A separate graph database is not required for the first slice. Start with the smallest model that can enforce provenance and query the selected corpus.

## Core services

### Intake service

- register artifact and custody event;
- validate container and content type;
- calculate hashes;
- create safe manifest;
- dispatch supported transformations;
- quarantine anomalies.

### Extraction workers

- format-specific text and media extraction;
- OCR and transcription;
- structural segmentation;
- tool/version receipts;
- retry and failure isolation.

Workers should be idempotent for a source hash plus processor version.

### Review workbench

- side-by-side source and derivative;
- passage selection and correction;
- claim and concept proposals;
- duplicate/version relationship review;
- authority, rights, privacy, and contradiction decisions;
- append-only adjudication history.

### Release builder

- validates eligibility;
- freezes record versions;
- builds search and graph projections;
- generates public citation targets;
- emits release manifest and rollback reference.

### Compendium API

- questions, concepts, people, works, claims, timelines, and cases;
- exact citation resolution;
- rights-aware passage delivery;
- correction and contribution intake;
- stable release and schema version headers.

### Nemo orchestrator

- classifies inquiry without changing evidence;
- creates a retrieval plan;
- obtains eligible passages;
- assembles answer claims with citations;
- runs support and policy checks;
- offers next-rung actions;
- creates a reproducibility receipt.

### Emergence workspace

- local solution brief;
- readiness assessment;
- mandate and participant records;
- discovery evidence;
- institutional design and pilot charter;
- approvals and handoff exports.

The workspace does not persist a World. Eligible organism candidates cross through the proposed sibling-formation contract into Worlds Builder.

### Deployment adapter

- validates exact approved design and environment;
- maps institutional rules to infrastructure capabilities;
- rejects unsupported requirements;
- provisions only through explicit authorization;
- returns activation, operation, and evidence receipts.

## Minimal APIs

Illustrative, not yet implemented:

```text
POST /intake/artifacts
GET  /intake/artifacts/{sourceId}
POST /intake/artifacts/{sourceId}/process

GET  /evidence/passages/{passageId}
POST /evidence/claims/proposals
POST /evidence/adjudications
POST /releases

GET  /compendium/questions/{slug}
GET  /compendium/concepts/{slug}
GET  /compendium/search
GET  /citations/{passageId}

POST /nemo/inquiries
POST /nemo/inquiries/{id}/turns
POST /nemo/inquiries/{id}/scenario-transition

POST /emergence/scenarios
POST /emergence/readiness-assessments
POST /emergence/designs/{id}/approvals

POST /formation-handoffs
POST /formation-handoffs/{id}/consent
POST /formation-handoffs/{id}/submit-to-worlds-builder

POST /deployments/fit-checks
POST /deployments/authorizations
POST /deployments/{id}/activate
```

## Representative data contract

An answer claim should bind evidence, not merely append citations to prose:

```json
{
  "answer_claim_id": "acl_01...",
  "text": "A bounded statement generated for this answer.",
  "statement_type": "source_grounded",
  "attribution_class": "GD",
  "support": [
    {
      "passage_id": "pas_01...",
      "relation": "supports",
      "citation_locator": "page 42, paragraph 3",
      "source_release": "rel_01..."
    }
  ],
  "qualifications": ["clm_01..."],
  "generated_at": "2026-08-13T00:00:00Z"
}
```

## Security boundaries

- Archive processing SHOULD run in a restricted environment with file, CPU, memory, time, and network limits.
- Untrusted documents MUST NOT execute macros, scripts, external references, or embedded programs.
- Public retrieval MUST only query a release projection authorized for public use.
- Private inquiry data MUST be tenant/session scoped and unavailable to public corpus search.
- Deployment credentials and mutation tools MUST remain outside public Nemo’s ordinary tool set.
- All approvals, rights changes, publication releases, and deployment actions MUST be authenticated and audited.

## Integration with the current app

The first integration SHOULD be read-only:

1. publish a small versioned compendium API;
2. let the existing app link relationship and publishing work to stable concepts, claims, and evidence bundles;
3. avoid moving canonical evidence into `app/data/*.json`;
4. add new user-facing compendium surfaces only after their evidence contracts are testable;
5. split services or packages when the first end-to-end corpus slice proves the seams.

## Integration with Scend Worlds

Before implementing these illustrative services:

1. preserve the Greco editorial system as the authority for corpus evidence and classification;
2. define a versioned Greco release projection into an Aether namespace instead of creating a parallel public-truth graph;
3. use Ask Nemo as the question/routing surface rather than a second Greco-owned routing authority;
4. cross into private continuity only through an explicit, consent-scoped claim path;
5. send eligible organism candidates to Worlds Builder for formal assessment and persistence;
6. treat Scend as portable human substrate and use it as runtime infrastructure only where an exact sibling design passes capability fit;
7. return observations as separately governed Field Insight assertions;
8. keep every sibling’s identity, authority, membership, memory, and local truth independent.

## Observability

The system SHOULD record:

- ingestion success/failure by format and processor;
- passage correction rate;
- adjudication queue and aging;
- citation resolution and broken references;
- answer claim support coverage;
- abstention and conflict frequency;
- rights-policy denials;
- scenario transitions and explicit consent;
- deployment fit failures and rejected actions;
- corrections and release rollback events.

Telemetry is evidence about system behavior, not automatically evidence about intellectual truth or community outcomes.
