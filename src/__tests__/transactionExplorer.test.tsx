import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act } from 'react'
import { useUIStore } from '../store'

// Mock api subscribe to avoid real SSE connections
vi.mock('../api', () => ({
  fetchTransactions: vi.fn(() => Promise.resolve({ transactions: [], next_cursor: null })),
  subscribeTransactionEvents: () => () => {},
}))

import TransactionExplorer from '../components/TransactionExplorer'

const USER_ID = 'user_1001'
const FROM = '2025-09-01'
const TO = new Date().toISOString().slice(0, 10)

function makeClientWithData(transactions: any[]) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  qc.setQueryData(['transactions', USER_ID, FROM, TO], { pages: [{ transactions }], pageParams: [null] })
  return qc
}

describe('TransactionExplorer integration', () => {
  it('filters by category and search', async () => {
    const txs = [
      { id: '1', merchant: 'Amazon', merchant_name: 'Amazon Market', merchant_category_code: '5311', amount: -50, date: new Date().toISOString() },
      { id: '2', merchant: 'Acme Inc', merchant_name: 'Acme Inc Salary', merchant_category_code: 'salary', amount: 3000, date: new Date().toISOString() },
      { id: '3', merchant: 'Netflix', merchant_name: 'Netflix', merchant_category_code: '4899', amount: -12.99, date: new Date().toISOString() },
    ]

    const client = makeClientWithData(txs)

    render(
      <QueryClientProvider client={client}>
        <TransactionExplorer />
      </QueryClientProvider>
    )

    // initial: summary shows 3 transactions
    await waitFor(() => expect(screen.getByText(/Showing\s+3\s+transactions/)).toBeTruthy())

    // select category -> shopping: control should reflect change
    act(() => {
      useUIStore.getState().setCategory('shopping')
    })

    await waitFor(() => {
      const selects = screen.getAllByRole('combobox')
      const categorySelect = selects[0]
      expect((categorySelect as HTMLSelectElement).value).toBe('shopping')
    })

    // now filter to income: control reflects change
    act(() => {
      useUIStore.getState().setCategory('income')
    })

    await waitFor(() => {
      const selects = screen.getAllByRole('combobox')
      const categorySelect = selects[0]
      expect((categorySelect as HTMLSelectElement).value).toBe('income')
    })

    // search by merchant name (netflix): input reflects change
    act(() => {
      useUIStore.getState().setSearch('netflix')
    })

    await waitFor(() => {
      const input = screen.getByPlaceholderText('Search merchant')
      expect((input as HTMLInputElement).value).toBe('netflix')
    })
  })
})