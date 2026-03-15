# Value Slice: Markdown Viewer

Status: implemented
Priority: P0

## Overview

**User Journey:** User receives Markdown file from AI tool → opens in Fileread → sees rendered markdown with math/diagrams → copies code blocks
**Primary Persona:** AI Power User
**Business Value:** Full markdown rendering including AI-generated content (KaTeX, Mermaid)

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant FR as Fileread
    participant FD as Format Detector
    participant MX as MD Bundle (WebView)

    U->>FR: Open .md file
    FR->>FD: Detect format
    FD-->>FR: Markdown
    FR->>MX: Load HTML bundle
    MX->>MX: markdown-it render
    MX->>MX: KaTeX process math
    MX->>MX: Mermaid render diagrams
    MX-->>U: Rendered document
    U->>MX: Tap image
    MX-->>U: Fullscreen zoom
```

## Module Dependencies

```mermaid
graph LR
    A[share-receiver] --> B[format-detector]
    B --> C[md-bundle]
    C --> D[markdown-it]
    C --> E[katex]
    C --> F[mermaid]
    D --> G[webview-renderer]
    E --> G
    F --> G
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| format-detector | Detect .md files | shared | ✅ |
| md-bundle | Bundled markdown pipeline | owned | ✅ |
| webview-renderer | Render HTML in WebView | owned | ✅ |
| theme-provider | Dark/light mode | shared | ✅ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Viewer | /viewer | Markdown display | ⬜ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As an AI user, I want markdown rendered with headers/lists/code so that I can read AI outputs | Viewer | ✅ | ✅ |
| US-2 | As an AI user, I want math expressions rendered (KaTeX) so that I can read formulas | Viewer | ⬜ | ⬜ (CDN) |
| US-3 | As an AI user, I want Mermaid diagrams rendered so that I can see flowcharts | Viewer | ⬜ | ⬜ (CDN) |
| US-4 | As an AI user, I want YAML frontmatter as metadata table so that I can see document properties | Viewer | ✅ | ✅ |
| US-5 | As an AI user, I want to tap images to zoom so that I can see details | Viewer | ✅ | ✅ |
| US-6 | As an AI user, I want syntax-highlighted code blocks so that code is readable | Viewer | ✅ | ✅ |

## Acceptance Criteria

```gherkin
Feature: Markdown Viewer

  Scenario: US-1 Render basic markdown
    Given markdown file with headers, lists, code
    When opened in viewer
    Then all elements render correctly
    And code blocks have syntax highlighting

  Scenario: US-2 Render KaTeX math
    Given markdown with `$E=mc^2$` inline math
    When rendered
    Then displays properly formatted equation

  Scenario: US-3 Render Mermaid diagrams
    Given markdown with mermaid code block
    When rendered
    Then displays SVG diagram

  Scenario: US-4 Parse frontmatter
    Given markdown with YAML frontmatter
    When rendered
    Then frontmatter displays as metadata table at top

  Scenario: US-5 Image zoom
    Given markdown with embedded image
    When user taps image
    Then fullscreen zoomable view opens

  Scenario: US-6 Theme support
    Given dark mode enabled
    When markdown renders
    Then uses dark color scheme
```

## Implementation Plan

1. **Extract mx bundle** — Copy markdown-it + KaTeX + Mermaid setup
2. **WebView wrapper** — React Native WebView with HTML injection
3. **Theme bridge** — Pass theme to WebView via postMessage
4. **Image zoom** — Handle image taps, open modal

## Progress

- [x] Screen specs created
- [x] E2E tests written (RED)
- [x] Implementation complete
- [x] Tests pass (GREEN) — 61/61
- [x] Principle validation
- [x] **Traceability report:** `specs/reports/02-markdown-viewer-traceability.md`
