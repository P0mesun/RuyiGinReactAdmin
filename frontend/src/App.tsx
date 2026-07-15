import './index.css'

// ============================================
// Mock 数据
// ============================================

const mockStats = [
  { id: 1, title: '用户总数', value: '12,846', change: '+12.5%', up: true, icon: '👥', iconClass: 'cyan' },
  { id: 2, title: '今日订单', value: '1,284', change: '+8.2%', up: true, icon: '📦', iconClass: 'gold' },
  { id: 3, title: '本月营收', value: '¥86.4K', change: '+23.1%', up: true, icon: '💰', iconClass: 'green' },
  { id: 4, title: '转化率', value: '3.24%', change: '-0.8%', up: false, icon: '📈', iconClass: 'purple' },
]

const chartData = [
  { label: '周一', value: 65, gold: false },
  { label: '周二', value: 42, gold: false },
  { label: '周三', value: 78, gold: false },
  { label: '周四', value: 55, gold: false },
  { label: '周五', value: 90, gold: true },
  { label: '周六', value: 38, gold: false },
  { label: '周日', value: 25, gold: false },
]

const recentOrders = [
  { id: '#ORD-2024', customer: '张三', product: '如意云平台 Pro', amount: '¥12,800', status: '已完成', statusClass: 'success' },
  { id: '#ORD-2023', customer: '李四', product: '数据分析引擎', amount: '¥8,600', status: '处理中', statusClass: 'info' },
  { id: '#ORD-2022', customer: '王五', product: '智能网关 V2', amount: '¥15,200', status: '待付款', statusClass: 'warning' },
  { id: '#ORD-2021', customer: '赵六', product: '云存储套餐', amount: '¥3,600', status: '已取消', statusClass: 'error' },
  { id: '#ORD-2020', customer: '钱七', product: '如意云平台 Pro', amount: '¥12,800', status: '已完成', statusClass: 'success' },
]

const quickActions = [
  { label: '新建订单', icon: '➕', iconBg: 'rgba(0,212,255,0.1)' },
  { label: '添加用户', icon: '👤', iconBg: 'rgba(201,169,110,0.1)' },
  { label: '数据报表', icon: '📊', iconBg: 'rgba(52,211,153,0.1)' },
  { label: '系统设置', icon: '⚙️', iconBg: 'rgba(139,92,246,0.1)' },
]

const navItems = [
  {
    section: '主导航',
    items: [
      { label: '工作台', icon: '🏠', active: true, badge: null },
      { label: '数据分析', icon: '📊', active: false, badge: 'NEW' },
      { label: '订单管理', icon: '📋', active: false, badge: '12' },
    ],
  },
  {
    section: '内容管理',
    items: [
      { label: '用户管理', icon: '👥', active: false, badge: null },
      { label: '商品管理', icon: '🛍️', active: false, badge: null },
      { label: '文章管理', icon: '📝', active: false, badge: null },
    ],
  },
  {
    section: '系统设置',
    items: [
      { label: '权限管理', icon: '🔐', active: false, badge: null },
      { label: '系统配置', icon: '⚙️', active: false, badge: null },
      { label: '操作日志', icon: '📜', active: false, badge: null },
    ],
  },
]

// ============================================
// 组件
// ============================================

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">☁️</div>
        <span className="logo-text">如意后台</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((section, i) => (
          <div className="nav-section" key={i}>
            <div className="nav-section-title">{section.section}</div>
            {section.items.map((item, j) => (
              <div className={`nav-item${item.active ? ' active' : ''}`} key={j}>
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-breadcrumb">
          <span>🏠</span>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span className="current">工作台</span>
        </div>
      </div>
      <div className="header-right">
        <button className="header-btn" title="搜索">🔍</button>
        <button className="header-btn" title="通知">
          🔔
          <span className="dot"></span>
        </button>
        <div className="header-avatar" title="管理员">管</div>
      </div>
    </header>
  )
}

function Dashboard() {
  const today = new Date()
  const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日 星期${'日一二三四五六'[today.getDay()]}`
  const timeStr = `${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`

  return (
    <div className="content">
      <div className="dashboard">
        {/* 欢迎横幅 — 玻璃 + 霓虹线 */}
        <div className="welcome-banner">
          <div className="welcome-info">
            <h1>👋 欢迎回来，管理员</h1>
            <p>如意云平台 · 智能数据驾驶舱</p>
            <div className="date">{dateStr} {timeStr}</div>
          </div>
          <div className="welcome-stats">
            <div className="welcome-stat">
              <div className="num">99.9%</div>
              <div className="label">系统可用率</div>
            </div>
            <div className="welcome-stat">
              <div className="num">128ms</div>
              <div className="label">平均响应</div>
            </div>
            <div className="welcome-stat">
              <div className="num">24/7</div>
              <div className="label">运行时长</div>
            </div>
          </div>
        </div>

        {/* 统计卡片 — 3D hover */}
        <div className="stats-grid">
          {mockStats.map((stat) => (
            <div className="stat-card" key={stat.id}>
              <div className="stat-card-inner">
                <div className="stat-info">
                  <h3>{stat.title}</h3>
                  <div className="value">{stat.value}</div>
                  <div className={`change ${stat.up ? 'up' : 'down'}`}>
                    {stat.up ? '↑' : '↓'} {stat.change}
                    <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>较上周</span>
                  </div>
                </div>
                <div className={`stat-icon-wrap ${stat.iconClass}`}>{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 图表 + 快捷操作 */}
        <div className="dashboard-grid">
          <div className="glass-card">
            <div className="glass-card-header">
              <h3>📈 本周访问趋势</h3>
              <button className="card-action">查看详情 →</button>
            </div>
            <div className="glass-card-body">
              <div className="chart-placeholder">
                {chartData.map((item, i) => (
                  <div className="chart-bar-wrapper" key={i}>
                    <div
                      className={`chart-bar${item.gold ? ' gold' : ''}`}
                      style={{ height: `${item.value}%` }}
                    />
                    <span className="chart-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card">
            <div className="glass-card-header">
              <h3>⚡ 快捷操作</h3>
            </div>
            <div className="glass-card-body">
              <div className="quick-actions">
                {quickActions.map((action, i) => (
                  <div className="quick-action" key={i}>
                    <div className="qa-icon" style={{ background: action.iconBg }}>
                      {action.icon}
                    </div>
                    <span className="qa-label">{action.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 最近订单 */}
        <div className="glass-card">
          <div className="glass-card-header">
            <h3>📋 最近订单</h3>
            <button className="card-action">查看全部 →</button>
          </div>
          <div style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>订单号</th>
                    <th>客户</th>
                    <th>产品</th>
                    <th>金额</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, i) => (
                    <tr key={i}>
                      <td style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500 }}>
                        {order.id}
                      </td>
                      <td>{order.customer}</td>
                      <td>{order.product}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {order.amount}
                      </td>
                      <td>
                        <span className={`badge ${order.statusClass}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Header />
        <Dashboard />
      </div>
    </div>
  )
}

export default App
