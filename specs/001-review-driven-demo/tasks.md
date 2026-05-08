# Tasks: Review-Driven Demo Repository

**Input**: Design documents from `/specs/001-review-driven-demo/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Tests are required by the plan and quickstart: local `npm test` must
validate the sample JavaScript behavior and required spec artifact structure.

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing. The execution order follows the requested sequence:
documents and guardrails, CODEOWNERS and PR templates, sample code, CI checks,
then demo scenario.

**Constitution Requirements**: Tasks that change review behavior, public API,
security, correctness, or data-loss handling MUST cite the relevant FR/SC,
acceptance scenario, contract, or constitution principle. Every proposed change
task MUST include the reason for the change and the test case that validates it.
Tasks MUST NOT include unrelated cleanup or broad refactors outside the declared
review scope.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and has no dependency on incomplete tasks
- **[Story]**: Which user story this task belongs to
- Every task includes exact file paths

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the static repository skeleton and local Node.js test entry point.

- [x] T001 Create root directories `docs/`, `examples/`, `src/`, `tests/`, `.github/ISSUE_TEMPLATE/`, and `.github/workflows/`
- [x] T002 Create `package.json` with repository metadata and an `npm test` script that runs Node.js tests in `tests/`
- [x] T003 Create initial `README.md` with title, purpose, and links reserved for `docs/review-spec.md`, `docs/ai-guardrails.md`, `examples/bad-pr.md`, `examples/good-pr.md`, and `npm test`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish authoritative review documents and guardrails before any examples or code depend on them.

**CRITICAL**: No user story work can begin until authoritative review rules exist.

- [x] T004 Create `docs/review-spec.md` with requirement IDs `RS-001` through `RS-008` covering scope, public API boundary, blocker categories, authoritative files, review comment format, required artifacts, CODEOWNERS escalation, and forbidden unapproved changes
- [x] T005 Create `docs/ai-guardrails.md` with guardrail IDs `AG-001` through `AG-008` mapped to constitution principles for spec citation, scope discipline, severity discipline, CODEOWNERS boundaries, reason plus test case, public API safety, style-only recommendations, and no backend expansion
- [x] T006 Update `README.md` to mark `.specify/memory/constitution.md`, `specs/001-review-driven-demo/spec.md`, `docs/review-spec.md`, `docs/ai-guardrails.md`, and `.github/CODEOWNERS` as authoritative files
- [x] T007 Add a review comment template section to `docs/review-spec.md` matching `specs/001-review-driven-demo/contracts/review-comment-format.md`
- [x] T008 Add a forbidden-without-approval section to `docs/review-spec.md` matching `specs/001-review-driven-demo/contracts/repository-structure.md`

**Checkpoint**: Review authority is defined and can be cited by all later tasks.

---

## Phase 3: User Story 1 - Demonstrate Spec-Grounded Review (Priority: P1) MVP

**Goal**: A presenter can open the repository and demonstrate how AI review uses explicit specs and guardrails instead of subjective comments.

**Independent Test**: Open `README.md`, `docs/review-spec.md`, and `docs/ai-guardrails.md`; verify the review flow, authoritative files, blocker rules, and comment format are identifiable within 10 minutes.

### Tests for User Story 1

- [x] T009 [US1] Add documentation assertions for required authoritative files to `tests/spec-structure.test.js`

### Implementation for User Story 1

- [x] T010 [P] [US1] Add artifact map and presenter walkthrough links to `README.md`
- [x] T011 [P] [US1] Add sample public API contract for `calculateDiscount` to `docs/review-spec.md`
- [x] T012 [P] [US1] Add AI reviewer do/don't examples for spec-grounded comments to `docs/ai-guardrails.md`
- [x] T013 [US1] Add an ambiguous change scenario summary to `docs/review-spec.md` that requires reviewers to cite `RS-` and `AG-` IDs
- [x] T014 [US1] Verify `tests/spec-structure.test.js` checks `README.md`, `docs/review-spec.md`, and `docs/ai-guardrails.md`

**Checkpoint**: User Story 1 is independently demoable with docs and guardrails only.

---

## Phase 4: User Story 4 - Respect Ownership and Scope (Priority: P4)

**Goal**: The demo shows that AI reviewers do not make CODEOWNERS decisions or expand review scope.

**Independent Test**: Inspect `.github/CODEOWNERS`, `.github/pull_request_template.md`, issue templates, and review docs; verify owner decisions and scope boundaries are explicit.

### Tests for User Story 4

- [x] T015 [US4] Add structure assertions for `.github/CODEOWNERS`, `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/bug_report.md`, and `.github/ISSUE_TEMPLATE/review_spec_gap.md` to `tests/spec-structure.test.js`

### Implementation for User Story 4

- [x] T016 [P] [US4] Create `.github/CODEOWNERS` with ownership entries for `docs/`, `src/`, `tests/`, `.github/workflows/`, and `examples/`
- [x] T017 [P] [US4] Create `.github/pull_request_template.md` requiring linked spec artifacts, declared scope, public API impact, CODEOWNERS impact, blocker/recommendation summary, and test evidence
- [x] T018 [P] [US4] Create `.github/ISSUE_TEMPLATE/bug_report.md` for runtime or correctness defects with fields for observed behavior, expected behavior, spec reference, and test case
- [x] T019 [P] [US4] Create `.github/ISSUE_TEMPLATE/review_spec_gap.md` for missing or ambiguous review rules with fields for affected artifact, ambiguity, proposed clarification, and owner decision needed
- [x] T020 [US4] Add CODEOWNERS escalation examples to `docs/ai-guardrails.md`
- [x] T021 [US4] Add scope and ownership checks to `docs/review-spec.md`

**Checkpoint**: Ownership and scope boundaries are enforceable by repository conventions.

---

## Phase 5: User Story 2 - Compare Bad and Good PR Examples (Priority: P2)

**Goal**: The repository contains paired bad and good PR examples that make subjective review visible and contrast it with spec-grounded review.

**Independent Test**: Compare `examples/bad-pr.md` and `examples/good-pr.md`; verify the bad example lacks or misuses spec citations, while the good example uses severity, spec reference, reason, action, test case, and owner decision fields.

### Tests for User Story 2

- [x] T022 [US2] Add structure assertions for `examples/bad-pr.md` and `examples/good-pr.md` to `tests/spec-structure.test.js`

### Implementation for User Story 2

- [x] T023 [P] [US2] Create `examples/bad-pr.md` showing an ambiguous discount change with subjective comments, scope creep, missing spec references, and incorrect blocker severity
- [x] T024 [P] [US2] Create `examples/good-pr.md` showing the same ambiguous discount change reviewed with the required review comment format from `docs/review-spec.md`
- [x] T025 [US2] Add at least one style-only recommendation and one correctness Blocker to `examples/good-pr.md`
- [x] T026 [US2] Add a public API approval example to `examples/good-pr.md` that cites `docs/review-spec.md`
- [x] T027 [US2] Add a CODEOWNERS escalation example to `examples/good-pr.md` that does not decide on behalf of the owner
- [x] T028 [US2] Update `README.md` with a side-by-side reading path for `examples/bad-pr.md` and `examples/good-pr.md`

**Checkpoint**: The bad/good PR comparison is usable as a self-contained talk segment.

---

## Phase 6: User Story 3 - Enforce Review Artifacts in CI (Priority: P3)

**Goal**: Local checks and GitHub Actions verify required spec artifacts and sample code behavior.

**Independent Test**: Run `npm test`; verify missing required artifacts fail with named paths and complete repository structure passes.

### Tests for User Story 3

- [x] T029 [US3] Create `tests/discount.test.js` with Node.js tests for the public `calculateDiscount` behavior documented in `docs/review-spec.md`
- [x] T030 [US3] Create `tests/spec-structure.test.js` with required path checks from `specs/001-review-driven-demo/contracts/spec-artifact-check.md`

### Implementation for User Story 3

- [x] T031 [P] [US3] Create `src/discount.js` with exported `calculateDiscount` behavior intentionally small enough for review demos
- [x] T032 [US3] Update `package.json` so `npm test` runs both `tests/discount.test.js` and `tests/spec-structure.test.js`
- [x] T033 [US3] Create `.github/workflows/spec-check.yml` that checks out the repository, sets up Node.js, and runs `npm test`
- [x] T034 [US3] Update `docs/review-spec.md` to cite `tests/discount.test.js` and `tests/spec-structure.test.js` as validation evidence
- [x] T035 [US3] Run `npm test` and fix failures in `src/discount.js`, `tests/discount.test.js`, or `tests/spec-structure.test.js`

**Checkpoint**: CI-ready checks demonstrate that review artifacts are enforceable.

---

## Final Phase: Polish & Demo Scenario

**Purpose**: Finish the talk walkthrough and verify the repository tells the intended story end to end.

- [x] T036 Create `docs/demo-script.md` with a 10-minute talk flow covering README, review spec, guardrails, CODEOWNERS, bad PR, good PR, local tests, and GitHub Actions
- [x] T037 Update `README.md` to link `docs/demo-script.md` and show the recommended demo order
- [x] T038 Verify every Blocker in `examples/good-pr.md` cites `docs/review-spec.md`, `docs/ai-guardrails.md`, `.github/CODEOWNERS`, or `.specify/memory/constitution.md`
- [x] T039 Verify no style-only issue in `examples/good-pr.md` is labeled as a Blocker
- [x] T040 Verify every proposed change in `examples/good-pr.md` includes a reason and a concrete test case
- [x] T041 Run `npm test` and record the passing command in `README.md`
- [x] T042 Review `docs/demo-script.md` against `specs/001-review-driven-demo/quickstart.md` and ensure the demo can be completed without backend setup

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **US1 Demonstrate Spec-Grounded Review (Phase 3)**: Depends on Foundational.
- **US4 Respect Ownership and Scope (Phase 4)**: Depends on Foundational and should precede PR examples.
- **US2 Compare Bad and Good PR Examples (Phase 5)**: Depends on US1 and US4 because examples cite docs and CODEOWNERS.
- **US3 Enforce Review Artifacts in CI (Phase 6)**: Depends on US1, US2, and US4 because structure tests must know required artifacts.
- **Polish & Demo Scenario**: Depends on all user stories.

### User Story Dependencies

- **User Story 1 (P1)**: MVP; can be completed after Foundational.
- **User Story 4 (P4)**: Needed before PR examples so ownership rules exist.
- **User Story 2 (P2)**: Uses docs and ownership artifacts from US1 and US4.
- **User Story 3 (P3)**: Verifies artifacts created by US1, US4, and US2.

### Within Each User Story

- Write or update tests before relying on implementation behavior.
- Create authoritative docs before examples that cite them.
- Create CODEOWNERS and templates before examples that demonstrate ownership.
- Create sample code before running behavior tests.
- Create structure tests before GitHub Actions workflow depends on them.

### Parallel Opportunities

- T010, T011, and T012 can run in parallel after Phase 2.
- T016, T017, T018, and T019 can run in parallel after T015.
- T023 and T024 can run in parallel after Phase 4.
- T031 can run in parallel with workflow drafting after T029 and T030 exist.
- Final verification tasks T038, T039, and T040 can run in parallel.

---

## Parallel Example: User Story 4

```bash
Task: "Create .github/CODEOWNERS with ownership entries for docs/, src/, tests/, .github/workflows/, and examples/"
Task: "Create .github/pull_request_template.md requiring linked spec artifacts, declared scope, public API impact, CODEOWNERS impact, blocker/recommendation summary, and test evidence"
Task: "Create .github/ISSUE_TEMPLATE/bug_report.md for runtime or correctness defects with fields for observed behavior, expected behavior, spec reference, and test case"
Task: "Create .github/ISSUE_TEMPLATE/review_spec_gap.md for missing or ambiguous review rules with fields for affected artifact, ambiguity, proposed clarification, and owner decision needed"
```

## Parallel Example: User Story 2

```bash
Task: "Create examples/bad-pr.md showing an ambiguous discount change with subjective comments, scope creep, missing spec references, and incorrect blocker severity"
Task: "Create examples/good-pr.md showing the same ambiguous discount change reviewed with the required review comment format from docs/review-spec.md"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2.
2. Complete User Story 1.
3. Stop and validate that the repository can explain spec-grounded review with docs only.

### Incremental Delivery

1. Add CODEOWNERS and templates to establish ownership and scope.
2. Add bad and good PR examples for the main comparison.
3. Add JavaScript sample code and local checks.
4. Add GitHub Actions so the artifact contract is enforced in CI.
5. Add final demo script for the talk.

### Validation

1. Run `npm test`.
2. Read `examples/good-pr.md` and verify each comment follows the review comment contract.
3. Follow `docs/demo-script.md` without starting a backend or hosted service.

## Notes

- [P] tasks touch separate files and can run in parallel after their dependencies are met.
- Every task uses exact paths from the repository structure contract.
- The requested execution order is preserved even where user story priorities differ.
