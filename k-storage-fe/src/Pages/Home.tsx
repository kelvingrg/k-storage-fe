import { useNavigate } from 'react-router-dom'
import { getUserInfo } from '../api/queries'
import { useLazyQuery,   } from '@apollo/client/react'

function Home() {
  const navigate = useNavigate()
  const [sampleApi, { loading, error, data }] = useLazyQuery(getUserInfo);

  const handleLogout = () => {
    localStorage.removeItem('auth-token')
    navigate('/login', { replace: true })
  }
  return (
    <section className="auth-page">
  
      {loading && <p>Loading...</p>}

      {error && <p>{error.message}</p>}

      {data && (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
      <div className="auth-card">
        <h1 onClick={() => sampleApi()}>Home</h1>
        <p>You are logged in and your token is valid in local storage.</p>
        <button className="home-logout" type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </section>
  )
}

export default Home
