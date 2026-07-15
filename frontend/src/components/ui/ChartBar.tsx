import type { ChartBarData } from '../../types'

export function ChartBar({ data }: { data: ChartBarData[] }) {
  return (
    <div className="chart-container">
      {data.map((item, i) => (
        <div className="chart-bar-wrapper" key={i}>
          <div
            className={`chart-bar${item.highlight ? ' highlight' : ''}`}
            style={{ height: `${item.value}%` }}
          />
          <span className="chart-label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
