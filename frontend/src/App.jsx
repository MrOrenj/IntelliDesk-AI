
import { useState } from 'react'
import Button from './components/ui/Button'
import Input from './components/ui/Input'

function App() {
  const [email, setEmail] = useState('')

  const handleLogin = () => {
    alert(`Email entered: ${email}`)
  }

  return (
    <div>
      <h1>IntelliDesk AI</h1>
      <p>AI-powered Helpdesk Management System</p>

      <Input
        label="Email Address"
        name="email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <Button onClick={handleLogin}>
        Login
      </Button>
    </div>
  )
}

export default App
