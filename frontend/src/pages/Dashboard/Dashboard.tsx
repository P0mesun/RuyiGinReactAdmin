import { Card, StatCard, ChartBar, Badge, DataTable, QuickActions, WelcomeBanner } from '../../components/ui'
import { mockDashboard } from '../../mock/dashboard'
import type { StatusVariant } from '../../types'

function todayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 星期${'日一二三四五六'[d.getDay()]} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function Dashboard() {
  const { systemUptime, avgResponse, runtime, stats, chartData, recentOrders, quickActions } = mockDashboard

  const columns = [
    {
      key: 'id',
      title: '订单号',
      render: (v: unknown) => (
        <span style={{ color: 'var(--color-accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500 }}>
          {String(v)}
        </span>
      ),
    },
    { key: 'customer', title: '客户' },
    { key: 'product', title: '产品' },
    {
      key: 'amount',
      title: '金额',
      render: (v: unknown) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
          {String(v)}
        </span>
      ),
    },
    {
      key: 'status',
      title: '状态',
      render: (_v: unknown, row: Record<string, unknown>) => (
        <Badge variant={row.statusVariant as StatusVariant} label={String(row.status)} />
      ),
    },
  ]

  return (
    <div className="dashboard">
      <WelcomeBanner
        title="👋 欢迎回来，管理员"
        subtitle="如意云平台 · 智能数据驾驶舱"
        dateTime={todayStr()}
        stats={[
          { value: systemUptime, label: '系统可用率' },
          { value: avgResponse, label: '平均响应' },
          { value: runtime, label: '运行时长' },
        ]}
      />

      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.id} {...s} />
        ))}
      </div>

      <div className="dashboard-grid">
        <Card title="📈 本周访问趋势" action="查看详情">
          <ChartBar data={chartData} />
        </Card>

        <Card title="⚡ 快捷操作">
          <QuickActions actions={quickActions} />
        </Card>
      </div>

      <Card title="📋 最近订单" action="查看全部" noPadding>
        <DataTable columns={columns} rows={recentOrders} />
      </Card>
    </div>
  )
}
