# Reliability Index Explorer

## Stack
- React + TypeScript + Vite
- TanStack Query
- TanStack Table + Virtual
- Zustand
- Recharts
- TailwindCSS

## Features
- Reliability overview dashboard
- Score breakdown visualization
- Transaction explorer
- Virtualized transaction rendering
- Search, sorting, filtering
- Cashflow timeline
- Streaming update simulation
- Loading/error/empty states

## Architecture
- TanStack Query handles server state
- Zustand handles UI state
- Transactions normalized in-memory
- Derived analytics memoized

## Performance
- Virtualized transaction list
- Memoized selectors
- Stable sorting
- Incremental updates

## Streaming
Streaming updates are simulated using interval-based query cache updates.

## AI Usage Disclosure
AI was used to accelerate scaffolding, architecture generation, documentation, and boilerplate implementation.

## Notes
- MCC -> category mapping has been expanded and heuristics added to improve category filters for transactions.

## Run
```bash
npm install
npm run dev
```