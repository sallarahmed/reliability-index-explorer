import { ReliabilityData, Transaction } from './types'

export const reliability: ReliabilityData = {
  score: 78,
  band: 'Good',
  scoringWindow: '6 months',
}

export const transactions: Transaction[] = Array.from({ length: 3000 }).map((_, i) => ({
  id: String(i),
  merchant: ['Amazon', 'Salary', 'Netflix', 'Uber'][i % 4],
  category: ['Shopping', 'Income', 'Subscription', 'Transport'][i % 4],
  amount: i % 4 === 1 ? 3000 : -(Math.random() * 300),
  date: new Date(Date.now() - i * 10000000).toISOString(),
}))