import { describe, it, expect } from 'vitest'
import { mapMccToCategory, MCC_TO_LABEL } from '../mcc'

describe('mapMccToCategory', () => {
  it('maps known MCC numeric codes', () => {
    expect(mapMccToCategory('5311')).toBe('shopping')
    expect(mapMccToCategory(5311)).toBe('shopping')
  })

  it('maps salary label', () => {
    expect(mapMccToCategory('salary')).toBe('income')
  })

  it('heuristic netflix', () => {
    expect(mapMccToCategory('Netflix Amsterdam')).toBe('subscription')
  })

  it('uber heuristics', () => {
    expect(mapMccToCategory('UBER TRIP')).toBe('transport')
  })

  it('unknown returns empty string', () => {
    expect(mapMccToCategory('unknown-xyz')).toBe('')
  })
})
