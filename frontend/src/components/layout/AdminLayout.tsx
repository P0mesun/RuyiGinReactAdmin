import type { ReactNode } from 'react'
import type { AdminConfig } from '../../types'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

interface AdminLayoutProps {
  config: AdminConfig
  pageTitle?: string
  children: ReactNode
}

export function AdminLayout({ config, pageTitle, children }: AdminLayoutProps) {
  return (
    <div className="admin-layout">
      <Sidebar
        appName={config.appName}
        logo={config.logo}
        sections={config.navSections}
      />
      <div className="main-area">
        <Header pageTitle={pageTitle} />
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  )
}
