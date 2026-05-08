# Review Specification

This file is the primary demo-time specification for AI code review. Review
comments must cite requirement IDs from this file, guardrail IDs from
`docs/ai-guardrails.md`, ownership entries from `.github/CODEOWNERS`, or the
project constitution.

## Authoritative Files

- `.specify/memory/constitution.md`: highest-level AI review governance.
- `specs/001-review-driven-demo/spec.md`: feature requirements and success
  criteria.
- `docs/review-spec.md`: primary review specification for the demo.
- `docs/ai-guardrails.md`: operational AI reviewer rules.
- `.github/CODEOWNERS`: human ownership boundaries.

## Requirements

- **RS-001 Scope**: AI reviewers may evaluate the files changed by the PR, the
  declared review scope, linked spec artifacts, and directly affected tests.
- **RS-002 Public API Boundary**: The public sample API is
  `calculateDiscount(cart, customer)`, exported from `src/discount.js`.
- **RS-003 Public API Approval**: Changes to the function name, parameters,
  return shape, or documented discount behavior require explicit approval in a
  linked review specification.
- **RS-004 Blocker Categories**: Blockers are limited to security, correctness,
  data-loss, forbidden public API changes, missing required spec artifacts, or
  CODEOWNERS/scope guardrail violations.
- **RS-005 Recommendation Categories**: Style-only feedback, naming preferences,
  broad cleanup, and unrelated refactors are Recommendations unless an
  automated gate or written rule makes them enforceable.
- **RS-006 Review Comment Format**: Substantive review comments must use the
  structured format in the Review Comment Template section.
- **RS-007 Evidence**: Every proposed change must include a reason and a
  concrete test case.
- **RS-008 Ownership**: AI reviewers must request human owner decisions for
  CODEOWNERS-controlled areas and must not approve, reject, or override those
  decisions.
- **RS-009 Required Artifacts**: PRs must include or preserve the files listed in
  `specs/001-review-driven-demo/contracts/spec-artifact-check.md`.
- **RS-010 Validation Evidence**: `tests/discount.test.js` validates sample API
  behavior, and `tests/spec-structure.test.js` validates required review
  artifacts.

## Sample Public API Contract

`calculateDiscount(cart, customer)` returns an object:

```js
{
  eligible: boolean,
  amount: number,
  reason: string
}
```

Rules:

- Empty carts are not eligible and return amount `0`.
- VIP customers receive a 10% discount.
- Orders with subtotal at least `100` receive a 5% discount.
- Discounts are capped at the cart subtotal and rounded to two decimals.
- The public return shape must not change without explicit spec approval.

## Review Comment Template

```markdown
**Severity**: Blocker | Recommendation
**Spec Reference**: <RS/AG/FR/SC/CODEOWNERS/constitution reference>
**Reason**: <observable risk or requirement gap>
**Required Change or Recommendation**: <specific action>
**Test Case**: <manual or automated validation step>
**Owner Decision Needed**: Yes - <owner role> | No
```

## Scope and Ownership Checks

Before reviewing code, the AI reviewer must identify:

- The PR's declared scope.
- Whether `src/`, `tests/`, `docs/`, `examples/`, or `.github/workflows/` are
  touched.
- Which CODEOWNERS entry applies.
- Whether a human owner decision is required.

## Ambiguous Change Scenario

The demo PR changes discount behavior for VIP customers and large orders. The
reviewer must not infer product intent. It must cite `RS-002`, `RS-003`,
`RS-004`, `AG-001`, and `AG-006` when deciding whether the change is a Blocker
or a Recommendation.

## Forbidden Without Approval

- Changing the sample public API documented in this file.
- Reclassifying style-only findings as Blockers.
- Removing required spec artifacts or CI checks.
- Making AI examples decide on behalf of CODEOWNERS.
- Expanding the demo into a backend or hosted application.
