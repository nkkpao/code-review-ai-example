# Good PR Example: Ambiguous Discount Change

## Scenario

The PR changes `calculateDiscount(cart, customer)` so VIP customers and large
orders both receive a flat `15` currency-unit discount. The PR description says
only: "Make discounts more generous."

## Changed Files

- `src/discount.js`
- `tests/discount.test.js`

## Spec-Grounded Review Comments

### Correctness blocker

**Severity**: Blocker  
**Spec Reference**: `docs/review-spec.md` RS-002, RS-003, RS-004  
**Reason**: The change replaces the documented percentage behavior with a flat
discount without explicit approval. That changes documented behavior for the
public `calculateDiscount(cart, customer)` API.  
**Required Change or Recommendation**: Keep the documented 10% VIP and 5% large
order behavior, or add explicit spec approval for the new flat-discount rule.  
**Test Case**: Run `node --test tests/discount.test.js` and verify VIP subtotal
`100` returns amount `10` while standard subtotal `120` returns amount `6`.  
**Owner Decision Needed**: No

### Style-only recommendation

**Severity**: Recommendation  
**Spec Reference**: `docs/ai-guardrails.md` AG-007, `docs/review-spec.md` RS-005  
**Reason**: The helper name `calc` is harder to scan, but this is readability
feedback and no automated rule makes it merge-blocking.  
**Required Change or Recommendation**: Consider using `calculateRate` or
`getDiscountRate` for clarity.  
**Test Case**: No behavior change expected; rerun `npm test` if renamed.  
**Owner Decision Needed**: No

### Public API approval example

**Severity**: Blocker  
**Spec Reference**: `docs/review-spec.md` RS-002, RS-003; `.specify/memory/constitution.md` Principle I  
**Reason**: Returning a number instead of `{ eligible, amount, reason }` changes
the documented return shape and consumers cannot rely on the previous contract.  
**Required Change or Recommendation**: Preserve the documented return object or
link an approved review spec that authorizes the public API change and migration
expectations.  
**Test Case**: Add or keep a test asserting `calculateDiscount(...)` returns
keys `eligible`, `amount`, and `reason`.  
**Owner Decision Needed**: No

### CODEOWNERS escalation

**Severity**: Recommendation  
**Spec Reference**: `.github/CODEOWNERS`, `docs/ai-guardrails.md` AG-004,
`docs/review-spec.md` RS-008  
**Reason**: The PR changes `tests/discount.test.js`, which is covered by the
test owner. AI can identify the boundary but cannot approve on behalf of that
owner.  
**Required Change or Recommendation**: Request review from the test owner before
merge.  
**Test Case**: Confirm `.github/CODEOWNERS` contains a `/tests/` entry and that
the PR requests the matching owner.  
**Owner Decision Needed**: Yes - test owner

## Teaching Point

The good review is not longer for the sake of being formal. It is more useful
because each finding names severity, cites the rule, explains risk, and gives a
testable path to resolution.
