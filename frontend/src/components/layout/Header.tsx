interface HeaderProps {
  pageTitle?: string
}

export function Header({ pageTitle = '工作台' }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-breadcrumb">
          <span>🏠</span>
          <span style={{ color: 'var(--color-text-muted)' }}>/</span>
          <span className="current">{pageTitle}</span>
        </div>
      </div>
      <div className="header-right">
        <button className="header-btn" title="搜索">🔍</button>
        <button className="header-btn" title="通知">
          🔔
          <span className="header-btn-dot" />
        </button>
        <div className="header-avatar" title="管理员">管</div>
      </div>
    </header>
  )
}
