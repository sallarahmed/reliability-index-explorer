// Expanded MCC / category mapping. Add more codes as needed.
export const MCC_TO_LABEL: Record<string, string> = {
  // Common retail / shopping
  '5311': 'shopping', // department stores
  '5411': 'shopping', // grocery stores
  '5541': 'shopping', // service stations / gas
  '5942': 'shopping', // book stores
  '5310': 'shopping',

  // Food & dining
  '5812': 'food', // eating places
  '5814': 'food', // fast food

  // Transport
  '4111': 'transport', // local/suburban commuter passenger transportation
  '4121': 'transport', // taxicabs and limousines
  '4784': 'transport', // tolls

  // Subscriptions / digital services
  '4899': 'subscription',

  // Cash / ATM
  '6011': 'cash',

  // Utilities / telecom
  '4812': 'utilities',

  // Entertainment
  '7829': 'entertainment',

  // Placeholder for salary-like descriptors
  'salary': 'income',
}

export function mapMccToCategory(codeOrLabel: any) {
  if (!codeOrLabel) return ''
  const s = String(codeOrLabel).toLowerCase()
  // direct mapping by key
  if (MCC_TO_LABEL[s]) return MCC_TO_LABEL[s]
  // numeric key mapping
  const num = String(codeOrLabel)
  if (MCC_TO_LABEL[num]) return MCC_TO_LABEL[num]
  // heuristics
  if (s.includes('salary') || s.includes('payroll') || s.includes('income')) return 'income'
  if (s.includes('netflix') || s.includes('spotify') || s.includes('subscription') || s.includes('membership')) return 'subscription'
  if (s.includes('uber') || s.includes('taxi') || s.includes('transport') || s.includes('bus') || s.includes('rail')) return 'transport'
  if (s.includes('shop') || s.includes('amazon') || s.includes('store') || s.includes('shopping')) return 'shopping'
  if (s.includes('gas') || s.includes('fuel')) return 'transport'
  if (s.includes('restaurant') || s.includes('cafe') || s.includes('diner') || s.includes('food')) return 'food'
  if (s.includes('atm') || s.includes('withdraw')) return 'cash'
  if (s.includes('utility') || s.includes('electric') || s.includes('water') || s.includes('telecom') || s.includes('phone')) return 'utilities'

  return ''
}