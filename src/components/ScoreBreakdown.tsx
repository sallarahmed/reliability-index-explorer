import React from 'react'

export default function ScoreBreakdown({ metrics, isLoading = false }: { metrics: any | null; isLoading?: boolean }) {
  if (isLoading) {
    return (
      <div className="card">
        <h2>Score Breakdown</h2>
        <div>
          <div className="skeleton bar" style={{ width: '90%' }} />
          <div className="skeleton bar" style={{ width: '75%' }} />
          <div className="skeleton bar" style={{ width: '60%' }} />
          <div className="skeleton bar" style={{ width: '40%' }} />
        </div>
      </div>
    )
  }

  const items = metrics
    ? [
        { label: 'Income Regularity', value: Math.round((metrics.income_regularity ?? 0) * 100 * (25 / 100)) },
        { label: 'Coverage Ratio', value: Math.round(((metrics.income_coverage_ratio ?? 0) / 2) * 100 * (25 / 100)) },
        { label: 'Payments Consistency', value: Math.round((metrics.essential_payments_consistency ?? 0) * 100 * (25 / 100)) },
        { label: 'Resilience', value: Math.round(((metrics.good_months ?? 0) / 6) * 100 * (25 / 100)) },
      ]
    : [
        { label: 'Income Regularity', value: 0 },
        { label: 'Coverage Ratio', value: 0 },
        { label: 'Payments Consistency', value: 0 },
        { label: 'Resilience', value: 0 },
      ]

  return (
    <div className="card">
      <h2>Score Breakdown</h2>
      {items.map((item) => (
        <div key={item.label} style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 14, color: '#e2e8f0', marginBottom: 6 }}>{item.label}</div>
          <div style={{ background: '#0b1220', borderRadius: 8 }}>
            <div
              style={{
                width: `${Math.max(0, Math.min(100, item.value))}%`,
                background: '#16a34a',
                padding: '8px 12px',
                borderRadius: 8,
                color: '#fff',
                fontWeight: 700,
              }}
            >
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}