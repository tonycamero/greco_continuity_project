# World Knowledge and Continuity Substrate

## Status and governing principle

- Architecture status: `ADOPTED`
- Runtime status: `NOT IMPLEMENTED`
- First proving World: Greco Continuity
- Governing decision: [ADR-0003](./decisions/ADR-0003-world-knowledge-continuity-substrate.md)

> Nothing fundamental in the Compendium, contribution system, Ask Nemo reasoning model, evidence model, or inquiry-to-implementation handoff may be Greco-specific unless it lives in a Greco World configuration layer.

The product is a reusable substrate for knowledge-bearing Worlds. Greco supplies the first corpus, constitution, ontology, authority policy, and public experience.

## Two-layer architecture

```text
REUSABLE WORLD KNOWLEDGE & CONTINUITY SUBSTRATE
│
├── generic records and contracts
├── archive and provenance capabilities
├── authority and contribution infrastructure
├── adjudication, release, and correction
├── Compendium surfaces
├── World-aware Nemo
├── inquiry and intent maturation
└── governed implementation handoff
             │
             v
WORLD PROFILE / CONSTITUTION / CONTENT
│
├── Greco Continuity World
├── Schumacher or other intellectual World
├── Eugene local World
├── bioregional knowledge World
└── independently governed future Worlds
```

Shared capability does not imply shared authority, ontology, membership, memory, or truth.

## Generic kernel

### World and policy

- `World` — explicit bounded context identity.
- `WorldProfile` — versioned configuration binding policies, vocabulary, ontology, capabilities, and projections.
- `ConstitutionRef` — exact governing constitutional version.
- `PolicySet` — machine-evaluable contribution, evidence, release, rights, inquiry, and memory rules.
- `AuthorityScope` — a World-local domain in which a decision may be made.
- `AuthorityGrant` — who may perform which action, on what basis, for what scope and duration.

### Intellectual and institutional records

- `Source` — exact artifact identity and custody.
- `Passage` — stable, addressable evidence span.
- `Claim` — one contestable proposition used for reasoning.
- `Concept` — stable intellectual identity with attributed uses and definitions.
- `Person` and `Organization` — actors with evidence-backed roles and relationships.
- `Work` — conceptual work spanning editions or artifacts.
- `RelationshipAssertion` — evidence-bearing edge with author, support, and adjudication.
- `Contribution` — proposed addition, correction, interpretation, relationship, or field record.
- `EvidenceBundle` — exact evidence assembled for a decision or answer.
- `Adjudication` — scoped authority decision on an exact version.
- `Release` — immutable approved projection membership and policy state.
- `Correction` — challenge, amendment, supersession, or unpublication path.
- `Question` — natural-language entry point into World knowledge.
- `InquiryPath` — bounded trajectory through questions, concepts, evidence, and choices.
- `Scenario` — situated application hypothesis below an explicit boundary.
- `FieldObservation` — scoped implementation evidence with origin and limitations.

### Atomic units

The substrate adopts two complementary atomic units:

- **Passage is the atomic evidence unit.** It binds an assertion to exact source content and location.
- **Claim is the atomic reasoning unit.** It expresses one proposition that can be supported, qualified, contradicted, reconstructed, compared, or rejected.

A claim MUST be separately adjudicated. It does not inherit an unambiguous proposition or authority merely because its source is published.

## Generic capabilities

```text
archive intake
→ preservation and extraction
→ passage addressing
→ claim and concept proposals
→ authority-scoped contribution
→ adjudication
→ release
→ Compendium projection
→ World-aware Nemo
→ intent maturation
→ consented handoff
→ field observation
```

Each arrow is a versioned, receipted transition. A downstream state never silently upgrades upstream authority.

## World profile contract

A World profile should configure, at minimum:

```text
identity
├── world ID and display identity
├── constitution reference
├── foundational corpus or institutional memory
└── enabled capabilities

authority
├── domains and authority types
├── grant and revocation policy
├── contribution classes
├── adjudication roles and thresholds
└── correction and dispute rules

knowledge
├── ontology and aliases
├── claim and relationship vocabulary
├── evidence rules
├── public display labels
└── release and rights policy

experience
├── public questions and navigation
├── Compendium surfaces
├── Nemo policy and allowed tools
├── inquiry boundary behavior
└── implementation handoff contract

memory
├── public projection
├── private continuity policy
├── retention and deletion
├── field observation policy
└── portability and exit
```

World profiles are versioned policy inputs, not styling themes.

## Greco World profile

The Greco profile configures the generic substrate with:

### Corpus and attribution

- Thomas H. Greco Jr. as the foundational corpus subject;
- Greco work, archive, correspondence, manuscript, interview, and related-source namespaces;
- Greco-specific authorship, rights, publication, and edition rules.

### Authority and display vocabulary

- Greco Canon;
- Greco Archive;
- Repeated Doctrine or Greco Doctrine;
- Strong Editorial Reconstruction;
- Editorial Inference;
- Continuity Commentary or Contribution;
- Related Work;
- Living Field and Field Insight.

These labels are Greco public vocabulary. They MUST NOT become enum assumptions in generic infrastructure.

### Ontology and questions

- Credit Commons;
- credit clearing;
- mutual credit;
- producer-issued credit;
- productive capacity;
- redemption, trust, decentralization, usury, federation, and related concepts;
- Greco-specific public questions and book pathways.

### Implementation boundary

```text
Greco knowledge projection
→ Ask Nemo in Greco context
→ explicit local imagination
→ consented Emergence Sequence handoff
```

The profile cannot confer sibling authority or membership.

## Scoped authority infrastructure

Authority is a generic, explicit, revocable relationship:

```text
AuthorityGrant
├── grant ID
├── subject identity
├── World scope
├── domain
├── authority type
├── permitted actions
├── evidence basis
├── issuer and issuer authority
├── valid from / until
├── delegation policy
└── active / expired / revoked state
```

Examples of World-local domains include authorial intent, archival custody, monetary theory, ecological knowledge, resident experience, legal authority, manuscript authority, operational authority, or implementation practice.

No domain is globally meaningful without an explicit portability or equivalence agreement.

## Evidence and public vocabulary

The substrate must not collapse evidence strength, attribution, authority, and public display into one taxonomy.

At minimum, keep four axes separate:

1. **Evidence maturity** — receipt, processing, location, corroboration, adjudication, and clearance state.
2. **Statement form** — quotation, paraphrase, direct assertion, reconstruction, inference, or novel contribution.
3. **Authority class** — World-specific meaning assigned through adjudication.
4. **Display vocabulary** — labels and colors selected by the World profile.

Greco may render combinations as green Canon, blue Repeated Doctrine, yellow Reconstruction, orange Inference, or red Contribution. Another World may use completely different language without schema migration.

## Concept identity and evolution

A concept has stable identity but no universal owner or definition.

It must preserve:

- who coined, used, defined, adopted, rejected, or reinterpreted a term;
- World-local preferred labels and aliases;
- concept uses that overlap without being equivalent;
- chronology and source evidence;
- relations such as `defines`, `supports`, `refines`, `qualifies`, `contradicts`, `supersedes`, `historicallyPrecedes`, `appliedBy`, and `criticizedBy`.

The graph must allow genuine development and unresolved contradiction rather than constructing a single timeless answer.

## Compendium as a World capability

A configurable Compendium surface may expose:

```text
World
├── Questions
├── Concepts
├── People and Organizations
├── Works and Sources
├── Passages and Claims
├── Contributions and Corrections
├── Debates and Contradictions
├── Chronology and Lineage
├── Field Evidence
└── Ask Nemo
```

The World constitution determines which records, labels, actions, and relationships are public. The Compendium does not acquire authority from display.

## World-aware Ask Nemo

Nemo follows this generic contract:

```text
user question
→ resolve active World and inquiry context
→ resolve constitutional and authority policies
→ retrieve admissible released knowledge
→ preserve attribution and disagreement
→ assemble claims within authority boundaries
→ cite exact evidence
→ offer deeper traversal
→ detect situated implementation intent
→ request explicit boundary transition
```

`Ask Nemo @ Greco` may behave differently from `Ask Nemo @ Eugene` because their constitutional knowledge, policies, authority, memory, and tools differ. Nemo remains reusable; its admissible behavior is World-aware.

## Implementation-boundary contract

The generic handoff may carry only explicit, authorized information such as:

- active World and inquiry path;
- concepts and released evidence explored;
- explicit user intent;
- user-supplied local context and constraints;
- scenario assumptions and requested next action;
- exact consent scope, recipient, retention, freshness, and revocation.

It cannot carry implied endorsement, inherited World authority, automatic membership, global reputation, or a conclusion that source lineage proves feasibility.

## Field return contract

Implementation evidence may:

- validate or challenge an application hypothesis;
- create a Field Observation or Field Insight;
- inform later commentary or scholarship;
- create a new research question.

It cannot:

- enter historical Canon through the implementation API;
- establish retrospective authorial intent;
- change source identity or provenance;
- determine another World’s truth without its authority.

## Worlds Builder implication

Worlds Builder may eventually provision optional capabilities beyond governance/runtime structure:

- knowledge plane;
- contribution and adjudication plane;
- institutional memory;
- public Compendium;
- Nemo World projection;
- inquiry and scenario boundary;
- Living Field projection.

Provisioning capability does not make Worlds Builder the authority over the resulting knowledge or institution.

## Mandatory acceptance gates

### Greco Removal Test

Pass when a fundamental component remains coherent after replacing the Greco profile with a minimal non-Greco World profile.

Fail when generic schemas, validation, APIs, storage, services, UI primitives, or Nemo logic require Greco terms, authority classes, concepts, people, or corpus assumptions.

### Sovereignty Test

Pass when a second World can independently define its authority, ontology, evidence, publication, contribution, Nemo, memory, and exit policies and can operate without Greco authority.

Fail when shared infrastructure projects Greco policy, requires Greco linkage, assumes cross-World equivalence, or prevents lawful portability and exit.

## Reference-first implementation rule

Do not build a speculative universal ontology or multi-tenant abstraction ahead of real evidence.

Implement only generic primitives exercised by the Greco reference vertical. Require those primitives to pass the two mandatory tests. Add capabilities when a real second World reveals a genuine variation point.

## Non-claims

This document does not define a ratified runtime schema, select storage vendors, establish tenant isolation, instantiate a Greco profile, provision a World, or prove that current Worlds Builder, Aether, Nemo, Culture Wallet, Emergence Sequence, or Scend runtimes support this substrate.
