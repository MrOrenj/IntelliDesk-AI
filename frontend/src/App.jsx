
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import { Routes, Route, Navigate } from 'react-router-dom'
import Tickets from './pages/Tickets'
import MyTasks from './pages/MyTasks'
import Customers from './pages/Customers'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route
        path="/dashboard"
        element={
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        }
      />
      <Route
  path="/tickets"
  element={
    <DashboardLayout>
      <Tickets />
    </DashboardLayout>
  }
/>
<Route path="/mytasks" element={   <DashboardLayout>
      <MyTasks />
    </DashboardLayout>} />
<Route path="/customers" element={   <DashboardLayout>
      <Customers />
    </DashboardLayout>} />
<Route path="/reports" element={   <DashboardLayout>
      <Reports />
    </DashboardLayout>} />
<Route path="/settings" element={   <DashboardLayout>
      <Settings />
    </DashboardLayout>} />  
    </Routes>
  )
}


export default App
