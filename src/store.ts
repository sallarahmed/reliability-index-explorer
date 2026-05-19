import { create } from 'zustand'

type PositiveFilter = 'all' | 'positive' | 'negative'

type SortBy = 'date' | 'amount'

type SortDir = 'asc' | 'desc'

type State = {
  search: string
  category: string
  positiveFilter: PositiveFilter
  sortBy: SortBy
  sortDir: SortDir
  setSearch: (v: string) => void
  setCategory: (v: string) => void
  setPositiveFilter: (v: PositiveFilter) => void
  setSortBy: (s: SortBy) => void
  setSortDir: (d: SortDir) => void
}

export const useUIStore = create<State>((set) => ({
  search: '',
  category: 'all',
  positiveFilter: 'all',
  sortBy: 'date',
  sortDir: 'desc',
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setPositiveFilter: (positiveFilter) => set({ positiveFilter }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortDir: (sortDir) => set({ sortDir }),
}))