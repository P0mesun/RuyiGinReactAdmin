import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  action?: string
  onAction?: () => void
  children: ReactNode
  noPadding?: boolean
}

export function Card({ title, action, onAction, children, noPadding }: CardProps) {
  return (
    <div className="glass-card">
      {title && (
        <div className="glass-card-header">
          <h3>{title}</h3>
          {action && (
            <button className="card-action" onClick={onAction}>
              {action} →
            </button>
          )}
        </div>
      )}
      <div className="glass-card-body" style={noPadding ? { padding: 0 } : undefined}>
        {children}
      </div>
    </div>
  )
}
