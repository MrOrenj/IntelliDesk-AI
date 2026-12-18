import { tickets } from '../../data/tickets'
import Table from './Table'
import { useState } from 'react'
function RecentTickets() {
    const [status, setStatus] = useState('All')
    const filteredTickets =
  status === 'All'
    ? tickets
    : tickets.filter((ticket) => ticket.status === status)
  return (
    <div>
      <h2>Recent Tickets</h2>
      <div>
  <button onClick={() => setStatus('All')}>All</button>
  <button onClick={() => setStatus('Open')}>Open</button>
  <button onClick={() => setStatus('Pending')}>Pending</button>
  <button onClick={() => setStatus('Resolved')}>Resolved</button>
</div>

      <table>
       <Table
  columns={[
    { key: 'id', label: 'Ticket ID' },
    { key: 'subject', label: 'Subject' },
    { key: 'priority', label: 'Priority' },
    { key: 'status', label: 'Status' },
  ]}
  data={filteredTickets}
/>
      </table>
    </div>
  )
}

export default RecentTickets
