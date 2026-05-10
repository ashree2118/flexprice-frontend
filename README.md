# FlexPrice Frontend Architecture

**Live Demo:** [https://flexprice-frontend.vercel.app/](https://flexprice-frontend.vercel.app/)

Welcome to the FlexPrice frontend repository. This application is built with a focus on performance at scale, accessible UI, and predictable state management.

This document outlines the core architectural decisions, performance optimizations, and testing strategies implemented to satisfy the FlexPrice engineering requirements.

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React + TypeScript (Vite) |
| **Styling** | Tailwind CSS + `cn` (Tailwind Merge) utility |
| **UI Primitives** | Radix UI / Shadcn (Headless accessibility) |
| **Server State** | TanStack Query v5 (React Query) |
| **Client State** | Zustand |
| **Virtualization** | TanStack Virtual v3 |
| **Testing** | Vitest + React Testing Library |

---

## Quick Start

Ensure you have Node.js installed, then run the following commands:

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Run the Vitest test suite

```bash
npm run test
```

### 4. Launch Storybook (Component Library)

```bash
npm run storybook
```

---

## Architectural Philosophy: Atomic Design

The UI component library is strictly organized using the **Atomic Design Methodology**. This ensures high reusability, a single source of truth for design tokens, and clean separation of concerns.

- **Atoms (`/atoms`):** Dumb components (Buttons, Inputs, Tooltips, Spinners) built on top of Radix UI for flawless screen-reader support and keyboard navigation.
- **Molecules (`/molecules`):** Composed UI units with internal logic (UsageBars, DateRangePickers, Virtualized DataTables, SearchBars with debouncing).
- **Organisms (`/organisms`):** Complex, domain-specific layouts (SidebarNav, PricingTierTables).
- **Views (`/views`):** The final composed pages tied to routing.

---

## Key Engineering Decisions & Advanced Challenges

### 1. URL Fingerprinting & State Persistence (Challenge A)

**The Problem:** Serializing complex, multi-dimensional filter objects (dates, statuses, search queries) directly into the URL creates bloated, fragile query strings and triggers excessive React Router re-renders.

**The Solution:**
- Implemented a `useFilterStore` via Zustand hooked into `sessionStorage`. This keeps tab-state isolated but survives hard page refreshes.
- Built a custom **URL Fingerprinting** mechanism. Instead of a massive query string, the filter state is serialized into a single Base64 encoded hash (e.g., `?f=eyJzZWFy...`) using the History API's `replaceState`.

**Result:** Lightning-fast UI updates (no router blocking), clean URLs, and perfect bookmarking/sharing capabilities without performance degradation.

---

### 2. High-Performance DOM Virtualization (Challenge B)

**The Problem:** Rendering a standard HTML table with tens of thousands of invoices will crash the browser due to massive DOM bloat and memory leaks.

**The Solution:**
- Integrated `@tanstack/react-virtual` into the `DataTable` molecule.
- Instead of rendering 10,000 rows, the table only renders the ~15 `<tr>` nodes currently visible in the viewport, plus an overscan buffer to prevent flickering.
- Handled the complex edge-case of **dynamic heights** using the `measureElement` ref. If a customer's name wraps to two lines, the virtualizer recalculates the layout on the fly without breaking the scroll physics.

**Result:** Butter-smooth 60fps scrolling through massive datasets with a minimal memory footprint.

---

### 3. Layered React Query Caching (Challenge C)

**The Problem:** React Query's default `staleTime` is `0`. If left unchecked, the application will aggressively ping the backend with redundant network requests every time a user switches window focus.

**The Solution:**
- Built a strongly-typed `createQueryConfig` wrapper around TanStack's native `queryOptions`.
- Enforced strict caching presets to ensure cross-team consistency:

| Preset | `staleTime` | `gcTime` |
|---|---|---|
| `REALTIME` | 0 | — |
| `DEFAULT` | 5m | 10m |
| `STATIC` | 30m | — |

- Designed the wrapper using the spread operator to allow declarative call-site overrides when specific edge-cases demand it.

**Result:** Vastly reduced backend load, a faster perceived UI, and a foolproof API for developers to fetch data efficiently.

---

## Testing Strategy

The application maintains a rigorous test suite using **Vitest**.

- **Pure Logic Verification:** Mathematical utilities (like `calculateTierPrice`) and data formatters are tested strictly for input/output consistency, including edge cases like zero-usage and infinite upper bounds.
- **Component Testing:** UI testing is powered by `@testing-library/react`.
- **Accessibility-First:** Tests prioritize querying by semantic roles (`getByRole`, `getByText`) rather than fragile CSS classes to ensure the app remains functional for users reliant on assistive technologies.
- **User Simulation:** Interactions are tested using `@testing-library/user-event` to accurately mock full browser events (focus, pointer down, click) rather than relying on synthetic React events.
