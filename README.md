# JobOS

JobOS is a local-first job search operating system that tracks the entire pipeline from discovery to offer acceptance. Data is stored locally in an embedded SQLite database (via SQL.js), with CSV/JSON export and offline-first persistence.

## Stack

- React + TypeScript + Vite
- TailwindCSS + shadcn/ui primitives
- Zustand state management
- SQL.js (SQLite in-browser) with IndexedDB persistence
- Recharts for analytics
- Lucide React icons

## Features

- Dashboard with pipeline stats, funnel, and timeline
- Applications: table, kanban, and timeline views
- Interviews tracker with round types and feedback
- Networking CRM
- Follow-up center
- Resume and cover letter libraries
- Offers with total compensation calculations
- Notes with Markdown rendering
- Analytics (source performance, conversion, monthly trends)
- Weekly review generator
- Command palette, global search, quick add
- CSV import/export and SQLite backups

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Data Ownership

All data is stored locally in the browser. Use Settings to export CSV/JSON or download the raw SQLite backup.

## Folder Structure

- `src/features/*` feature modules
- `src/db` SQLite client and repositories
- `src/services` CSV, shortcuts, and search
- `src/components` reusable UI
- `db/` schema and migrations
