import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Home from './Pages/Home' 

function hasAuthToken() {
  return Boolean(localStorage.getItem('auth-token'))
}

function HomeRoute() {
  // if (!hasAuthToken()) {
  //   return <Navigate to="/login" replace />
  // }
  

  return <Home />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<HomeRoute />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}

export default App
