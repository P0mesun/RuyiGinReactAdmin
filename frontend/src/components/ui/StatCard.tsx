import type { StatCardData } from '../../types'

export function StatCard({ title, value, change, up, icon, iconVariant }: StatCardData) {
  return (
    <div className="stat-card">
      <div className="stat-card-inner">
        <div className="stat-info">
          <h3>{title}</h3>
          <div className="value">{value}</div>
          <div className={`change ${up ? 'up' : 'down'}`}>
            {up ? '↑' : '↓'} {change}
            <span className="change-ref">较上周</span>
          </div>
        </div>
        <div className={`stat-icon-wrap ${iconVariant}`}>{icon}</div>
      </div>
    </div>
  )
}
