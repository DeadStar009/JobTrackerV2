# CHANGES.md — AMOLED Dark Theme Overhaul

## Design Intent

- **AMOLED black** background (pure #000000) instead of GitHub-dark (#0D1117)
- **No solid borders** — all visible `border border-border` and `border-accent*/40` lines removed; structural spacing and subtle surface opacity differences provide visual separation instead
- **Muted accent colors** — all accent colors desaturated (lavender-purple, steel-blue, sage-green, etc.) instead of bright/neon tones
- **White text** as default (#FFFFFF), muted text is a lavender-gray (#8888AA), accent colors used only where semantically needed

## Tailwind Config Changes (`tailwind.config.ts`)

| Token       | Old Hex    | New Hex    | Notes                        |
|-------------|------------|------------|------------------------------|
| `base`      | `#0D1117`  | `#000000`  | Pure AMOLED black            |
| `surface`   | `#161B22`  | `#0A0A0F`  | Near-black with slight tint  |
| `border`    | `#30363D`  | `#1A1A24`  | Very dark (effectively invisible, kept as token only) |
| `text`      | `#E6EDF3`  | `#FFFFFF`  | Pure white                   |
| `muted`     | `#8B949E`  | `#8888AA`  | Lavender-gray muted text     |
| `accentBlue`| `#4F8CFF`  | `#6882B8`  | Steel/muted blue             |
| `accentGreen`| `#2EA043` | `#5E9B7A`  | Sage/muted green             |
| `accentAmber`| `#D29922` | `#B8A06A`  | Muted gold/amber             |
| `accentRed` | `#DA3633`  | `#B86868`  | Muted/desaturated red        |
| `accentPurple`| `#8957E5`| `#9878B8`  | Lavender (not bright purple) |

Box shadow `shadow-soft` changed from `0 0 0 1px #30363D, 0 8px 24px rgba(0,0,0,0.4)` to `0 8px 24px rgba(0,0,0,0.6)` (removed the 1px border shadow ring).

## Global CSS Changes (`src/styles/globals.css`)

- Body background: `#000000` (was `#0d1117`)
- Body text color: `#ffffff` (was `#e6edf3`)
- Removed dot-pattern SVG background-image entirely
- Selection highlight: `rgba(104, 130, 184, 0.3)` (muted blue, was bright blue)
- Scrollbar thumb: `#1A1A24` (nearly invisible), track: `transparent` (was `#0d1117`)
- Scrollbar width reduced: 6px (was 10px)
- `.card-surface`: border changed to `1px solid transparent` (was `1px solid rgba(48,54,61,0.9)`)
- `.panel-muted`: border changed to `1px solid transparent` (was `1px solid #20262f`)
- `.pill`: border changed to `1px solid transparent` (was `1px solid #30363d`), background uses `rgba(10,10,15,0.5)`

## Component Border Removal

All `border border-border` and `border-r border-border` removed from:
- `AppShell.tsx` — main content area
- `SideNav.tsx` — right edge divider
- `TopBar.tsx` — header container + Ctrl+F shortcut badge
- `CommandPalette.tsx` — container + input separator
- `GlobalSearch.tsx` — search result items
- `DataTable.tsx` — table container (also changed `divide-border` to `divide-white/5`)
- `KanbanBoard.tsx` — card items
- `dialog.tsx` — modal container

Button/input/textarea/select borders removed:
- `button.tsx` — removed `border border-transparent` from default/ghost, `border border-border` from outline
- `input.tsx` — removed `border border-border`
- `textarea.tsx` — removed `border border-border`
- `select.tsx` — removed `border border-border`

## Badge & Tag Border Removal

- `StatusBadge.tsx` — removed `border` class from wrapper, removed all `border-border` and `border-accent*/40` from toneMap, reduced bg opacity from `/20` to `/15`
- `Tag.tsx` — same treatment as StatusBadge
- `StatCard.tsx` — replaced `border-border` with empty string (default tone), reduced accent borders from `/40` to `/20` opacity (barely visible tinted edges only)

## Focus Ring Changes

- `button.tsx` focus ring: `focus:ring-white/20` (was `focus:ring-accentBlue/60`)
- `input.tsx` focus ring: `focus:ring-white/10` (was `focus:ring-accentBlue/50`)
- `textarea.tsx` focus ring: `focus:ring-white/10` (was `focus:ring-accentBlue/50`)
- `select.tsx` focus ring: `focus:ring-white/10` (was `focus:ring-accentBlue/50`)

## index.html

- `theme-color` meta tag: `#000000` (was `#0D1117`)

## QuickAddModal Redesign (`src/components/QuickAddModal.tsx`)

Replaced the plain dropdown-based form with a more polished, visually structured modal:

- **Type selector as tab pills** — three clickable buttons (Application / Interview / Contact) in a segmented control bar with icons (KanbanSquare, CalendarClock, Users) instead of a single `<select>` dropdown. Active tab gets `bg-surface/80` + `shadow-soft`, inactive tabs are `text-muted`
- **Header with type icon** — colored icon badge (accent-colored bg at /15 opacity) next to the "Quick Add" title + contextual description text ("Track a new job application", "Log an interview round", "Save a networking contact")
- **Better label styling** — uppercase, tracked, 11px font-medium labels with `mb-1.5` spacing
- **Notes field spans full width** — `col-span-2` so the textarea doesn't share a row
- **Contextual footer** — left side shows field count, right side has Cancel + "Add {type}" button (e.g. "Add Application" instead of just "Add")
- **Screen-reader title** — visual title moved outside DialogTitle, DialogTitle set to `sr-only`
- **Added imports**: `KanbanSquare`, `CalendarClock`, `Users` from lucide-react; `cn` from utils

## Files Modified

1. `tailwind.config.ts` — color tokens + shadow
2. `src/styles/globals.css` — body, scrollbar, card-surface, panel-muted, pill
3. `index.html` — theme-color
4. `src/components/AppShell.tsx` — border removal
5. `src/components/SideNav.tsx` — border removal
6. `src/components/TopBar.tsx` — border removal
7. `src/components/CommandPalette.tsx` — border removal
8. `src/components/GlobalSearch.tsx` — border removal
9. `src/components/DataTable.tsx` — border removal + divide color
10. `src/components/KanbanBoard.tsx` — border removal
11. `src/components/StatusBadge.tsx` — border removal + opacity reduction
12. `src/components/Tag.tsx` — border removal + opacity reduction
13. `src/components/StatCard.tsx` — border opacity reduction
14. `src/components/ui/button.tsx` — border + focus ring
15. `src/components/ui/input.tsx` — border + focus ring
16. `src/components/ui/textarea.tsx` — border + focus ring
17. `src/components/ui/select.tsx` — border + focus ring
18. `src/components/ui/dialog.tsx` — border removal

## Dashboard Funnel Replacement (`src/features/dashboard/DashboardPage.tsx`)

Replaced the broken Recharts `FunnelChart` + `Funnel` component with a custom CSS-based pipeline funnel.

**Old problems:**
- Recharts `Funnel` rendered as decorative trapezoid shapes with no real data insight
- Stages were wrong: Wishlist → Applied → Interview → Offer (Wishlist and Applied are parallel, not sequential)
- Hard-coded old colors (`#E6EDF3` for labels) that didn't match the AMOLED theme
- First iteration fix had two bugs: bars invisible (Tailwind dynamic class strings don't compile) and >100% conversion rates (Rejected isn't a funnel step descending from Offer)

**Current implementation:**
- 4 sequential funnel stages: Applied → Screening → Interviewing → Offer (each represents forward progression)
- "Rejected" removed from funnel — it's an outcome, not a pipeline stage; including it produced nonsensical >100% conversion rates
- Each stage renders as a full-width track (`bg-white/[0.04]`) with an inner fill bar using inline `style={{ backgroundColor, opacity: 0.35 }}` — avoids Tailwind dynamic class compilation issue
- Bar width proportional to count relative to "Applied" (the first/largest stage)
- Conversion label between stages reads "X% from [previous stage]" (e.g. "45% from screening")
- "Wishlist" and "Ready To Apply" excluded from "Applied" count (they haven't been submitted yet)
- `interviews` store count not double-added to `interviewing` stage (Application statuses already track this)
- Removed Recharts FunnelChart/Funnel/LabelList imports; removed unused `ChevronDown` import

## Analytics Page Color Alignment (`src/features/analytics/AnalyticsPage.tsx`)

Still uses old hard-coded Rechart colors (`#4F8CFF`, `#2EA043`, `#8957E5`, `#8B949E`). These need updating to muted values if the analytics charts are styled.

## Not Modified (intentionally)

- Feature pages (DashboardPage, ApplicationsPage, etc.) — they only use `card-surface`, `panel-muted`, and Tailwind color tokens which automatically pick up the new values
- Store files, services, DB layer — no styling concerns
- `App.tsx` — already sets `dark` class, no color references
- `types.ts` — no styling
