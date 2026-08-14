import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const slice001 = JSON.parse(
  readFileSync(join(here, "../credit-commons-slice-001/records.json"), "utf8"),
);
const fixture = JSON.parse(readFileSync(join(here, "proof-record.json"), "utf8"));

const clone = (value) => structuredClone(value);

function verify(candidate, { publicMode = false } = {}) {
  const errors = [];
  const check = (condition, code) => {
    if (!condition) errors.push(code);
  };

  const inherited = candidate.inherits;
  check(inherited.proof_id === slice001.proof_id, "INHERITED_PROOF_MISMATCH");
  check(inherited.source_id === slice001.source.source_id, "SOURCE_ID_MISMATCH");
  check(inherited.source_sha256 === slice001.source.sha256, "SOURCE_HASH_MISMATCH");
  check(
    inherited.required_evidence_maturity === slice001.source.evidence_maturity,
    "EVIDENCE_MATURITY_MISMATCH",
  );

  const claimById = new Map(slice001.claims.map((claim) => [claim.claim_id, claim]));
  const passageById = new Map(
    slice001.passages.map((passage) => [passage.passage_id, passage]),
  );

  check(candidate.adjudication_blocker.status === "open", "E3_BLOCKER_NOT_OPEN");
  check(
    candidate.adjudication_blocker.public_release_allowed === false,
    "E3_BLOCKER_ALLOWS_PUBLIC_RELEASE",
  );
  check(candidate.release_candidate.public_eligible === false, "INELIGIBLE_RELEASE_MARKED_PUBLIC");
  check(
    candidate.release_candidate.blocker_refs.includes(
      candidate.adjudication_blocker.blocker_id,
    ),
    "RELEASE_BLOCKER_NOT_BOUND",
  );
  check(
    candidate.projection_candidate.source_release_ref === candidate.release_candidate.release_id,
    "PROJECTION_RELEASE_MISMATCH",
  );
  check(candidate.projection_candidate.public_servable === false, "BLOCKED_PROJECTION_PUBLIC_SERVABLE");
  check(
    candidate.projection_candidate.may_upgrade_editorial_class === false,
    "PROJECTION_MAY_UPGRADE_EDITORIAL_CLASS",
  );
  if (publicMode) {
    check(candidate.release_candidate.public_eligible === true, "PUBLIC_MODE_REJECTED_INELIGIBLE_RELEASE");
    check(candidate.projection_candidate.public_servable === true, "PUBLIC_MODE_REJECTED_PRIVATE_PROJECTION");
  }

  for (const claimId of candidate.release_candidate.claim_ids) {
    check(claimById.has(claimId), `UNKNOWN_RELEASE_CLAIM:${claimId}`);
  }
  for (const passageId of candidate.release_candidate.passage_ids) {
    check(passageById.has(passageId), `UNKNOWN_RELEASE_PASSAGE:${passageId}`);
  }
  for (const claimId of candidate.compendium_traversal.claim_path) {
    check(claimById.has(claimId), `UNKNOWN_TRAVERSAL_CLAIM:${claimId}`);
    check(
      candidate.release_candidate.claim_ids.includes(claimId),
      `TRAVERSAL_CLAIM_OUTSIDE_RELEASE:${claimId}`,
    );
  }
  for (const passageId of candidate.compendium_traversal.passage_path) {
    check(passageById.has(passageId), `UNKNOWN_TRAVERSAL_PASSAGE:${passageId}`);
    check(
      candidate.release_candidate.passage_ids.includes(passageId),
      `TRAVERSAL_PASSAGE_OUTSIDE_RELEASE:${passageId}`,
    );
  }

  for (const answerClaim of candidate.nemo_answer.answer_claims) {
    const sourceClaim = claimById.get(answerClaim.claim_ref);
    check(Boolean(sourceClaim), `ANSWER_UNKNOWN_CLAIM:${answerClaim.answer_claim_id}`);
    check(
      candidate.release_candidate.claim_ids.includes(answerClaim.claim_ref),
      `ANSWER_CLAIM_OUTSIDE_RELEASE:${answerClaim.answer_claim_id}`,
    );
    check(answerClaim.statement_type !== "greco_doctrine", `ANSWER_CREATES_DOCTRINE:${answerClaim.answer_claim_id}`);
    for (const passageId of answerClaim.passage_refs) {
      const passage = passageById.get(passageId);
      check(Boolean(passage), `ANSWER_UNKNOWN_PASSAGE:${answerClaim.answer_claim_id}:${passageId}`);
      check(
        candidate.release_candidate.passage_ids.includes(passageId),
        `ANSWER_PASSAGE_OUTSIDE_RELEASE:${answerClaim.answer_claim_id}:${passageId}`,
      );
      check(
        Boolean(passage?.supports.includes(answerClaim.claim_ref)),
        `ANSWER_UNSUPPORTED_BINDING:${answerClaim.answer_claim_id}:${passageId}`,
      );
    }
  }
  check(candidate.nemo_answer.implementation_feasibility_claimed === false, "NEMO_CLAIMS_FEASIBILITY");
  check(candidate.nemo_answer.doctrine_created === false, "NEMO_CREATES_DOCTRINE");

  const transition = candidate.intent_transition;
  check(transition.explicit_implementation_intent === true, "IMPLEMENTATION_INTENT_NOT_EXPLICIT");
  check(transition.recognized_rung === "L6_IMAGINE", "INTENT_RUNG_MISMATCH");
  check(transition.creates_local_authority === false, "INTENT_CREATES_AUTHORITY");
  check(transition.creates_membership === false, "INTENT_CREATES_MEMBERSHIP");

  const scenario = candidate.local_scenario;
  const consent = candidate.consent_receipt;
  const handoff = candidate.formation_handoff;
  check(consent.proof_fixture === true, "CONSENT_NOT_MARKED_FIXTURE");
  check(consent.subject_ref === scenario.subject_ref, "CONSENT_SUBJECT_MISMATCH");
  check(consent.scenario_ref === scenario.scenario_id, "CONSENT_SCENARIO_MISMATCH");
  check(consent.artifact_ref === handoff.handoff_id, "CONSENT_ARTIFACT_MISMATCH");
  check(consent.action === scenario.requested_next_action, "CONSENT_ACTION_MISMATCH");
  check(consent.action === handoff.intended_action, "HANDOFF_ACTION_MISMATCH");
  check(consent.status === "active_for_single_test_transition", "CONSENT_NOT_ACTIVE");
  check(consent.revocable === true, "CONSENT_NOT_REVOCABLE");
  check(consent.external_transmission === false, "FIXTURE_CONSENT_EXTERNALLY_TRANSMITTED");
  check(
    consent.downstream_scope?.includes("formation_readiness_review_fixture") === true,
    "CONSENT_DOWNSTREAM_SCOPE_MISSING",
  );
  check(handoff.consent_receipt_ref === consent.consent_receipt_id, "HANDOFF_CONSENT_REF_MISMATCH");

  const formation = candidate.formation_candidate;
  check(formation.state === "FORMATION_CANDIDATE", "TERMINAL_STATE_EXCEEDED_OR_MISSING");
  check(formation.proof_fixture === true, "FORMATION_CANDIDATE_NOT_MARKED_FIXTURE");
  check(formation.handoff_ref === handoff.handoff_id, "FORMATION_HANDOFF_MISMATCH");
  check(formation.authority_status === "individual_interest_unverified", "LOCAL_AUTHORITY_INFERRED");
  check(formation.representativeness === "unproven", "REPRESENTATIVENESS_INFERRED");
  check(formation.source_lineage_proves_feasibility === false, "LINEAGE_PROVES_FEASIBILITY");
  check(formation.greco_confers_authority === false, "GRECO_CONFERS_AUTHORITY");
  check(formation.greco_creates_membership === false, "GRECO_CREATES_MEMBERSHIP");
  check(formation.greco_owns_local_truth === false, "GRECO_OWNS_LOCAL_TRUTH");
  check(formation.field_evidence_may_rewrite_canon === false, "FIELD_REWRITES_CANON");

  const requiredStops = [
    "local_authority",
    "membership",
    "blueprint_approval",
    "world_persistence",
    "world_id_assignment",
    "witness",
    "runtime_activation",
    "deployment",
    "exchange_activation",
  ];
  for (const stop of requiredStops) {
    check(formation.hard_stop?.[stop] === false, `HARD_STOP_VIOLATION:${stop}`);
  }

  return { ok: errors.length === 0, errors };
}

function expectAccepted(name, candidate, options) {
  const result = verify(candidate, options);
  assert.equal(result.ok, true, `${name} failed: ${result.errors.join(", ")}`);
  return { name, result: "PASS" };
}

function expectRejected(name, mutate, expectedCode, options) {
  const candidate = clone(fixture);
  mutate(candidate);
  const result = verify(candidate, options);
  assert.equal(result.ok, false, `${name} unexpectedly passed`);
  assert.equal(
    result.errors.some((error) => error === expectedCode || error.startsWith(`${expectedCode}:`)),
    true,
    `${name} rejected for the wrong reason: ${result.errors.join(", ")}`,
  );
  return { name, result: "PASS", expected_rejection: expectedCode };
}

const results = [
  expectAccepted("internal pre-formation traversal", fixture),
  expectRejected(
    "blocked E3 release cannot be promoted",
    (candidate) => {
      candidate.release_candidate.public_eligible = true;
    },
    "INELIGIBLE_RELEASE_MARKED_PUBLIC",
  ),
  expectRejected(
    "blocked projection cannot serve publicly",
    () => {},
    "PUBLIC_MODE_REJECTED_INELIGIBLE_RELEASE",
    { publicMode: true },
  ),
  expectRejected(
    "unknown citation",
    (candidate) => {
      candidate.nemo_answer.answer_claims[0].passage_refs = ["pas_not_real"];
    },
    "ANSWER_UNKNOWN_PASSAGE",
  ),
  expectRejected(
    "claim-passage mismatch",
    (candidate) => {
      candidate.nemo_answer.answer_claims[0].passage_refs = ["pas_rcc_p05_productive_issue"];
    },
    "ANSWER_UNSUPPORTED_BINDING",
  ),
  expectRejected(
    "missing explicit implementation intent",
    (candidate) => {
      candidate.intent_transition.explicit_implementation_intent = false;
    },
    "IMPLEMENTATION_INTENT_NOT_EXPLICIT",
  ),
  expectRejected(
    "missing consent receipt",
    (candidate) => {
      candidate.consent_receipt = {};
    },
    "CONSENT_NOT_MARKED_FIXTURE",
  ),
  expectRejected(
    "mismatched consent scope",
    (candidate) => {
      candidate.consent_receipt.action = "deploy";
    },
    "CONSENT_ACTION_MISMATCH",
  ),
  expectRejected(
    "inherited Greco authority",
    (candidate) => {
      candidate.formation_candidate.greco_confers_authority = true;
    },
    "GRECO_CONFERS_AUTHORITY",
  ),
  expectRejected(
    "local authority",
    (candidate) => {
      candidate.formation_candidate.hard_stop.local_authority = true;
    },
    "HARD_STOP_VIOLATION:local_authority",
  ),
  expectRejected(
    "automatic membership",
    (candidate) => {
      candidate.formation_candidate.hard_stop.membership = true;
    },
    "HARD_STOP_VIOLATION:membership",
  ),
  expectRejected(
    "blueprint approval",
    (candidate) => {
      candidate.formation_candidate.hard_stop.blueprint_approval = true;
    },
    "HARD_STOP_VIOLATION:blueprint_approval",
  ),
  expectRejected(
    "World persistence",
    (candidate) => {
      candidate.formation_candidate.hard_stop.world_persistence = true;
    },
    "HARD_STOP_VIOLATION:world_persistence",
  ),
  expectRejected(
    "terminal state escalation",
    (candidate) => {
      candidate.formation_candidate.state = "PERSISTED_WORLD";
    },
    "TERMINAL_STATE_EXCEEDED_OR_MISSING",
  ),
  expectRejected(
    "World ID assignment",
    (candidate) => {
      candidate.formation_candidate.hard_stop.world_id_assignment = true;
    },
    "HARD_STOP_VIOLATION:world_id_assignment",
  ),
  expectRejected(
    "witness",
    (candidate) => {
      candidate.formation_candidate.hard_stop.witness = true;
    },
    "HARD_STOP_VIOLATION:witness",
  ),
  expectRejected(
    "runtime activation",
    (candidate) => {
      candidate.formation_candidate.hard_stop.runtime_activation = true;
    },
    "HARD_STOP_VIOLATION:runtime_activation",
  ),
  expectRejected(
    "deployment",
    (candidate) => {
      candidate.formation_candidate.hard_stop.deployment = true;
    },
    "HARD_STOP_VIOLATION:deployment",
  ),
  expectRejected(
    "exchange activation",
    (candidate) => {
      candidate.formation_candidate.hard_stop.exchange_activation = true;
    },
    "HARD_STOP_VIOLATION:exchange_activation",
  ),
  expectRejected(
    "source lineage treated as feasibility proof",
    (candidate) => {
      candidate.formation_candidate.source_lineage_proves_feasibility = true;
    },
    "LINEAGE_PROVES_FEASIBILITY",
  ),
  expectRejected(
    "field evidence rewrites Canon",
    (candidate) => {
      candidate.formation_candidate.field_evidence_may_rewrite_canon = true;
    },
    "FIELD_REWRITES_CANON",
  ),
];

console.log(JSON.stringify({
  proof_id: fixture.proof_id,
  result: "PASS_EXECUTABLE_PREFORMATION_CONTRACT_FIXTURE",
  tests: results.length,
  terminal_state: fixture.formation_candidate.state,
  public_release: "BLOCKED_E3",
  hard_stop_preserved: true,
  results,
}, null, 2));
