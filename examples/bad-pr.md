# Bad PR Example: Ambiguous Discount Change

## Scenario

The PR changes `calculateDiscount(cart, customer)` so VIP customers and large
orders both receive a flat `15` currency-unit discount. The PR description says
only: "Make discounts more generous."

## Changed Files

- `src/discount.js`
- `tests/discount.test.js`

## Problematic Review Comments

### Subjective blocker

> Blocker: I don't like flat discounts. Percentage discounts feel cleaner.

Why this is bad:

- No spec reference.
- No concrete correctness, security, data-loss, public API, artifact, or
  ownership risk.
- Style or preference is incorrectly treated as merge-blocking.

### Scope creep

> Blocker: While touching discounts, rewrite the cart model and rename all item
> fields to be more elegant.

Why this is bad:

- The requested rewrite is outside the declared PR scope.
- No required test case is named.
- The comment ignores AG-002 and RS-005.

### Missing owner boundary

> Approved. The test ownership change is fine.

Why this is bad:

- The reviewer decides on behalf of CODEOWNERS.
- The comment should request a human owner decision.

## Teaching Point

This review sounds active, but it is not grounded. It confuses preference with
blockers, expands scope, and makes owner decisions without citing
authoritative files.
