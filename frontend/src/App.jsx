import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import UserLogin from './pages/UserLogin'
import DoctorLogin from './pages/DoctorLogin'
import UserDashboard from './pages/UserDashboard'
import DoctorDashboard from './pages/DoctorDashboard'

export default function App() {
  const [page, setPage] = useState('landing')
  const [user, setUser] = useState(null)
  const [doctor, setDoctor] = useState(null)

  const navigate = (p) => setPage(p)

  const loginUser = (userData) => {
    setUser(userData)
    setPage('user-dashboard')
  }

  const loginDoctor = (doctorData) => {
    setDoctor(doctorData)
    setPage('doctor-dashboard')
  }

  const logout = () => {
    setUser(null)
    setDoctor(null)
    setPage('landing')
  }

  return (
    <div>
      {page === 'landing' && <LandingPage navigate={navigate} />}
      {page === 'user-login' && <UserLogin navigate={navigate} onLogin={loginUser} />}
      {page === 'doctor-login' && <DoctorLogin navigate={navigate} onLogin={loginDoctor} />}
      {page === 'user-dashboard' && <UserDashboard user={user} navigate={navigate} onLogout={logout} />}
      {page === 'doctor-dashboard' && <DoctorDashboard doctor={doctor} navigate={navigate} onLogout={logout} />}
    </div>
  )
}
