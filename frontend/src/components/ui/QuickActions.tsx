import type { QuickAction } from '../../types'

export function QuickActions({ actions }: { actions: QuickAction[] }) {
  return (
    <div className="quick-actions">
      {actions.map((action, i) => (
        <div className="quick-action" key={i}>
          <div className="quick-action-icon" style={{ background: action.iconBg }}>
            {action.icon}
          </div>
          <span className="quick-action-label">{action.label}</span>
        </div>
      ))}
    </div>
  )
}
