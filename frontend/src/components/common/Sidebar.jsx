import './Sidebar.css'
import { NavLink } from 'react-router-dom'


function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>IntelliDesk</h2>
        <span>AI Helpdesk</span>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li>
  <NavLink to="/dashboard">
    Dashboard
  </NavLink>
</li>
          <li> <NavLink to="/tickets">
    Tickets
  </NavLink></li>
          <li><NavLink to="/mytasks">
    My Tasks
  </NavLink></li>
          <li><NavLink to="/customers">
    Customers
  </NavLink></li>
          <li><NavLink to="/reports">
    Reports
  </NavLink></li>
          <li><NavLink to="/settings">
    Settings
  </NavLink></li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
