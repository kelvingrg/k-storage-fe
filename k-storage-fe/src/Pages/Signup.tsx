import { Link } from 'react-router-dom'
import AuthForm from '../Components/AuthForm'

function Signup() {
  
  return (
    <AuthForm title="Create Account" subtitle="Sign up to start using your workspace" buttonLabel="Sign Up" showName>
      <span>Already have an account?</span>
      <Link to="/login">Login</Link>
    </AuthForm>
  )
}

export default Signup
