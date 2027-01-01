import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useApp } from './context/AppContext.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Deposit from './pages/Deposit.jsx'
import Tasks from './pages/Tasks.jsx'
import Team from './pages/Team.jsx'
import Profile from './pages/Profile.jsx'
import BottomNav from './components/BottomNav.jsx'
import EntryPopup from './components/EntryPopup.jsx'

function Protected({ children }) {
  const { user, loading } = useApp()
  if (loading) return <div className="p-6 text-center text-gray-500">Loading...</div>
  if (!user) return <Navigate to="/auth" replace />
  return children
}

export default function App() {
  const { user, loading } = useApp()
  const location = useLocation()
  const [showPopup, setShowPopup] = useState(true)

  const hideNav = location.pathname === '/auth'

  return (
    <div className="mx-auto max-w-md min-h-screen relative pb-20">
      {!hideNav && user && showPopup && (
        <EntryPopup onClose={() => setShowPopup(false)} />
      )}

      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<Protected><Dashboard /></Protected>} />
        <Route path="/deposit" element={<Protected><Deposit /></Protected>} />
        <Route path="/tasks" element={<Protected><Tasks /></Protected>} />
        <Route path="/team" element={<Protected><Team /></Protected>} />
        <Route path="/profile" element={<Protected><Profile /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hideNav && user && !loading && <BottomNav />}
    </div>
  )
}
