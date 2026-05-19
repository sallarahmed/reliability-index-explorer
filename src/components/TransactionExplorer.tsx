import React, { useMemo, useRef, useEffect } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { fetchTransactions, subscribeTransactionEvents } from '../api'
import { transactions as mockTransactions } from '../mock'
import { useUIStore } from '../store'
import { mapMccToCategory } from '../mcc'

const USER_ID = 'user_1001'
const FROM = '2025-09-01'
const TO = new Date().toISOString().slice(0, 10)

export default function TransactionExplorer() {
  const { search, category, positiveFilter, sortBy, sortDir, setSearch, setCategory, setPositiveFilter, setSortBy, setSortDir } = useUIStore()
  const queryClient = useQueryClient()

  const txQuery = useInfiniteQuery<any, any>({
    queryKey: ['transactions', USER_ID, FROM, TO],
    queryFn: ({ pageParam }: any) => fetchTransactions(USER_ID, FROM, TO, { cursor: pageParam, limit: 200 }),
    getNextPageParam: (lastPage: any) => lastPage?.next_cursor ?? null,
    initialPageParam: null,
    staleTime: 30_000,
    retry: 1,
  })

  // SSE subscription: update cached infinite pages
  useEffect(() => {
    const unsubscribe = subscribeTransactionEvents(USER_ID, {
      onEvent: (evt: any) => {
        if (!evt) return
        queryClient.setQueryData(['transactions', USER_ID, FROM, TO], (old: any) => {
          if (!old || !old.pages) {
            // initialize
            return { pageParams: [], pages: [{ transactions: [evt.transaction] }] }
          }

          const pages = old.pages.map((p: any) => ({ ...p }))

          if (evt.type === 'TRANSACTION_ADDED') {
            // insert at beginning of first page
            pages[0] = { ...pages[0], transactions: [evt.transaction, ...(pages[0].transactions || [])] }
            return { ...old, pages }
          }

          if (evt.type === 'TRANSACTION_UPDATED') {
            for (let i = 0; i < pages.length; i++) {
              pages[i].transactions = pages[i].transactions.map((t: any) => (t.id === evt.transaction.id ? evt.transaction : t))
            }
            return { ...old, pages }
          }

          if (evt.type === 'TRANSACTION_DELETED') {
            for (let i = 0; i < pages.length; i++) {
              pages[i].transactions = pages[i].transactions.filter((t: any) => t.id !== evt.transaction_id)
            }
            return { ...old, pages }
          }

          return old
        })
      },
      onError: () => {},
    })

    return () => unsubscribe()
  }, [queryClient])

  const transactions = useMemo(() => {
    const pages = txQuery.data?.pages
    if (pages && pages.length) return pages.flatMap((p: any) => p.transactions || [])
    if (txQuery.isError) return mockTransactions
    return []
  }, [txQuery.data, txQuery.isError])

  const availableCategories = useMemo(() => {
    const set = new Set<string>()
    ;(transactions || []).forEach((t: any) => {
      const raw = t.merchant_category_code || t.category || ''
      const mapped = mapMccToCategory(raw) || String(raw || '').toLowerCase()
      if (mapped) set.add(mapped)
    })
    return ['all', ...Array.from(set).sort()]
  }, [transactions])

  const filtered = useMemo(() => {
    const s = search.toLowerCase()
    const normalizedCategory = (category || 'all').toString().toLowerCase()

    let list = (transactions || []).filter((t) => {
      const merchant = (t.merchant_name || t.merchant || '').toString().toLowerCase()
      if (!merchant.includes(s)) return false
      if (normalizedCategory === 'all') return true
      const txCatRaw = (t.merchant_category_code || t.category || '')
      const txCat = mapMccToCategory(txCatRaw) || String(txCatRaw).toLowerCase()
      return txCat === normalizedCategory
    })

    if (positiveFilter === 'positive') list = list.filter((t) => t.amount > 0)
    if (positiveFilter === 'negative') list = list.filter((t) => t.amount < 0)

    list.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1
      if (sortBy === 'date') return dir * (new Date(a.date).getTime() - new Date(b.date).getTime())
      return dir * (a.amount - b.amount)
    })

    return list
  }, [transactions, search, category, positiveFilter, sortBy, sortDir])

  const parentRef = useRef<HTMLDivElement | null>(null)

  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 10,
  })

  return (
    <div className="card">
      <h2>Transaction Explorer</h2>

      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <input
          placeholder="Search merchant"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1 }}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {availableCategories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>

        <select value={positiveFilter} onChange={(e) => setPositiveFilter(e.target.value as any)}>
          <option value="all">All</option>
          <option value="positive">Positive</option>
          <option value="negative">Negative</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
          <option value="date">Date</option>
          <option value="amount">Amount</option>
        </select>

        <select value={sortDir} onChange={(e) => setSortDir(e.target.value as any)}>
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>

      <div ref={parentRef} style={{ height: 480, overflow: 'auto', borderTop: '1px solid #ddd' }}>
        {txQuery.isLoading ? (
          <div>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton row">
                <div className="skeleton line" style={{ width: '90%' }} />
                <div className="skeleton line" style={{ width: '80%' }} />
                <div className="skeleton line" style={{ width: '60%' }} />
                <div className="skeleton line" style={{ width: '40%' }} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%', position: 'absolute', top: 0, left: 0 }}>
              <thead style={{ position: 'sticky', top: 0, background: '#fff' }}>
                <tr>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Date</th>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Merchant</th>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Category</th>
                  <th style={{ textAlign: 'right', padding: '8px' }}>Amount</th>
                </tr>
              </thead>

              <tbody>
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const t = filtered[virtualRow.index]
                  return (
                    <tr key={t.id} style={{ position: 'absolute', top: virtualRow.start, left: 0, width: '100%', height: virtualRow.size }}>
                      <td style={{ padding: '8px' }}>{new Date(t.date).toLocaleString()}</td>
                      <td style={{ padding: '8px' }}>{t.merchant_name || t.merchant}</td>
                      <td style={{ padding: '8px' }}>{(mapMccToCategory(t.merchant_category_code || t.category) || t.merchant_category_code || t.category)}</td>
                      <td style={{ padding: '8px', textAlign: 'right' }}>{(t.amount || 0).toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        Showing {filtered.length} transactions {txQuery.isFetching ? '(loading...)' : txQuery.isError ? '(API error, using mock data)' : ''}
      </div>

      <div style={{ marginTop: 8 }}>
        {txQuery.hasNextPage ? (
          <button onClick={() => txQuery.fetchNextPage()} disabled={txQuery.isFetchingNextPage}>
            {txQuery.isFetchingNextPage ? 'Loading...' : 'Load more'}
          </button>
        ) : null}
      </div>
    </div>
  )
}