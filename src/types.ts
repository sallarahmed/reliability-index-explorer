export type Transaction = {
  id: string
  merchant: string
  category: string
  amount: number
  date: string
}

export type ReliabilityData = {
  score: number
  band: string
  scoringWindow: string
}