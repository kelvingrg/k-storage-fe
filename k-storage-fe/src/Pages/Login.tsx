import { Link } from 'react-router-dom'
import AuthForm from '../Components/AuthForm'

function Login() {
  return (
    <AuthForm title="Welcome Back" subtitle="Sign in to continue to your account" buttonLabel="Login">
      <span>New here?</span>
      <Link to="/signup">Create account</Link>
    </AuthForm>
  )
}

export default Login
