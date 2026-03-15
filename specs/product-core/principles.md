# Principles

## Decision Framework

### 1. Local-First, Always
All processing happens on-device. No server calls, no uploads, no analytics.
**When in doubt:** If feature requires network → reject for v1

### 2. Zero-Config UX
User opens file → correct viewer appears. No format selection, no settings required.
**When in doubt:** Auto-detect, don't ask

### 3. Copy is King
The primary action is copying values, keys, paths. Every design decision optimizes for this.
**When in doubt:** Is copy accessible in ≤2 taps?

### 4. Performance at Scale
Must handle 50k+ line JSON/CSV without lag. Virtualization mandatory.
**When in doubt:** Benchmark with large files before shipping

### 5. Mobile-First Touch
One-handed operation, thumb-reachable actions, long-press context menus.
**When in doubt:** Can user complete task with one hand?

### 6. Format Support > Features
Better to support more formats well than fewer formats perfectly.
**When in doubt:** Ship basic support, iterate

### 7. Privacy as Feature
No tracking is a selling point. Never compromise for analytics.
**When in doubt:** Would user trust us with sensitive files?

## Architecture Rules
- JSON/YAML: Native components (not WebView) for performance
- Markdown: WebView with mx bundle (proven pipeline)
- PDF: Platform-native renderers only
- Storage: MMKV for speed
