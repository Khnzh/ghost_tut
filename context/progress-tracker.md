# Progress Tracker
Update this file whenever the current phase, active feature, or implementation state changes.
## Current Phase
- Phase 1: Design System Setup
## Current Goal
- Begin next feature unit.
## Completed
- Feature 01: Design System — shadcn/ui initialized (Tailwind 4), Button/Card/Dialog/Input/Tabs/Textarea/ScrollArea installed, lucide-react installed, lib/utils.ts cn() helper created, dark theme CSS tokens applied in globals.css.
## In Progress
- None yet.
## Next Up
- Add the next planned feature unit here.
## Open Questions
- Add unresolved product or implementation questions here.
## Architecture Decisions
- Dark-only theme: all shadcn CSS variables are defined directly in :root with dark values. No .dark class toggle needed.
- App design tokens (bg-base, bg-surface, text-copy-primary, etc.) are defined directly in @theme inline with static hex values since there is no light/dark switching.
## Session Notes
- Using Next.js 16 + Tailwind 4 (CSS-first config via @theme inline in globals.css, no tailwind.config.js).
- shadcn uses @theme inline to expose CSS variables as Tailwind utilities.
- components/ui/* files must not be modified after installation.
