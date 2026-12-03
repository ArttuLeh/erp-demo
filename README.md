# ERP Demo – Work Schedule Calendar

A small scheduling demo for a cleaning/facility services company, built with React, TypeScript, Vite and Tailwind CSS. It shows each employee's daily work assignments on a timeline and lets you edit assignments, mark absences (sick leave or holiday) and move assignments to employees who are free at that time.

The UI is in Finnish. All data is mock data from [src/data/seed.ts](src/data/seed.ts) and lives only in browser memory: changes are lost when the page is reloaded.

## Features

- **Daily calendar** – one row per employee, assignments drawn as colored blocks on a time axis (color by site type). Weekday tabs Mon–Fri; today is selected by default.
- **Assignment editor** – add, edit (site, start/end time, notes) and remove assignments per employee and weekday. Changes show in the calendar immediately.
- **Absences** – mark an employee as working, sick (*Sairas*) or on holiday (*Loma*) for a given day. Absent employees are highlighted in the calendar.
- **Reassignment** – each assignment lists the employees who can take it over: they work that day, are not absent, the assignment fits their shift and they have no overlapping assignment.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Vitest + Testing Library · ESLint

## Installation

Requirements: [Node.js](https://nodejs.org/) 20.19+ or 22.12+ and npm.

```bash
git clone <repository-url>
cd erp-demo
npm install
```

## Running

| Command           | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Start the dev server at http://localhost:5173         |
| `npm run build`   | Type-check and build for production into `dist/`      |
| `npm run preview` | Serve the production build locally                    |
| `npm test`        | Run the unit tests with Vitest (watch mode)           |
| `npm run lint`    | Run ESLint                                            |

The production build in `dist/` is a static site and can be hosted on any static web host.

## Usage

1. **View the schedule** – open the app and pick a weekday from the tabs at the top of the calendar. Each row shows one employee's assignments for that day.
2. **Open the editor** – click **✎ Muokkaa työkohteita** (Edit assignments). The editor panel opens next to the calendar.
3. **Select employee and day** – choose an employee from the dropdown and a weekday from the day picker. The panel lists that employee's assignments for the day and the total hours.
4. **Edit an assignment** – change the site, start and end time or notes directly on the card. The end time must be after the start time, otherwise the card shows an error.
5. **Add an assignment** – click **+ Lisää työkohde** (Add assignment). A new one-hour assignment is added after the last assignment of the day, or at the start of the employee's shift.
6. **Remove an assignment** – click **✕** on the card.
7. **Mark an absence** – choose **Töissä** (working), **Sairas** (sick) or **Loma** (holiday). If the employee has assignments that day, the panel shows how many need a substitute.
8. **Reassign** – use the **⇄ Siirrä vapaalle työntekijälle** (Move to a free employee) dropdown on a card to move the assignment to an available employee. For absent employees the dropdown is highlighted.
9. **Close the editor** – click **Tallenna** (Save) or **✕**. Edits are already applied as you make them.

## Project structure

```
src/
├── components/
│   ├── absence/    # absence badge, overlay, picker and absence config
│   ├── editor/     # assignment editor panel and its fields
│   └── schedule/   # calendar, employee rows, time axis, weekday tabs
├── data/seed.ts    # mock employees, sites and assignments
├── hooks/          # useAssignments, useAbsences (state management)
├── types/types.ts  # domain types
├── utils/          # time helpers, time scale, availability, site colors
└── tests/          # Vitest unit tests
```
