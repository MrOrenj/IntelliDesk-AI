
import StatCard from '../components/common/StatCard'
import RecentTickets from '../components/common/RecentTickets'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard-page">
      <h1>Dashboard Overview</h1>

      <p>
        Monitor your helpdesk activity and ticket performance.
      </p>

      <div className="stats-grid">
        <StatCard
          title="Total Tickets"
          value="120"
          description="All registered tickets"
        />

        <StatCard
          title="Open Tickets"
          value="24"
          description="Currently awaiting action"
        />

        <StatCard
          title="Pending Tickets"
          value="18"
          description="Waiting for response"
        />

        <StatCard
          title="Resolved Tickets"
          value="78"
          description="Successfully resolved"
        />
      </div>
      <RecentTickets />
    </div>
  )
}

export default Dashboard
