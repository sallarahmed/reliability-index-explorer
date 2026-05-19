Architecture notes

- Tech: React + TypeScript, Vite, react-query for data fetching, zustand for small UI state, recharts for charts, @tanstack/react-virtual for virtualization.

- Data fetching: react-query useInfiniteQuery for transactions (cursor-based), useQuery for reliability. Cache updates performed via queryClient.setQueryData when SSE events arrive.

- State: Local ephemeral UI state in zustand (search, filters, sort). Server data kept in react-query cache to leverage caching and background refetching.

- Components:
  - Overview: shows reliability response
  - ScoreBreakdown: visualizes metrics
  - CashflowChart: aggregates monthly cashflow
  - TransactionExplorer: infinite paginated list with virtualization and filters
  - API layer: src/api.ts handles normalization and SSE reconnection

- Streaming: subscribeTransactionEvents implements exponential backoff reconnect and basic deduplication by event id. Events update the react-query pages directly.

- Scaling: Virtualization for rendering, pagination for network; for 100k+ transactions, use server-side aggregates and time-windowed queries; consider web-worker for heavy client-side computations.
