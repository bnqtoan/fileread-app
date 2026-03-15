# Value Slice: JSON/YAML Tree Viewer

Status: implemented
Priority: P0

## Overview

**User Journey:** User receives JSON/YAML file from AI tool → opens in Fileread → navigates tree structure → copies specific value
**Primary Persona:** AI Power User
**Business Value:** Core differentiator — best mobile JSON/YAML viewer with copy UX

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant SS as Share Sheet
    participant FR as Fileread
    participant FD as Format Detector
    participant TV as Tree Viewer

    U->>SS: Share file from Telegram/WhatsApp
    SS->>FR: Open file intent
    FR->>FD: Detect format
    FD-->>FR: JSON or YAML
    FR->>TV: Render tree
    TV-->>U: Collapsible tree view
    U->>TV: Long press node
    TV-->>U: Copy menu (value/key/path/JSON)
```

## Module Dependencies

```mermaid
graph LR
    A[share-receiver] --> B[format-detector]
    B --> C[json-parser]
    B --> D[yaml-parser]
    C --> E[tree-viewer]
    D --> E
    E --> F[copy-menu]
    E --> G[file-history]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| share-receiver | Entry point from OS | owned | ⬜ (native) |
| format-detector | Auto-detect format | owned | ✅ |
| json-parser | Parse JSON to tree | owned | ✅ |
| yaml-parser | Parse YAML to tree | owned | ✅ |
| tree-viewer | Virtualized tree UI | owned | ✅ |
| copy-menu | Long-press context menu | owned | ✅ |
| file-history | Track opened files | owned | ✅ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Home | / | File history list | ⬜ |
| Viewer | /viewer | Tree display | ⬜ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As an AI power user, I want to open JSON from share sheet so that I can view it instantly | Viewer | ⬜ | ⬜ (native) |
| US-2 | As an AI power user, I want to expand/collapse tree nodes so that I can navigate large files | Viewer | ✅ | ✅ |
| US-3 | As an AI power user, I want to search by key or value so that I can find specific data | Viewer | ✅ | ✅ |
| US-4 | As an AI power user, I want to copy value/key/path with long press so that I can use data elsewhere | Viewer | ✅ | ✅ |
| US-5 | As a developer, I want to view 50k+ line files without lag so that I can inspect large outputs | Viewer | ✅ | ✅ |
| US-6 | As an AI power user, I want files auto-detected (extension or content) so that I don't select format | Viewer | ✅ | ✅ |

## Acceptance Criteria

```gherkin
Feature: JSON/YAML Tree Viewer

  Scenario: US-1 Open JSON from share sheet
    Given user shares JSON file from Telegram
    When Fileread receives the file
    Then tree viewer displays with correct structure

  Scenario: US-2 Expand/collapse nodes
    Given JSON is displayed in tree viewer
    When user taps a collapsed node
    Then children are revealed
    And tapping again collapses

  Scenario: US-3 Search by key
    Given JSON with nested "preferences" key
    When user searches "preferences"
    Then matching nodes are highlighted
    And tree auto-expands to show matches

  Scenario: US-4 Copy value via long press
    Given tree viewer showing JSON
    When user long-presses on a value node
    Then context menu appears with Copy value/key/path/JSON
    And selecting "Copy value" places value in clipboard

  Scenario: US-5 Handle large files
    Given 50,000+ line JSON file
    When opened in tree viewer
    Then renders without frame drops
    And scrolling is smooth (60fps)

  Scenario: US-6 Auto-detect format
    Given file with no extension
    When content starts with `{` or `[`
    Then detected as JSON
    And tree viewer renders
```

## Implementation Plan

1. **Format Detector** — Extension + content sniffing
2. **Parsers** — JSON native, YAML via js-yaml
3. **Tree Viewer** — FlashList for virtualization
4. **Copy Menu** — ContextMenu with Clipboard API
5. **Share Receiver** — Android intent + iOS share extension

## Progress

- [x] Screen specs created
- [x] E2E tests written (RED)
- [x] Implementation complete
- [x] Tests pass (GREEN) — 50/50
- [x] Principle validation
- [x] **Traceability report:** `specs/reports/01-json-yaml-viewer-traceability.md`
