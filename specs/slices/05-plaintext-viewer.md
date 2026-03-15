# Value Slice: Plain Text / Log Viewer

Status: implemented
Priority: P1

## Overview

**User Journey:** User opens TXT/LOG/ENV file → sees syntax-highlighted content → copies sections
**Primary Persona:** Developer on Mobile
**Business Value:** Fallback viewer for any text-based format

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant FR as Fileread
    participant FD as Format Detector
    participant TV as Text Viewer

    U->>FR: Open .log file
    FR->>FD: Detect format
    FD-->>FR: Plain text
    FR->>TV: Load with highlighting
    TV-->>U: Syntax-highlighted text
```

## Module Dependencies

```mermaid
graph LR
    A[share-receiver] --> B[format-detector]
    B --> C[text-viewer]
    C --> D[syntax-highlighter]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| format-detector | Detect txt/log/env | shared | ✅ |
| text-viewer | Scrollable text | owned | ✅ |
| syntax-highlighter | Optional highlighting | owned | ✅ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Viewer | /viewer | Text display | ⬜ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As a developer, I want TXT files readable so that I can view notes | Viewer | ✅ | ✅ |
| US-2 | As a developer, I want LOG files with line numbers so that I can debug | Viewer | ✅ | ✅ |
| US-3 | As a developer, I want ENV files with key=value highlighting so that I can read configs | Viewer | ✅ | ✅ |
| US-4 | As a developer, I want to select and copy text so that I can use content | Viewer | ✅ | ✅ |

## Acceptance Criteria

```gherkin
Feature: Plain Text Viewer

  Scenario: US-1 Display TXT
    Given plain text file
    When opened
    Then content displays in monospace font

  Scenario: US-2 LOG with line numbers
    Given .log file
    When opened
    Then each line has line number

  Scenario: US-3 ENV highlighting
    Given .env file with KEY=value pairs
    When opened
    Then keys are highlighted differently from values

  Scenario: US-4 Text selection
    Given text displayed
    When long press and drag
    Then text is selectable
    And copy action available
```

## Implementation Plan

1. **Text component** — ScrollView + Text with monospace
2. **Line numbers** — Prefix each line
3. **Highlighting** — Basic regex for key=value
4. **Selection** — Native text selection

## Progress

- [x] Screen specs created
- [x] E2E tests written (RED)
- [x] Implementation complete
- [x] Tests pass (GREEN) — 95/95
- [x] Principle validation
- [x] **Traceability report:** `specs/reports/05-plaintext-viewer-traceability.md`
