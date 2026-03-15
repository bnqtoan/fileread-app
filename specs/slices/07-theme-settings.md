# Value Slice: Theme & Settings

Status: complete
Priority: P2

## Overview

**User Journey:** User opens settings → toggles dark/light mode → theme applies across app
**Primary Persona:** All users
**Business Value:** Basic user preference support

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant S as Settings
    participant TS as Theme Store
    participant A as App (all screens)

    U->>S: Open settings
    S-->>U: Current theme shown
    U->>S: Toggle to light mode
    S->>TS: Save preference
    TS-->>A: Broadcast theme change
    A-->>U: UI updates to light
```

## Module Dependencies

```mermaid
graph LR
    A[settings-screen] --> B[theme-store]
    B --> C[mmkv-storage]
    B --> D[system-theme-listener]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| settings-screen | Settings UI | owned | ✅ |
| theme-store | Theme persistence | owned | ✅ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Settings | /settings | Preferences | ✅ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As a user, I want dark mode (default) so that I can use at night | Settings | ✅ | ✅ |
| US-2 | As a user, I want light mode option so that I can use in daylight | Settings | ✅ | ✅ |
| US-3 | As a user, I want "follow system" so that it matches my phone | Settings | ✅ | ✅ |
| US-4 | As a user, I want theme persisted so that it survives restart | Settings | ✅ | ✅ |

## Acceptance Criteria

```gherkin
Feature: Theme Settings

  Scenario: US-1 Default dark mode
    Given fresh install
    When opening app
    Then dark theme is applied

  Scenario: US-2 Switch to light mode
    Given dark mode active
    When toggling to light mode
    Then UI switches to light colors

  Scenario: US-3 Follow system
    Given phone in dark mode
    When selecting "Follow system"
    Then app uses dark mode
    When phone switches to light
    Then app switches to light

  Scenario: US-4 Persist preference
    Given light mode selected
    When force-closing and reopening
    Then light mode still active
```

## Implementation Plan

1. **Theme context** — React Context with useColorScheme
2. **MMKV persistence** — Save preference
3. **Settings UI** — Radio buttons: Dark / Light / System
4. **WebView bridge** — Pass theme to markdown viewer

## Progress

- [x] Screen specs created
- [x] E2E tests written (RED)
- [x] Implementation complete
- [x] Tests pass (GREEN)
- [x] Principle validation
- [x] **Traceability report:** `specs/reports/07-theme-settings-traceability.md`
