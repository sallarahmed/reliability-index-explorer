import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import Overview from './components/Overview'
import ScoreBreakdown from './components/ScoreBreakdown'
import CashflowChart from './components/CashflowChart'
import ExplanationPanel from './components/ExplanationPanel'
import TransactionExplorer from './components/TransactionExplorer'
import { fetchReliability, fetchTransactions } from './api'
import { reliability as mockReliability } from './mock'

const USER_ID = 'user_1001'
const FROM = '2025-09-01'
const TO = new Date().toISOString().slice(0, 10)

export default function App() {
  // Fetch reliability (metrics + drivers)
  const { data: reliability, isLoading: reliabilityLoading, isError: reliabilityError } = useQuery({ queryKey: ['reliability', USER_ID, TO], queryFn: () => fetchReliability(USER_ID, TO), staleTime: 60_000, retry: 1 })

  // Fetch initial transactions (first page or unpaginated small set)
  const { data: txData, isLoading: txLoading, isError: txError } = useQuery({ queryKey: ['transactions-sample', USER_ID, FROM, TO], queryFn: () => fetchTransactions(USER_ID, FROM, TO, { limit: 200 }), staleTime: 30_000, retry: 1 })
  const transactions = Array.isArray(txData) ? txData : txData?.transactions ?? []

  const metrics = (reliability as any)?.metrics ?? null
  const drivers = (reliability as any)?.drivers ?? null

  return (
    <div className="container">
      <h1>Reliability Index Explorer</h1>

      <div className="grid">
        <Overview data={reliability} isLoading={reliabilityLoading} />
        <ScoreBreakdown metrics={metrics} isLoading={reliabilityLoading} />
      </div>

      <CashflowChart transactions={transactions} metrics={metrics} isLoading={txLoading && !transactions.length} />

      <div className="grid">
        <ExplanationPanel drivers={drivers} isLoading={reliabilityLoading} />
      </div>

      <TransactionExplorer />
    </div>
  )
}