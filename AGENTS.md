# Agent Guidelines

Flowspace is a productivity workspace for planning, tasks, notes, calendar views, whiteboards, AI assistance, templates, and team spaces. Agents working in this repo should keep the product feeling calm, practical, and fast to scan.

## Product Skills

- Productivity workflow design: understand how calendar, tasks, notes, pages, and AI drafts connect inside one daily workspace.
- Calendar UX: preserve clear month and week mental models, visible date ranges, obvious current-day states, and compact event summaries.
- Dashboard information design: prioritize glanceable metrics, active work, and next actions over marketing-style copy.
- AI workspace patterns: treat assistant features as useful workflow accelerators, not decorative magic. Show concrete outputs and review states.
- Responsive app UI: optimize for dense operational use on desktop while keeping navigation and core actions reachable on mobile.
- Accessibility: use semantic controls, visible focus states from Tailwind utilities, readable contrast, and labels for icon-only buttons.

## Engineering Preferences

- Use Next.js App Router conventions under `app/`.
- Prefer TypeScript types close to the component when the data is local and simple.
- Use `lucide-react` icons for tool and navigation controls.
- Keep UI state small and local until persistence or cross-page sharing is introduced.
- Avoid adding dependencies for date math unless recurring events, timezone handling, or external calendar sync becomes required.

## Delivery Checklist

- Navigation links should point to real routes when the route exists.
- Calendar pages should always show a clear range label and a way back to the current period.
- New UI should follow `Theme.md` for spacing, colors, radius, density, and copy style.
- Run `npm run build` or the closest available type/build check before handing off substantial UI changes.
