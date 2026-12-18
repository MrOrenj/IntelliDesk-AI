import './Header.css'
function Header() {
  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h2>Dashboard</h2>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="header-actions">
        <input
          type="text"
          placeholder="Search..."
          className="header-search"
        />

        <button className="notification-btn">
          Notifications
        </button>

        <div className="user-profile">
          <span>Admin</span>
        </div>
      </div>
    </header>
  )
}

export default Header
