# ADR-0003: Build Reusable World Knowledge and Continuity Infrastructure

- Status: `ACCEPTED — ARCHITECTURAL CONSTRAINT (GENERIC/PROFILE BOUNDARY ONLY)`
- Date: 2026-08-14
- Decider: Project owner
- Affected areas: knowledge model, authority, contribution, Compendium, Ask Nemo, Emergence Sequence, Worlds Builder, Greco profile, sibling Worlds

The acceptance recorded here adopts the generic-versus-World-profile architectural boundary and its removal/sovereignty tests. It does not assert that the substrate, a multi-World runtime, a public release, a World formation, or any authority grant exists.

## Context

The Greco Continuity Project is the first proving World for a broader class of knowledge-bearing institutions. Its required primitives—sources, passages, claims, concepts, authority, adjudication, releases, questions, corrections, inquiry, and field evidence—are not inherently Greco-specific.

If those primitives encode Greco terminology or authority directly, later Worlds will either inherit Greco semantics or require a costly rewrite. That would contradict the adopted sovereignty rule: each World owns its constitution, authority, vocabulary, evidence rules, participants, memory, and local truth.

## Decision

Build a reusable **World Knowledge and Continuity substrate** governed by World-scoped configuration.

Fundamental schemas, services, contracts, and UI primitives MUST remain coherent when all Greco content and terminology are removed. Greco-specific semantics MUST live in a Greco World profile, policy, ontology, release, or application layer.

The reusable substrate includes generic representations of:

- World identity and profile;
- source, passage, claim, concept, person, organization, work, and relationship;
- contribution, authority grant, evidence, adjudication, release, and correction;
- question, inquiry path, scenario boundary, and field observation;
- archive ingestion, provenance, retrieval, Compendium projection, Nemo reasoning, intent maturation, and governed handoff.

The Greco World profile supplies:

- foundational corpus and namespaces;
- authority and contribution policies;
- ontology and display vocabulary;
- public questions and navigation;
- rights and release policies;
- inquiry and implementation-boundary behavior;
- Greco-specific names such as Canon, Doctrine, and Continuity Commentary.

## Mandatory architecture tests

### Greco Removal Test

For every fundamental component ask:

> If every Greco source and Greco-specific term disappeared, would this component still make coherent sense for another World?

If no, the component belongs in the Greco profile/application layer rather than reusable infrastructure.

### Sovereignty Test

Another World must be able to:

- define different authority classes and evidence rules;
- define its own ontology and public vocabulary;
- reject Greco terminology;
- configure Nemo and publication thresholds differently;
- control its membership, memory, contributions, and corrections;
- form and operate without dependency on Greco authority.

Failure of either test is an architecture blocker.

## Consequences

### Positive

- Greco proves the infrastructure without becoming its product boundary.
- Knowledge-bearing Worlds become a first-class Worlds Builder capability.
- Compendium, Nemo, authority, contribution, and evidence machinery become reusable.
- World sovereignty is enforced below the UI and content layers.
- Generic semantics and World-specific public language can evolve independently.

### Costs and risks

- World scoping and policy resolution must be designed from the beginning.
- Premature abstraction could create generic machinery without proven use.
- The Greco reference implementation must exercise the generic contracts rather than bypassing them.
- Shared infrastructure could become a hidden central authority unless portability and local policy control are tested.

The mitigation is a reference-first strategy: generalize only primitives exercised by the Greco vertical, while requiring every fundamental primitive to pass both architecture tests.

## Rejected alternatives

### Build a Greco-specific application and generalize later

Rejected because Greco authority names, ontology, and workflow would become embedded platform assumptions.

### Force every World to use one universal ontology and confidence vocabulary

Rejected because common infrastructure does not imply common local meaning.

### Duplicate the knowledge stack per World

Rejected because provenance, adjudication, release, correction, and reasoning primitives can be shared without sharing authority or data sovereignty.

## Implementation implications

- Every authoritative record carries a World scope or globally portable identity with explicit World assertions.
- Authority grants are World- and domain-scoped, time-bounded, issuable, and revocable.
- Passage is the atomic evidence unit; claim is the atomic reasoning unit.
- Claims are separately adjudicated and do not inherit unambiguous authority merely from publication status.
- Generic evidence maturity is separated from World-specific authority and display vocabulary.
- Nemo resolves the active World and its policies before retrieval and answer assembly.
- Compendium is a configurable World surface.
- Worlds Builder may eventually provision knowledge, contribution, inquiry, memory, Compendium, Nemo, and Living Field capabilities.

## Non-claims

This decision does not assert that the generic substrate, World profile schema, multi-World runtime, Worlds Builder provisioning, or Greco reference implementation exists. It does not form Greco or any sibling World.
