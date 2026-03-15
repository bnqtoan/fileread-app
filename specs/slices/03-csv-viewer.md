# Value Slice: CSV Table Viewer

Status: implemented
Priority: P1

## Overview

**User Journey:** User receives CSV file → opens in Fileread → sees formatted table → copies cell/row/column
**Primary Persona:** No-code Builder
**Business Value:** Tabular data viewing for automation outputs

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant FR as Fileread
    participant FD as Format Detector
    participant CP as CSV Parser
    participant TV as Table View

    U->>FR: Open .csv file
    FR->>FD: Detect format
    FD-->>FR: CSV
    FR->>CP: Parse CSV
    CP-->>TV: Rows + headers
    TV-->>U: Virtualized table
    U->>TV: Long press cell
    TV-->>U: Copy menu
```

## Module Dependencies

```mermaid
graph LR
    A[share-receiver] --> B[format-detector]
    B --> C[csv-parser]
    C --> D[table-viewer]
    D --> E[copy-menu]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| format-detector | Detect .csv files | shared | ✅ |
| csv-parser | Parse CSV to rows | owned | ✅ |
| table-viewer | Virtualized table UI | owned | ✅ |
| copy-menu | Context menu | shared | ✅ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Viewer | /viewer | Table display | ⬜ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As a no-code builder, I want CSV displayed as table so that I can read data | Viewer | ✅ | ✅ |
| US-2 | As a no-code builder, I want headers as frozen row so that I know column names | Viewer | ✅ | ✅ |
| US-3 | As a no-code builder, I want horizontal/vertical scrolling so that I can see all data | Viewer | ✅ | ✅ |
| US-4 | As a no-code builder, I want to copy cell/row with long press so that I can use data | Viewer | ✅ | ✅ |
| US-5 | As a no-code builder, I want large CSVs to load fast so that I can inspect big exports | Viewer | ✅ | ✅ |

## Acceptance Criteria

```gherkin
Feature: CSV Table Viewer

  Scenario: US-1 Display CSV as table
    Given CSV file with 3 columns, 10 rows
    When opened in viewer
    Then displays formatted table with grid

  Scenario: US-2 Frozen header row
    Given CSV with header row
    When scrolling vertically
    Then header stays visible

  Scenario: US-3 Two-dimensional scroll
    Given wide CSV (20 columns)
    When scrolling horizontally
    Then reveals additional columns

  Scenario: US-4 Copy cell
    Given table displayed
    When long press on cell
    Then menu shows Copy cell value
    And selecting copies to clipboard

  Scenario: US-5 Large file performance
    Given CSV with 10,000 rows
    When opened
    Then initial render < 1 second
    And scroll is smooth
```

## Implementation Plan

1. **CSV Parser** — papaparse library
2. **Table View** — FlashList or @shopify/flash-list for rows
3. **Horizontal scroll** — ScrollView wrapper
4. **Frozen header** — Absolute positioned header row

## Progress

- [x] Screen specs created
- [x] E2E tests written (RED)
- [x] Implementation complete
- [x] Tests pass (GREEN) — 81/81
- [x] Principle validation
- [x] **Traceability report:** `specs/reports/03-csv-viewer-traceability.md`
