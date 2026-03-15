# Constraints

## Technical
- **Framework:** React Native only
- **Min Android:** API 24 (Android 7.0)
- **Min iOS:** 14.0
- **Storage:** MMKV (no SQLite, no AsyncStorage)
- **File access:** @dr.pogodin/react-native-fs
- **Share handling:** react-native-share + native intent handlers
- **MD rendering:** WebView wrapping mx bundle (no re-implementation)
- **PDF:** Platform-native only (PDFKit / PdfRenderer)

## Performance
- JSON/YAML must render 50k+ lines without frame drops
- File history capped at 1000 entries
- Max file size: unlimited (stream/virtualize)

## UX
- No accounts, no login
- No cloud sync
- No editing (view-only)
- No file conversion
- No export/sharing of modified files

## Business
- v1: Free, no ads
- No analytics, no tracking
- Zero network permissions
- Only required permissions: storage read (Android), share sheet (both)

## Out of Scope (v1)
- DOCX, TOML, XML (v2)
- Inline editing
- Cloud storage integration
- Account system
- Monetization
