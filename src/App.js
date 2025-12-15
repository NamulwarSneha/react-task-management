import { useEffect } from 'react'
import { initializeData } from './utils/storage'
import { useContext } from 'react'
import { AuthContext } from './context/AuthContext'
import LoginForm from './components/LoginForm'
import AdminDashboard from './components/AdminDashboard'
import UserDashboard from './components/UserDashboard'
import './App.css' 


function App() {
  const { currentUser, logout } = useContext(AuthContext)

  useEffect(() => {
    initializeData()
  }, [])


  if (!currentUser) {
    return <LoginForm />
  }

  return (
    <div className="app-container">
      <div className="card" style={{ width: '350px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <h4>Task App</h4>
          <button onClick={logout}>Logout</button>
        </div>

        {currentUser.role === 'admin' && <AdminDashboard />}
        {currentUser.role === 'user' && <UserDashboard />}
      </div>
    </div>
  )

}

export default App