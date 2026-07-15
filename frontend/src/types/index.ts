/* ============================================
   共享类型定义 — 复制到新项目无需修改
   ============================================ */

// ── 导航 ──
export interface NavItem {
  label: string
  icon: string
  path?: string
  active?: boolean
  badge?: string | null
}

export interface NavSection {
  section: string
  items: NavItem[]
}

export interface AdminConfig {
  appName: string
  logo: string
  navSections: NavSection[]
}

// ── 统计卡片 ──
export type IconVariant = 'cyan' | 'gold' | 'green' | 'purple'

export interface StatCardData {
  id: number
  title: string
  value: string
  change: string
  up: boolean
  icon: string
  iconVariant: IconVariant
}

// ── 图表 ──
export interface ChartBarData {
  label: string
  value: number
  highlight?: boolean
}

// ── 表格 ──
export type StatusVariant = 'success' | 'warning' | 'info' | 'error'

export interface TableColumn {
  key: string
  title: string
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode
}

// ── 快捷操作 ──
export interface QuickAction {
  label: string
  icon: string
  iconBg: string
}

// ── 仪表盘数据 ──
export interface DashboardData {
  systemUptime: string
  avgResponse: string
  runtime: string
  stats: StatCardData[]
  chartData: ChartBarData[]
  recentOrders: Record<string, unknown>[]
  orderColumns: TableColumn[]
  quickActions: QuickAction[]
}
