import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, clearAuth } from '../api'

export default function Navbar() {
  const navigate = useNavigate()
  const { user } = getAuth()

  const handleLogout = () => {
    clearAuth()
    navigate('/')
  }

  return (
    <nav style={{ background: '#1a202c', color: 'white' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0.75rem 1rem', display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: 'white', fontWeight: 700, textDecoration: 'none' }}>
          Local Services
        </Link>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: 'white' }}>Home</Link>
          <Link to="/providers" style={{ color: 'white' }}>Providers</Link>

          {user && user.role === 'customer' && (
            <Link to="/dashboard/customer" style={{ color: 'white' }}>My Bookings</Link>
          )}
          {user && user.role === 'provider' && (
            <Link to="/dashboard/provider" style={{ color: 'white' }}>Provider Dashboard</Link>
          )}

          {!user ? (
            <>
              <Link to="/login" style={{ color: 'white' }}>Login</Link>
              <Link to="/register" style={{ color: 'white' }}>Register</Link>
            </>
          ) : (
            <button onClick={handleLogout} style={{ background: '#e53e3e', color: 'white', border: 'none', padding: '0.4rem 0.7rem', borderRadius: 6, cursor: 'pointer' }}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
