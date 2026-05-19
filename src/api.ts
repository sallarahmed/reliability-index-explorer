import axios from 'axios'

const API_BASE = ((import.meta as any).env?.VITE_API_BASE) || 'https://wydokyegph.execute-api.eu-central-1.amazonaws.com'

export async function fetchReliability(userId: string, from: string): Promise<any> {
  const url = `${API_BASE}/api/users/${userId}/reliability`
  const res = await axios.get(url, { params: { from } })
  return res.data
}

// Returns normalized paginated shape: { transactions: [], next_cursor, has_more, total }
export async function fetchTransactions(userId: string, from: string, to: string, params: Record<string, any> = {}): Promise<any> {
  const url = `${API_BASE}/api/users/${userId}/transactions`
  const res = await axios.get(url, { params: { from, to, ...params } })
  const data = res?.data
  if (!data) return { transactions: [], next_cursor: null, has_more: false, total: 0 }

  // If API returned raw array
  if (Array.isArray(data)) return { transactions: data, next_cursor: null, has_more: false, total: data.length }

  // Cursor paginated
  if (Array.isArray(data.transactions) && (data.next_cursor !== undefined || data.total !== undefined)) {
    return {
      transactions: data.transactions,
      next_cursor: data.next_cursor ?? null,
      has_more: data.has_more ?? !!data.next_cursor,
      total: data.total ?? data.transactions.length,
    }
  }

  // Offset paginated
  if (Array.isArray(data.transactions) && (data.page !== undefined || data.limit !== undefined)) {
    return {
      transactions: data.transactions,
      next_cursor: null,
      has_more: data.has_more ?? false,
      total: data.total ?? data.transactions.length,
      page: data.page,
      limit: data.limit,
      total_pages: data.total_pages,
    }
  }

  // Unpaginated
  if (Array.isArray(data.transactions)) return { transactions: data.transactions, next_cursor: null, has_more: data.has_more ?? false, total: data.total ?? data.transactions.length }

  // Fallbacks for other shapes
  if (Array.isArray(data.items)) return { transactions: data.items, next_cursor: null, has_more: false, total: data.items.length }

  return { transactions: [], next_cursor: null, has_more: false, total: 0 }
}

export function subscribeTransactionEvents(userId: string, handlers: any) {
  // handlers: { onEvent: (evt)=>void, onOpen?:, onError?: }
  const url = `${API_BASE}/api/users/${userId}/transaction-events`
  let aborted = false
  let es: EventSource | null = null
  let retry = 0
  let lastEventId: string | null = null
  const seen = new Set<string>()

  const connect = () => {
    if (aborted) return
    const opts: any = {}
    if (lastEventId) opts.headers = { 'Last-Event-ID': lastEventId }

    try {
      es = new EventSource(url)
    } catch (err) {
      console.warn('SSE not supported or failed', err)
      handlers?.onError?.(err)
      return
    }

    es.addEventListener('open', () => {
      retry = 0
      handlers?.onOpen?.()
    })

    es.addEventListener('message', (ev: any) => {
      try {
        lastEventId = ev.lastEventId || lastEventId
        const payload = JSON.parse(ev.data)
        const evtId = (payload?.id) || lastEventId
        if (evtId && seen.has(evtId)) return
        if (evtId) seen.add(evtId)
        handlers?.onEvent?.(payload)
      } catch (err) {
        // ignore parse errors
      }
    })

    es.addEventListener('error', (err: any) => {
      handlers?.onError?.(err)
      try {
        es?.close()
      } catch (e) {}
      // reconnect with backoff
      if (aborted) return
      retry = Math.min(6, retry + 1)
      const delay = Math.pow(2, retry) * 500
      setTimeout(() => {
        if (!aborted) connect()
      }, delay)
    })
  }

  connect()

  return () => {
    aborted = true
    try {
      es?.close()
    } catch (e) {}
  }
}
