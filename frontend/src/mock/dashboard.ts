import type { DashboardData } from '../types'

/* ============================================
   Mock 数据 — 替换为 fetch('/api/...') 即可接入真实后端
   ============================================ */

export const mockDashboard: DashboardData = {
  systemUptime: '99.9%',
  avgResponse: '128ms',
  runtime: '24/7',

  stats: [
    { id: 1, title: '用户总数', value: '12,846', change: '+12.5%', up: true, icon: '👥', iconVariant: 'cyan' },
    { id: 2, title: '今日订单', value: '1,284', change: '+8.2%', up: true, icon: '📦', iconVariant: 'gold' },
    { id: 3, title: '本月营收', value: '¥86.4K', change: '+23.1%', up: true, icon: '💰', iconVariant: 'green' },
    { id: 4, title: '转化率', value: '3.24%', change: '-0.8%', up: false, icon: '📈', iconVariant: 'purple' },
  ],

  chartData: [
    { label: '周一', value: 65 },
    { label: '周二', value: 42 },
    { label: '周三', value: 78 },
    { label: '周四', value: 55 },
    { label: '周五', value: 90, highlight: true },
    { label: '周六', value: 38 },
    { label: '周日', value: 25 },
  ],

  recentOrders: [
    { id: '#ORD-2024', customer: '张三', product: '如意云平台 Pro', amount: '¥12,800', status: '已完成', statusVariant: 'success' },
    { id: '#ORD-2023', customer: '李四', product: '数据分析引擎', amount: '¥8,600', status: '处理中', statusVariant: 'info' },
    { id: '#ORD-2022', customer: '王五', product: '智能网关 V2', amount: '¥15,200', status: '待付款', statusVariant: 'warning' },
    { id: '#ORD-2021', customer: '赵六', product: '云存储套餐', amount: '¥3,600', status: '已取消', statusVariant: 'error' },
    { id: '#ORD-2020', customer: '钱七', product: '如意云平台 Pro', amount: '¥12,800', status: '已完成', statusVariant: 'success' },
  ],

  orderColumns: [
    { key: 'id', title: '订单号' },
    { key: 'customer', title: '客户' },
    { key: 'product', title: '产品' },
    { key: 'amount', title: '金额' },
    { key: 'status', title: '状态' },
  ],

  quickActions: [
    { label: '新建订单', icon: '➕', iconBg: 'rgba(0,212,255,0.1)' },
    { label: '添加用户', icon: '👤', iconBg: 'rgba(201,169,110,0.1)' },
    { label: '数据报表', icon: '📊', iconBg: 'rgba(52,211,153,0.1)' },
    { label: '系统设置', icon: '⚙️', iconBg: 'rgba(139,92,246,0.1)' },
  ],
}
