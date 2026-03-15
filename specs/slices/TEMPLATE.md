# Value Slice: {Slice Name}

Status: draft | in-progress | done
Priority: P0 | P1 | P2

## Overview

**User Journey:** {One sentence describing end-to-end flow}
**Primary Persona:** {learner | creator | admin}
**Business Value:** {Why this matters}

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Frontend
    participant API as Backend
    participant DB as Database

    U->>UI: {action}
    UI->>API: {request}
    API->>DB: {query}
    DB-->>API: {response}
    API-->>UI: {response}
    UI-->>U: {outcome}
```

## Module Dependencies

```mermaid
graph LR
    A[auth] --> B[module1]
    B --> C[module2]
    C --> D[outcome]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| auth | User identity | shared | ✅ |
| {module} | {role} | owned | ⬜ |

**Ownership Legend:**
- `owned` — This slice is primary owner, can modify freely
- `shared` — Used by multiple slices, coordinate changes
- `readonly` — Only consume APIs, do not modify

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| {name} | /path | {purpose} | ⬜ |

## API Endpoints

| Method | Endpoint | Exists | Tested |
|--------|----------|--------|--------|
| GET | /api/x | ✅ | ✅ |
| POST | /api/y | ✅ | ⬜ |

## User Stories (with Traceability)

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As a {persona}, I want to {action} so that {benefit} | {screen} | `{file}:{line}` | ⬜ |

**Definition of Done per story:**
- [ ] Screen spec exists with data-testid assignments
- [ ] E2E test validates business outcome (not just visibility)
- [ ] Test summary documents what is validated

## Acceptance Criteria

```gherkin
Feature: {Slice Name}

  Scenario: US-1 Happy path
    Given {precondition}
    When {action}
    Then {outcome}

  Scenario: US-1 Error case
    Given {precondition}
    When {invalid action}
    Then {error handling}
```

## Implementation Plan

1. **Design** — product-designer creates screen specs
2. **Test** — test-writer generates E2E from Gherkin
3. **Implement** — frontend builds screens, wires to APIs
4. **Validate** — all tests pass, principles satisfied

## Progress

- [ ] Screen specs created
- [ ] E2E tests written (RED)
- [ ] Implementation complete
- [ ] Tests pass (GREEN)
- [ ] Principle validation
- [ ] **Traceability report:** `specs/reports/{slice}-traceability.md`

## Traceability (filled after completion)

| Metric | Value |
|--------|-------|
| User Stories Covered | 0/0 |
| E2E Tests (Meaningful) | 0/0 |
| Manual Test Checklist | [link](../reports/{slice}-traceability.md#manual-testing-checklist) |
