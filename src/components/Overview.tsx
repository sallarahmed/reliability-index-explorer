export default function Overview({ data, isLoading = false }: { data?: any; isLoading?: boolean }) {
  if (isLoading) {
    return (
      <div className="card">
        <h2>Reliability Overview</h2>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div className="skeleton score" />
          <div style={{ flex: 1 }}>
            <div className="skeleton text" />
            <div className="skeleton line" />
            <div className="skeleton line" />
          </div>
        </div>
      </div>
    )
  }

  const reliability = data

  if (!reliability) {
    return (
      <div className="card">
        <h2>Reliability Overview</h2>
        <div>No data</div>
      </div>
    )
  }

  const score = reliability.reliability_index ?? reliability.score ?? 0
  const band = reliability.score_band ?? reliability.band ?? 'UNKNOWN'

  return (
    <div className="card">
      <h2>Reliability Overview</h2>
      <h1>{score}</h1>
      <p>Band: {band}</p>
      <p>Window end: {reliability.from}</p>
      <div style={{ marginTop: 8 }}>
        <strong>Key metrics</strong>
        <div style={{ fontSize: 14, color: '#cbd5e1' }}>
          {reliability.metrics ? (
            <div>
              <div>Income regularity: <span style={{ color: '#a7f3d0', fontWeight: 700 }}>{(reliability.metrics.income_regularity ?? 0).toFixed(2)}</span></div>
              <div>Coverage ratio: <span style={{ color: '#bfdbfe', fontWeight: 700 }}>{(reliability.metrics.income_coverage_ratio ?? 0).toFixed(2)}</span></div>
              <div>Payments consistency: <span style={{ color: '#fde68a', fontWeight: 700 }}>{(reliability.metrics.essential_payments_consistency ?? 0).toFixed(2)}</span></div>
            </div>
          ) : (
            <div>No metrics</div>
          )}
        </div>
      </div>
    </div>
  )
}