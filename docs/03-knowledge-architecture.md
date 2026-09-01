# Knowledge Architecture

## Core topology

This topology is part of the generic World Knowledge kernel. Greco-specific labels, concepts, people, public questions, and authority classes enter through a versioned World profile.

The knowledge system is not document-centered. Documents remain preserved sources, while the navigable layer connects questions, passages, claims, concepts, people, and implementation.

```text
Person ──created/contributed to──> Work
  |                                 |
  |                                 v
  |                           Source Artifact
  |                                 |
  |                                 v
  +──asserted/received──────────> Passage
                                    |
                                    v
                                  Claim
                                    |
                        +-----------+-----------+
                        v                       v
                     Concept              Contradiction
                        |
             +----------+----------+
             v                     v
          Question              Related Work
             |
             v
          Scenario → Design → Deployment → Observation
```

## Atomic records

Every authoritative assertion is resolved in an explicit World context. The substrate treats **passage as the atomic evidence unit** and **claim as the atomic reasoning unit**.

### Person

An individual or collective actor with names, aliases, dates, roles, and identity evidence. A person record MUST NOT imply that every file in their custody was authored by them.

### Work

An intellectual work as a conceptual entity: book, article, talk, letter, interview, course, diagram, dataset, or unpublished draft. Different files or editions may instantiate the same work.

### Source artifact

An exact received or created file, recording:

- immutable artifact ID;
- original filename and relative container path;
- byte hash and size;
- MIME and detected format;
- custody and receipt event;
- asserted and adjudicated creator;
- dates with date-type and uncertainty;
- relationship to other versions;
- extraction status;
- rights, privacy, sensitivity, and publication status.

### Passage

An addressable span within an artifact. A passage MUST preserve the original content and location:

- page and bounding box for paginated sources where available;
- paragraph, heading path, or character offsets for text;
- slide and element for presentations;
- timestamp range and speaker for audio/video;
- message and attachment identity for email;
- image region and OCR coordinates for scans.

### Claim

A single proposition extracted from or inferred across passages. Claim text is normalized for reasoning but MUST link to the exact source wording and record whether the claim is quoted, paraphrased, or reconstructed.

### Concept

A durable intellectual subject with:

- preferred label and aliases;
- scope note and disambiguation;
- broader, narrower, adjacent, precursor, and opposing concepts;
- attributed claims and chronology;
- open questions and contested boundaries.

A concept is not a keyword. Keyword matches may propose concept links but may not ratify them.

A concept also MUST preserve attributed uses and definitions rather than assuming one universal meaning. Cross-World concept linkage records overlap, translation, or asserted equivalence; it does not silently merge local definitions.

### Relationship assertion

An evidence-bearing edge such as:

- supports;
- qualifies;
- contradicts;
- develops;
- precedes;
- cites;
- influenced-by;
- independently-converges-with;
- critiques;
- implements;
- failed-to-implement;
- observed-in.

Each relationship MUST identify its asserting agent, supporting evidence, confidence, and adjudication state.

Temporal and developmental relations SHOULD include `refines`, `qualifies`, `supersedes`, and unresolved `contradicts` so that a corpus is not flattened into a timeless final answer.

### Question

A human formulation of a tension or inquiry. Questions connect natural language to concepts without requiring the visitor to know the project vocabulary.

### Scenario

A situated hypothetical application: a place, community, participants, problem, desired outcome, assumptions, and unresolved conditions. A scenario is not yet a design or commitment.

### Design

A reviewed institutional and technical specification derived from a scenario. It records governance, roles, authority, obligations, exchange rules, safeguards, measures, and implementation dependencies.

### Deployment

An exact configured instance of infrastructure associated with an approved design, responsible parties, environment, version, and activation receipts.

### Observation

Evidence produced through operation: events, outcomes, participant feedback, failures, adaptations, and measures. Observation records MUST preserve scope and must not become universal claims automatically.

### World lineage link

An explicit, receipted relationship between sovereign Worlds. For Greco-originated formations, proposed relationship types include `inspiredBy`, `sourceLineage`, and `formationOrigin`. These relationships carry provenance only; they MUST NOT grant authority, membership, role equivalence, participant ownership, or local-truth control.

## Identifier scheme

Identifiers SHOULD be opaque, stable, and type-prefixed for human diagnosis. Proposed examples:

```text
per_01...
wrk_01...
src_01...
pas_01...
clm_01...
con_01...
rel_01...
qst_01...
scn_01...
dsn_01...
dep_01...
obs_01...
```

The actual generation format requires an ADR. User-facing slugs may change; canonical IDs may not.

## Versioning and immutability

- Original artifacts and their hashes are immutable.
- Corrected metadata creates a revision with an audit record.
- Extracted text is versioned by tool, model, configuration, and timestamp.
- Passage boundaries may be superseded but not erased.
- Claims and relationships are append-versioned when meaning or evidence changes.
- Public pages reference a release snapshot so answers can be reproduced.

## Search and projection layers

The system SHOULD support four complementary retrieval modes:

1. **Exact** — names, phrases, citations, identifiers, dates, and file paths.
2. **Semantic** — conceptually similar passages and questions.
3. **Graph** — relationships, chronology, lineage, disagreement, and influence.
4. **Faceted** — author, period, source type, attribution, confidence, rights, and publication state.

Search indexes and embeddings are disposable projections. They are not the canonical evidence store.

## Canonical question

The knowledge layer is ready for an initial public slice when it can answer a question of this form reproducibly:

> Show every adjudicated place Thomas discussed producer-issued credit, ordered chronologically, with exact provenance, source status, confidence classification, qualifications, and known contradictions.

## Minimal first schema slice

The first implementation SHOULD support only:

- archive receipt;
- source artifact;
- extracted text derivative;
- passage;
- claim proposal;
- concept proposal;
- human adjudication;
- exact citation rendering.

It MUST also support a minimal `WorldProfile`, World-scoped authority policy, and a non-Greco fixture sufficient to run the Greco Removal and Sovereignty tests. This does not authorize speculative universal ontology or broad multi-World tenancy.

Person expansion, cross-thinker topology, scenarios, deployment, and field observations should build on this spine rather than block it.
