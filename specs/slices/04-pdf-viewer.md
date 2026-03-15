# Value Slice: PDF Viewer

Status: draft
Priority: P1

## Overview

**User Journey:** User receives PDF file → opens in Fileread → views document with navigation → shares/copies
**Primary Persona:** General AI User
**Business Value:** Complete format coverage with minimal implementation (native renderers)

## Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant FR as Fileread
    participant FD as Format Detector
    participant PV as PDF Viewer (Native)

    U->>FR: Open .pdf file
    FR->>FD: Detect format
    FD-->>FR: PDF
    FR->>PV: Load in native renderer
    PV-->>U: Rendered PDF
    U->>PV: Pinch to zoom
    PV-->>U: Zoomed view
```

## Module Dependencies

```mermaid
graph LR
    A[share-receiver] --> B[format-detector]
    B --> C[pdf-viewer]
    C --> D[ios-pdfkit]
    C --> E[android-pdfrenderer]
```

| Module | Role in Slice | Ownership | Status |
|--------|---------------|-----------|--------|
| format-detector | Detect .pdf files | shared | ⬜ |
| pdf-viewer | Platform PDF component | owned | ⬜ |

## Screens

| Screen | Route | Purpose | Spec |
|--------|-------|---------|------|
| Viewer | /viewer | PDF display | ⬜ |

## User Stories

| US# | User Story | Screen(s) | E2E Test | Status |
|-----|------------|-----------|----------|--------|
| US-1 | As a user, I want PDF files rendered correctly so that I can read documents | Viewer | ⬜ | ⬜ |
| US-2 | As a user, I want to navigate pages so that I can read multi-page docs | Viewer | ⬜ | ⬜ |
| US-3 | As a user, I want pinch-to-zoom so that I can read small text | Viewer | ⬜ | ⬜ |
| US-4 | As a user, I want page indicator so that I know where I am | Viewer | ⬜ | ⬜ |

## Acceptance Criteria

```gherkin
Feature: PDF Viewer

  Scenario: US-1 Render PDF
    Given multi-page PDF file
    When opened in viewer
    Then all pages render correctly

  Scenario: US-2 Navigate pages
    Given 10-page PDF
    When swiping up
    Then next page scrolls into view

  Scenario: US-3 Pinch to zoom
    Given PDF displayed
    When pinching outward
    Then content zooms in

  Scenario: US-4 Page indicator
    Given multi-page PDF
    When scrolling
    Then page indicator shows "3 / 10"
```

## Implementation Plan

1. **React Native PDF library** — react-native-pdf or similar
2. **Uses PDFKit (iOS)** — Native renderer
3. **Uses PdfRenderer (Android)** — Native renderer
4. **Page indicator** — Overlay component

## Progress

- [ ] Screen specs created
- [ ] E2E tests written (RED)
- [ ] Implementation complete
- [ ] Tests pass (GREEN)
- [ ] Principle validation
- [ ] **Traceability report:** `specs/reports/04-pdf-viewer-traceability.md`
