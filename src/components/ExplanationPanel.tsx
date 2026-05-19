import React from 'react'

export default function ExplanationPanel({ drivers, isLoading = false }: { drivers: string[] | null; isLoading?: boolean }) {
  if (isLoading) {
    return (
      <div className="card">
        <h2>Score Explanation</h2>
        <div>
          <div className="skeleton list-item" />
          <div className="skeleton list-item" style={{ width: '60%' }} />
          <div className="skeleton list-item" style={{ width: '70%' }} />
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Score Explanation</h2>
      {!drivers || drivers.length === 0 ? (
        <div>No explanatory drivers available</div>
      ) : (
        <ul>
          {drivers.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      )}
    </div>
  )
}