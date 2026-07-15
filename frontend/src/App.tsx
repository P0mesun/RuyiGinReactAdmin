import { AdminLayout } from './components/layout'
import { Dashboard } from './pages/Dashboard/Dashboard'
import { adminConfig } from './config/navigation'

export default function App() {
  return (
    <AdminLayout config={adminConfig} pageTitle="工作台">
      <Dashboard />
    </AdminLayout>
  )
}
