import type { NavSection } from '../../types'

interface SidebarProps {
  appName: string
  logo: string
  sections: NavSection[]
}

export function Sidebar({ appName, logo, sections }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">{logo}</div>
        <span className="sidebar-logo-text">{appName}</span>
      </div>
      <nav className="sidebar-nav">
        {sections.map((section, i) => (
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
