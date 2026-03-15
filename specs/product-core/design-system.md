# Fileread Design System

## Design Philosophy

**"Terminal elegance"** — Clean, code-editor aesthetic. Dark by default. Monospace confidence. Zero visual noise.

### Core Principles
1. **Content is UI** — The file content dominates; chrome is minimal
2. **Developer trust** — Looks like a tool for professionals, not a consumer app
3. **One-hand reach** — Primary actions in thumb zone
4. **Instant feedback** — Copy confirmation, expand/collapse animations

---

## Color Palette

### Dark Theme (Default)

```
Background
├── bg-primary:     #0D1117  (GitHub dark)
├── bg-secondary:   #161B22  (cards, headers)
├── bg-tertiary:    #21262D  (elevated surfaces)
└── bg-active:      #30363D  (pressed states)

Text
├── text-primary:   #E6EDF3  (main content)
├── text-secondary: #8B949E  (metadata, hints)
├── text-muted:     #484F58  (disabled, line numbers)
└── text-inverse:   #0D1117  (on accent backgrounds)

Accent
├── accent-primary: #58A6FF  (links, actions, keys)
├── accent-success: #3FB950  (copy confirmation)
├── accent-warning: #D29922  (warnings)
└── accent-error:   #F85149  (errors)

Syntax (JSON/YAML tree)
├── syntax-string:  #A5D6FF  (string values)
├── syntax-number:  #79C0FF  (numbers)
├── syntax-boolean: #FF7B72  (true/false)
├── syntax-null:    #8B949E  (null)
├── syntax-key:     #7EE787  (object keys)
└── syntax-bracket: #8B949E  (structural chars)
```

### Light Theme

```
Background
├── bg-primary:     #FFFFFF
├── bg-secondary:   #F6F8FA
├── bg-tertiary:    #EAEEF2
└── bg-active:      #D0D7DE

Text
├── text-primary:   #1F2328
├── text-secondary: #656D76
├── text-muted:     #8C959F
└── text-inverse:   #FFFFFF

Accent
├── accent-primary: #0969DA
├── accent-success: #1A7F37
├── accent-warning: #9A6700
└── accent-error:   #CF222E

Syntax
├── syntax-string:  #0A3069
├── syntax-number:  #0550AE
├── syntax-boolean: #CF222E
├── syntax-null:    #656D76
├── syntax-key:     #116329
└── syntax-bracket: #656D76
```

---

## Typography

### Font Stack

```
Monospace (code, tree viewer):
  iOS:     SF Mono, Menlo
  Android: JetBrains Mono, Roboto Mono, monospace

UI (headers, buttons):
  iOS:     SF Pro Text
  Android: Roboto
```

### Type Scale

| Token | Size | Weight | Line Height | Use |
|-------|------|--------|-------------|-----|
| `display` | 24px | 600 | 1.3 | Screen titles |
| `title` | 18px | 600 | 1.4 | Section headers |
| `body` | 15px | 400 | 1.5 | UI text, descriptions |
| `code` | 14px | 400 | 1.6 | File content, tree nodes |
| `caption` | 12px | 400 | 1.4 | Metadata, timestamps |
| `micro` | 10px | 500 | 1.2 | Badges, line numbers |

---

## Spacing

Base unit: **4px**

| Token | Value | Use |
|-------|-------|-----|
| `xs` | 4px | Icon padding, tight spacing |
| `sm` | 8px | Between related items |
| `md` | 16px | Standard padding |
| `lg` | 24px | Section gaps |
| `xl` | 32px | Screen margins |
| `xxl` | 48px | Major separations |

### Tree Indentation
- Each nesting level: **16px** indent
- Expand/collapse icon: **24×24px** touch target
- Node vertical padding: **8px**

---

## Layout

### Screen Structure

```
┌─────────────────────────────────┐
│ Status Bar (system)             │
├─────────────────────────────────┤
│ Header (48px)                   │
│ ┌─────┬───────────────┬─────┐   │
│ │ ←   │ filename.json │ ⋮   │   │
│ └─────┴───────────────┴─────┘   │
├─────────────────────────────────┤
│                                 │
│ Content Area                    │
│ (flex: 1, scrollable)           │
│                                 │
│                                 │
├─────────────────────────────────┤
│ Footer / Action Bar (optional)  │
│ (48px, thumb zone)              │
└─────────────────────────────────┘
```

### Thumb Zone Design
- Primary actions (copy, expand all): bottom 120px
- FAB position: bottom-right, 16px inset
- Context menu: anchored to long-press position

---

## Components

### Tree Node

```
┌─[▼]─[key]─────────────────────────┐
│     "user": {                      │
│       ├─ "name": "John"            │
│       └─ "email": "j@example.com"  │
└────────────────────────────────────┘

States:
- Default: bg-primary
- Expanded: shows children
- Collapsed: shows {...} or [...]
- Highlighted (search): accent-primary background at 10% opacity
- Pressed: bg-active
```

### Copy Context Menu

```
┌────────────────────────┐
│ Copy value          ⌘C │
├────────────────────────┤
│ Copy key               │
├────────────────────────┤
│ Copy path              │
│ user.email             │
├────────────────────────┤
│ Copy as JSON           │
├────────────────────────┤
│ Share                ↗ │
└────────────────────────┘

Width: 240px
Background: bg-secondary
Border radius: 8px
Shadow: 0 4px 12px rgba(0,0,0,0.3)
```

### File History Item

```
┌────────────────────────────────────┐
│ [📄] config.json                   │
│      ~/Downloads • 2.4 KB          │
│      Opened 5 min ago              │
└────────────────────────────────────┘

Icon colors by format:
- JSON/YAML: accent-primary
- Markdown:  syntax-key
- CSV:       accent-warning
- PDF:       accent-error
- TXT:       text-secondary
```

### Search Bar

```
┌─[🔍]──────────────────────────[✕]─┐
│ Search keys or values...          │
└───────────────────────────────────┘

Height: 40px
Background: bg-tertiary
Border radius: 8px
Focus: 1px accent-primary border
```

---

## Iconography

### Icon Set
Use **Lucide Icons** (open source, consistent, React Native compatible)

### Core Icons

| Icon | Name | Use |
|------|------|-----|
| `chevron-right` | Collapsed node |
| `chevron-down` | Expanded node |
| `copy` | Copy action |
| `clipboard-check` | Copy success |
| `search` | Search bar |
| `x` | Clear/close |
| `file-json` | JSON file |
| `file-code` | YAML/code file |
| `file-text` | Markdown/TXT |
| `table` | CSV file |
| `file` | PDF/generic |
| `moon` | Dark mode |
| `sun` | Light mode |
| `settings` | Settings |
| `clock` | Recent files |
| `share` | Share action |

### Icon Sizing
- Navigation: 24×24px
- Inline (tree): 16×16px
- FAB: 24×24px
- Tab bar: 28×28px

---

## Motion

### Timing
| Token | Duration | Easing | Use |
|-------|----------|--------|-----|
| `instant` | 100ms | ease-out | Micro-interactions |
| `fast` | 200ms | ease-out | Expand/collapse |
| `normal` | 300ms | ease-in-out | Screen transitions |
| `slow` | 500ms | ease-in-out | Large layout shifts |

### Animations

**Node Expand/Collapse**
- Children fade in + slide down (200ms)
- Height animates smoothly

**Copy Confirmation**
- Icon morphs: copy → clipboard-check
- Brief accent-success flash on node
- Returns after 1.5s

**Search Highlight**
- Matching nodes pulse once with accent-primary glow

---

## Accessibility

### Touch Targets
- Minimum: **44×44px** (iOS HIG)
- Tree nodes: full-width tap area
- Copy menu items: 48px height

### Contrast
- All text meets WCAG AA (4.5:1 for body, 3:1 for large text)
- Dark theme optimized for OLED (true black optional future)

### Screen Readers
- Tree nodes announce: "{key}: {value}, {type}, level {n}, {collapsed/expanded}"
- Copy confirmation: "Copied to clipboard"

---

## Platform Specifics

### iOS
- Use SF Symbols where possible
- Native haptic on copy (UIImpactFeedbackGenerator.medium)
- Respect Dynamic Type for UI text (not code)

### Android
- Material You color extraction disabled (privacy — no photo access)
- Edge-to-edge with proper insets
- Ripple effect on touchable elements

---

## File Format Colors

Quick visual identification:

| Format | Icon Color | Badge |
|--------|------------|-------|
| JSON | `#58A6FF` | — |
| YAML | `#58A6FF` | — |
| Markdown | `#7EE787` | — |
| CSV | `#D29922` | — |
| PDF | `#F85149` | — |
| TXT/LOG | `#8B949E` | — |
| ENV | `#D29922` | — |

---

## Implementation Notes

### React Native Mapping

```typescript
// colors.ts
export const colors = {
  dark: {
    bgPrimary: '#0D1117',
    bgSecondary: '#161B22',
    bgTertiary: '#21262D',
    bgActive: '#30363D',
    textPrimary: '#E6EDF3',
    textSecondary: '#8B949E',
    textMuted: '#484F58',
    accentPrimary: '#58A6FF',
    accentSuccess: '#3FB950',
    syntaxString: '#A5D6FF',
    syntaxNumber: '#79C0FF',
    syntaxBoolean: '#FF7B72',
    syntaxNull: '#8B949E',
    syntaxKey: '#7EE787',
  },
  light: {
    // ... light palette
  }
}

// spacing.ts
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
}

// typography.ts
export const typography = {
  code: {
    fontFamily: Platform.select({
      ios: 'SF Mono',
      android: 'JetBrainsMono-Regular',
    }),
    fontSize: 14,
    lineHeight: 22.4,
  }
}
```

### Tree Indent Calculation
```typescript
const getIndent = (depth: number) => depth * spacing.md; // 16px per level
```
