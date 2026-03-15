# Traceability Report: {Slice Name}

## Summary

| Metric | Value |
|--------|-------|
| User Stories | 0/0 covered |
| Screens | 0/0 linked |
| E2E Tests | 0/0 meaningful |
| Manual Test Ready | ⬜ No |

---

## User Story → Screen → E2E Matrix

| US# | User Story | Screen(s) | E2E Test | Coverage |
|-----|------------|-----------|----------|----------|
| US-1 | {story} | {screen} | {test file:line} | ⬜/✅ |

---

## E2E Test Inventory

### Test File: `{file}.spec.ts`

| Test | Summary | Validates | Quality |
|------|---------|-----------|---------|
| `test name` | What user action/outcome this validates | US-#, Screen | ✅/⚠️/❌ |

**Quality Legend:**
- ✅ **Meaningful** — asserts business outcome, not just UI visibility
- ⚠️ **Shallow** — only checks visibility/navigation, no state verification
- ❌ **Useless** — always passes, mocked, or skipped

---

## Manual Testing Checklist

For human validation after E2E passes:

| # | Scenario | Expected Outcome | Validated |
|---|----------|------------------|-----------|
| 1 | {action} | {observable result} | ⬜ |

---

## Gaps & Recommendations

- [ ] {gap description}
