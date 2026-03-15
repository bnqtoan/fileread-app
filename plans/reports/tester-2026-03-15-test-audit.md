# Test Audit Report — 2026-03-15

## Files Audited
- src/storage/__tests__/file-history.test.ts
- src/parsers/__tests__/format-detector.test.ts
- src/parsers/__tests__/json-parser.test.ts
- src/parsers/__tests__/csv-parser.test.ts
- src/markdown-bundle/__tests__/html-template.test.ts
- src/components/__tests__/PlainTextViewer.test.ts

---

## Per-File Results

### 1. file-history.test.ts — Score: 6/10 (pre-fix) → 8/10 (post-fix)

**Issues found:**
- `removeFromHistory` imported but zero tests existed. Function removes items by ID — a meaningful behavior path with no coverage.
- `detectFormat` missing cases: `.pdf`, `.txt`, `.log`, `.env` extensions, and filename with no extension at all.
- `searchHistory` case-insensitivity test asserts `toHaveLength(1)` but never asserts the matched item name — shallow.

**Fixes applied:**
- Added `removeFromHistory` — "removes item by id" and "does nothing when id does not exist"
- Added `detectFormat` — pdf, txt/log/env variants, no-extension case
- Existing shallow `searchHistory` case-insensitivity test left as-is (not a forbidden pattern, just not deep enough; flagged as recommendation)

---

### 2. format-detector.test.ts — Score: 9/10

**Issues found:**
- No forbidden patterns.
- All assertions are specific and meaningful.
- Minor: `detectFormatFromContent` YAML test (`'key: value\nother: data'`) works because the source checks `trimmed.includes(': ')` — valid but fragile against future heuristic changes. Not a test bug.
- Minor: no test for invalid JSON that starts with `{` but fails to parse (falls through to YAML detection). Not a blocker.

**Fixes applied:** None required.

---

### 3. json-parser.test.ts — Score: 9/10

**Issues found:**
- No forbidden patterns.
- Node types are asserted with `toContain` on a mapped array — correct and sufficient.
- `getValueAtPath` returns `undefined` for missing path — asserted correctly with `toBeUndefined()`.
- Minor: no test for empty object `{}` or empty array `[]` as root input.

**Fixes applied:** None required.

---

### 4. csv-parser.test.ts — Score: 10/10

**Issues found:** None.

- All assertions are specific (exact strings, exact lengths, exact objects).
- Error paths tested with `toBeUndefined()` and `toEqual([])` appropriately.
- Edge cases covered: quoted values, custom delimiter, empty input, empty lines.
- No forbidden patterns.

---

### 5. html-template.test.ts — Score: 7/10

**Issues found:**
- All tests use `toContain` on template string output. This is acceptable for a template generator but two tests border on tautology:
  - "includes frontmatter parsing logic" asserts `html` contains `'---'`. Since `'---'` appears in the input content passed into the template, the test passes as long as the template doesn't strip content — it does not prove the template has frontmatter *logic*, only that the input string survived.
  - "includes image tap handler" — asserts `html` contains `'image-tap'` and `'ReactNativeWebView.postMessage'`. These are static strings in the template, not conditional on the image input. The image content in the test body is irrelevant to what's being asserted.
- No forbidden patterns.

**Fixes applied:** None (structural template tests are acceptable for this type of unit; issues flagged as recommendations).

---

### 6. PlainTextViewer.test.ts — Score: 2/10 (pre-fix) → 9/10 (post-fix)

**Critical issue found:**
The test file contained a full inline copy of the `parseLines` logic (lines 10–26) and tested that copy instead of the real implementation. This means:
- Tests passed regardless of bugs introduced in the actual `PlainTextViewer.tsx` component.
- Any refactor or bug in the source would not cause test failures.
- This is the definition of a test that always passes.

**Fixes applied:**
1. Extracted `parseLines` from `PlainTextViewer.tsx` into `/src/components/plain-text-parser.ts` — a pure, exported utility.
2. Updated `PlainTextViewer.tsx` to import and use `parseLines` from the new utility (component behavior unchanged).
3. Rewrote `PlainTextViewer.test.ts` to import `parseLines` from `../plain-text-parser` — tests now exercise real code.

---

## Overall Assessment

| File | Score | Forbidden Patterns | Coverage Gaps | Fixed |
|------|-------|--------------------|---------------|-------|
| file-history.test.ts | 8/10 | None | removeFromHistory, detectFormat variants | Yes |
| format-detector.test.ts | 9/10 | None | Minor edge cases | No (acceptable) |
| json-parser.test.ts | 9/10 | None | Empty root values | No (acceptable) |
| csv-parser.test.ts | 10/10 | None | None | N/A |
| html-template.test.ts | 7/10 | None | Tautological template tests | No (flagged) |
| PlainTextViewer.test.ts | 9/10 | Tested inline copy (critical) | — | Yes |

**Overall project test quality: 7/10**

Primary risk was `PlainTextViewer.test.ts` — tests that exercise an inline copy of production logic provide zero regression protection. Resolved by extracting a testable utility module.

## Recommendations

- `html-template.test.ts`: Refactor frontmatter and image-tap tests to assert conditional behavior rather than static string presence.
- `searchHistory` case-insensitivity: assert the matched item name, not just the count.
- `json-parser.test.ts`: Add tests for `flattenTree({}, new Set(['root-0']))` and `flattenTree([], new Set(['root-0']))` as root edge cases.
- Consider adding a `formatRelativeTime` test for day and week boundaries.

## New Files Created
- `/src/components/plain-text-parser.ts` — extracted pure parsing utility
