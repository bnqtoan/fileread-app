# BA Audit Report: {date}

## Slices Analyzed

| Slice | Ownership | User Stories |
|-------|-----------|--------------|
| {slice} | {modules} | {count} |

---

## Entity-Rule Matrix

| Entity | Field | {slice1} | {slice2} | Conflict? |
|--------|-------|----------|----------|-----------|
| {entity} | {field} | {values} | {values} | ✅/⚠️ |

---

## Conflicts

### 1. {Entity.field}
- **In {slice1}:** {values/rules}
- **In {slice2}:** {values/rules}
- **Impact:** {what breaks}
- **Recommendation:** {how to resolve}

---

## Missing Edge Cases

| # | Slice | Missing AC | Risk |
|---|-------|------------|------|
| 1 | {slice} | {description} | {low/med/high} |

---

## Orphan States

| Entity | State | Defined In | Used In | Issue |
|--------|-------|------------|---------|-------|
| {entity} | {state} | {location} | ⬜ none | Never reached |

---

## Summary

| Metric | Value |
|--------|-------|
| Rules Consistent | 0/0 |
| Conflicts | 0 |
| Missing Edge Cases | 0 |
| Orphan States | 0 |

---

## Next Steps

1. [ ] Resolve conflicts in `specs/cross-module-contracts.md`
2. [ ] Add missing ACs to slice specs
3. [ ] Remove or connect orphan states
