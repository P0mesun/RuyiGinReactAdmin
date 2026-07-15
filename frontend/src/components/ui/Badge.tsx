import type { StatusVariant } from '../../types'

const variantClass: Record<StatusVariant, string> = {
  success: 'badge-success',
  warning: 'badge-warning',
  info: 'badge-info',
  error: 'badge-error',
}

export function Badge({ variant, label }: { variant: StatusVariant; label: string }) {
  return <span className={`badge ${variantClass[variant]}`}>{label}</span>
}
