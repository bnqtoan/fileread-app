# Goals

## Product Vision
Mobile file viewer for AI-generated files. Opens and renders JSON, YAML, Markdown, CSV, PDF, TXT locally.

## v1 Goals
1. Support 6 AI output formats (JSON, YAML, MD, CSV, PDF, TXT)
2. Zero-friction open via share sheet + file manager
3. Best-in-class copy UX for structured data
4. 100% local processing — no data leaves device
5. Android first, iOS second

## Success Metrics
- Store rating ≥ 4.5
- Day 7 retention ≥ 40%
- Primary action (copy value/path) used in ≥ 60% of sessions

## Sprint 1 Focus
- Extract mx md-bundle, test in WebView
- Build detectFormat + JsonTreeViewer
- Wire Android share sheet
- HomeScreen with file history

## Sprint 2 Focus
- CSV table viewer
- PDF viewer (native)
- iOS share sheet + file association
- Copy UX (long press context menu)
- TXT/LOG fallback viewer

## Sprint 3 Focus
- Dark/light theme
- Performance testing with large files
- Store screenshots + metadata
- Beta testing

## Exit Criteria (v1)
- [ ] All 6 formats render correctly
- [ ] Share sheet works on Android
- [ ] Share sheet works on iOS
- [ ] JSON/YAML handles 50k+ lines
- [ ] Copy UX accessible on all viewers
- [ ] File history persists across sessions
- [ ] Dark/light theme toggle works
