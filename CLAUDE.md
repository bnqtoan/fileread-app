# CLAUDE.md — Fileread Mobile App

## Project Type
Mobile app (greenfield) — spec-driven autonomous development.

## Workflows
- **Primary:** `.claude/rules/primary-workflow.md`
- **Development:** `.claude/rules/development-rules.md`
- **Orchestration:** `.claude/rules/orchestration-protocol.md`

## Autonomous Mode

```bash
# Import PRD and bootstrap
/auto prd docs/prd.md

# Brainstorm UI style
/auto style --refs <inspiration-urls>

# Run autonomous supervisor
/auto run
```

The supervisor will:
1. Parse PRD → generate product-core
2. Generate value slices
3. Design → Test → Implement cycle
4. Validate against principles
5. Generate traceability reports

## Quick Commands

| Command | Purpose |
|---------|---------|
| `/auto prd <path>` | Import PRD, bootstrap project |
| `/auto style` | Brainstorm/generate design system |
| `/auto slice <name>` | Design value slice |
| `/auto run` | Start autonomous session |
| `/auto status` | Dashboard |

## Specs Location
- **Product core:** `specs/product-core/`
- **Slices:** `specs/slices/`
- **Screens:** `specs/screens/`
- **Reports:** `specs/reports/`

## Key Principles
- Mobile-first (primary platform)
- Offline-capable design
- Touch-optimized UI
- Spec before code
