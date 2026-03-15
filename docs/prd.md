# Fileread — Product Requirements Document

**Version:** 1.0  
**Date:** March 2026  
**Status:** Draft

---

## 1. Overview

### Product

Fileread is a mobile file viewer built for the AI era. It opens and renders any structured or document file that AI tools generate — instantly, locally, beautifully.

### Problem

AI tools (Claude, ChatGPT, n8n, Make, Cursor, custom agents) output JSON, YAML, Markdown, CSV, and PDF files daily. Mobile phones cannot render these formats properly. The native Files app shows raw text. Telegram and WhatsApp deliver the file but cannot display it. There is no single app that handles all of these formats well on mobile.

### Solution

One app. Open any file from any source — Telegram, WhatsApp, email, file manager — and render it correctly. No accounts. No uploads. No internet required.

### Tagline

> The file viewer for the AI era.

---

## 2. Goals

### v1 Goals
- Support the 6 most common AI output formats
- Zero-friction open from share sheet and file manager
- Best-in-class copy UX for structured data
- 100% local processing — no data leaves the device
- Ship on Android first, iOS second

### Success Metrics
- Store rating ≥ 4.5
- Day 7 retention ≥ 40%
- Primary action (copy value/path) used in ≥ 60% of sessions

---

## 3. Target Users

| Segment | Description |
|---|---|
| AI power users | People running Claude, ChatGPT, or custom agents daily who receive output files |
| No-code builders | n8n, Make, Zapier users who work with JSON payloads and YAML configs |
| Developers on the go | Need to inspect API responses, config files, logs from mobile |
| General AI users | Anyone whose AI tool sends a file they cannot read on their phone |

---

## 4. Supported Formats

### v1
| Format | Viewer Type | Notes |
|---|---|---|
| JSON | Native tree (collapsible) | Core feature, must handle 50k+ lines |
| YAML | Native tree (collapsible) | Parsed → same tree as JSON |
| Markdown | WebView (markdown-it + KaTeX + Mermaid) | Inherited from mx render engine |
| CSV | Native table | Virtualized rows for large files |
| PDF | Native platform renderer | iOS PDFKit / Android PdfRenderer |
| TXT / LOG / ENV | Plain text + syntax highlight | Fallback for unknown formats |

### v2
| Format | Notes |
|---|---|
| DOCX | mammoth.js → HTML → WebView |
| TOML | Tree viewer (same as YAML) |
| XML | Tree viewer |

---

## 5. Core Features

### 5.1 File Entry Points
- **Share sheet** — receive file from Telegram, WhatsApp, email, any app
- **File manager** — register as default opener for all supported extensions
- **Clipboard paste** — paste raw JSON/YAML/Markdown text directly into app

### 5.2 Format Auto-Detection
- Detect by file extension first
- Fallback: content sniffing (first 512 bytes)
- No manual format selection required

### 5.3 JSON / YAML Tree Viewer
- Collapsible/expandable nodes
- Virtualized rendering (only visible nodes rendered)
- Search by key or value
- Syntax highlighting by value type (string, number, boolean, null)
- Handles files up to 50,000+ lines without performance degradation

### 5.4 Copy UX — Primary Feature
Long press any node:
```
├── Copy value
├── Copy key  
├── Copy full path       (e.g. user.preferences.notifications.email)
├── Copy as JSON block
└── Share
```
This is the killer feature. Fast, one-handed, works across all structured formats.

### 5.5 Markdown Viewer
- Full markdown-it render pipeline
- KaTeX math (inline and block)
- Mermaid diagrams
- YAML frontmatter rendered as metadata table
- Code blocks with syntax highlighting
- Tap image to zoom fullscreen

### 5.6 File History
- List of recently opened files
- Sorted by date, searchable
- Stored locally (MMKV)
- Tap to reopen

### 5.7 Theme
- Dark mode (default)
- Light mode
- Follows system preference

---

## 6. Non-Features (v1)

- No editing (v2 consideration for inline value editing only)
- No cloud sync
- No user accounts
- No file conversion
- No sharing/exporting modified files
- No full structural editing on mobile

---

## 7. Technical Architecture

### Stack
- **Framework:** React Native
- **MD Render Engine:** WebView wrapping mx render bundle (markdown-it + KaTeX + Mermaid)
- **JSON/YAML Tree:** Native RN component (virtualized)
- **Storage:** MMKV (fast local key-value)
- **File System:** @dr.pogodin/react-native-fs
- **Share Sheet:** react-native-share + intent handling

### Key Architecture Decisions
- MD rendering reuses mx's battle-tested pipeline — no rebuilding
- JSON/YAML rendered natively (not WebView) for maximum performance
- All parsing happens on-device — no server, no network requests
- PDF uses platform-native renderers — near-zero implementation cost

### Folder Structure
```
fileread/
├── src/
│   ├── core/
│   │   ├── renderer/
│   │   │   ├── md-bundle/         # Extracted from mx
│   │   │   └── MdRenderer.tsx
│   │   ├── parsers/
│   │   │   ├── detectFormat.ts
│   │   │   ├── jsonParser.ts
│   │   │   └── yamlParser.ts
│   │   └── types.ts
│   ├── components/
│   │   ├── viewers/
│   │   │   ├── JsonTreeViewer.tsx
│   │   │   ├── MarkdownViewer.tsx
│   │   │   ├── CsvViewer.tsx
│   │   │   └── PdfViewer.tsx
│   │   └── ui/
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── ViewerScreen.tsx
│   │   └── SettingsScreen.tsx
│   └── services/
│       ├── shareReceiver.ts
│       ├── fileStore.ts
│       └── themeStore.ts
├── android/
└── ios/
```

---

## 8. Privacy & Permissions

| Permission | Required | Reason |
|---|---|---|
| Storage read | Android only | Open files from file manager |
| Share sheet | Both platforms | Receive files from other apps |
| Internet | None | Not required |
| Camera / Mic / Location | None | Not required |

**Data policy:** Zero data collection. No analytics. No tracking. All files processed on-device and never transmitted.

---

## 9. Monetization

| Model | Details |
|---|---|
| v1 | Free, no ads |
| v2 | One-time purchase or freemium (advanced features: file history limit lift, DOCX support, themes) |

Rationale: Build trust and reviews first. Monetize after store credibility is established.

---

## 10. Release Plan

### Sprint 1 — Foundation (Week 1–2)
- Extract mx md-bundle, test in WebView
- Build detectFormat + JsonTreeViewer
- Wire Android share sheet
- HomeScreen with file history

### Sprint 2 — Complete v1 (Week 3–4)
- CSV table viewer
- PDF viewer (native)
- iOS share sheet + file association
- Copy UX (long press context menu)
- TXT/LOG fallback viewer

### Sprint 3 — Polish (Week 5–6)
- Dark/light theme
- Performance testing with large files
- Store screenshots + metadata
- Beta testing with OpenClaw / AI agent user community

### Launch
- Android (Google Play) first
- iOS (App Store) 2 weeks after

---

## 11. Competitive Positioning

| App | Strength | Gap vs Fileread |
|---|---|---|
| Jayson | Best JSON viewer on iOS | JSON only, iOS only |
| One Markdown | Good MD editor | Editor focus, no JSON/YAML/PDF |
| Telescopo | Multi-format, desktop | Desktop-first, complex |
| Generic JSON Viewer apps | Utility | Single format, poor UX |

**Fileread's position:** Only mobile app that unifies all AI output formats with a clean, privacy-first, local-only viewer. Owned by the copy UX.

---

## 12. Open Questions

- App icon and visual identity (separate from mx brand)
- Android vs iOS launch order confirmation
- Whether to support `.ipynb` (Jupyter notebooks) — relevant for AI/data users
- Pricing model for v2
