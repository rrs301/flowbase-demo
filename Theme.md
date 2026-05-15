# Flowspace Theme

Flowspace should feel like a focused productivity cockpit: quiet, warm, organized, and ready for repeated daily use.

## Visual Direction

- Use light surfaces with subtle warmth: white, stone, orange-tinted borders, and pale cyan accents.
- Keep the main app background as a soft full-page wash, not a heavy decorative gradient.
- Use dark stone for primary actions and active navigation.
- Use color sparingly to categorize work: sky for product, emerald for calendar/focus, amber for tasks, violet/fuchsia for AI and drafts, cyan for spaces.

## Layout

- Favor dense but breathable app layouts: sticky sidebar, sticky header, content grids, and right-side context panels.
- Use 8px radius for controls, cards, panels, and nav items.
- Keep page sections unframed unless they are actual tools, repeated items, side panels, or modals.
- Avoid nested cards. If a panel contains repeated items, make each item visually lighter than the parent.
- On mobile, allow horizontal nav scrolling and stack secondary panels below the primary workspace.

## Components

- Buttons should use icons for common actions such as create, previous, next, notifications, and navigation.
- Use segmented controls for view modes like Month and Week.
- Use compact cards for events, notes, tasks, and project summaries.
- Use clear active states: dark background for selected nav or selected segment, strong contrast for today/current state.
- Keep text inside controls short enough to fit at small widths.

## Typography

- Use system sans-serif through Tailwind defaults.
- Use compact headings inside panels. Reserve large type for page titles only.
- Do not use negative letter spacing. Use uppercase tracking only for small metadata labels.
- Write UI copy as concrete workspace language: "Current", "New event", "Visible events", "Open focus time".

## Interaction

- Every calendar view needs previous, next, and current-period controls.
- Month view should show the full grid including adjacent-month days for orientation.
- Week view should make empty time visible, not just scheduled events.
- Icon-only controls need accessible names.
