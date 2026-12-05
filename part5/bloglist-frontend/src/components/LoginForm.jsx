import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button } from './Styles'

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ok = await onLogin({ username, password })
    if (ok) {
      setUsername('')
      setPassword('')
      navigate('/')
    }
  }

  return (
    <div>
      <h2>Log in to application</h2>
      <Form onSubmit={handleSubmit}>
        <label>
          username
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            name="Username"
          />
        </label>
        <label>
          password
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="Password"
          />
        </label>
        <Button type="submit">login</Button>
      </Form>
    </div>
  )
}

export default LoginForm
