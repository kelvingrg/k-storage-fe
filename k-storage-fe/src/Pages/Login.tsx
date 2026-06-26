import { Link, useNavigate } from 'react-router-dom'
import { useState, type MouseEvent } from 'react'
import AuthForm from '../Components/AuthForm'
import '../App'
import { useApi } from '../Hookes/hookes'

function Login() {
  const { data, error, loading, request } = useApi()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const doLogin = async (event: MouseEvent<HTMLButtonElement>): Promise<void> => {
    event.preventDefault()

    if (!email || !password) {
      console.warn('Email and password are required')
      return
    }

    try {
      const result = await request('/users/login', {
        method: 'POST',
        body: {
          email,
          password,
        },
      })
localStorage.setItem('auth-token', result.token)
      console.log('Login succeeded:', result)
      navigate('/home')
    } catch (err) {
      alert('login failed')
      console.error('Login failed:', err)
    }
  }

  return (
    <AuthForm
      title="Welcome Back"
      subtitle="Sign in to continue to your account"
      buttonLabel={loading ? 'Logging in…' : 'Login'}
      doLogin={doLogin}
      email={email}
      password={password}
      onEmailChange={(e) => setEmail(e.target.value)}
      onPasswordChange={(e) => setPassword(e.target.value)}
    >
      <span>New here?</span>
      <Link to="/signup">Create account</Link>
    </AuthForm>
  )
}

export default Login
