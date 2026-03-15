# Value Slice: File History & Home Screen

Status: implemented
Priority: P0

## Overview

**User Journey:** User opens app → sees recently opened files → taps to reopen → searches history
**Primary Persona:** AI Power User
**Business Value:** Return users can quickly access previous files

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant HS as Home Screen
    participant FH as File History
    participant FS as File System
    participant V as Viewer

    U->>HS: Open app
    HS->>FH: Load history
    FH-->>HS: Recent files list
    HS-->>U: Display list
    U->>HS: Tap file
    HS->>FS: Read file
    FS-->>V: File content
    V-->>U: Rendered view
```

## Module Dependencies

```mermaid
graph LR
    A[home-screen] --> B[file-history]
    B --> C[mmkv-storage]
    A --> D[search]
    A --> E[viewer-router]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| home-screen | Main entry UI | owned | ✅ |
| file-history | MMKV storage | owned | ✅ |
| search | Filter history | owned | ✅ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Home | / | File history list | ⬜ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As a user, I want to see recent files so that I can reopen them | Home | ✅ | ✅ |
| US-2 | As a user, I want files sorted by date so that most recent is first | Home | ✅ | ✅ |
| US-3 | As a user, I want to search history so that I can find old files | Home | ✅ | ✅ |
| US-4 | As a user, I want to clear history so that I can clean up | Home | ✅ | ✅ |
| US-5 | As a user, I want history persisted so that it survives app restart | Home | ✅ | ✅ |

## Acceptance Criteria

```gherkin
Feature: File History

  Scenario: US-1 Display recent files
    Given user has opened 3 files previously
    When opening app
    Then all 3 files appear in list

  Scenario: US-2 Sort by date
    Given files opened at different times
    When viewing history
    Then most recently opened is first

  Scenario: US-3 Search history
    Given history with "config.json" and "readme.md"
    When searching "config"
    Then only "config.json" appears

  Scenario: US-4 Clear history
    Given history with 5 items
    When tapping "Clear all"
    Then history is empty

  Scenario: US-5 Persist history
    Given file opened
    When force-closing and reopening app
    Then file still in history
```

## Implementation Plan

1. **MMKV setup** — react-native-mmkv
2. **History model** — path, name, format, timestamp
3. **Home screen** — FlatList with search
4. **Clear action** — Settings menu

## Progress

- [x] Screen specs created
- [x] E2E tests written (RED)
- [x] Implementation complete
- [x] Tests pass (GREEN) — 17/17
- [x] Principle validation
- [x] **Traceability report:** `specs/reports/06-file-history-traceability.md`
