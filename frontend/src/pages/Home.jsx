import React from 'react'
import { Link } from 'react-router-dom'
import { getAuth } from '../api'

export default function Home() {
  const { user } = getAuth()
  return (
    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Find trusted local service providers</h1>
      <p style={{ color: '#4a5568', marginBottom: 16 }}>Plumbers, electricians, tutors, cleaners and more.</p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/providers" style={{ background: '#2b6cb0', color: 'white', padding: '0.6rem 1rem', borderRadius: 8 }}>Browse Providers</Link>
        {user && user.role === 'customer' && (
          <Link to="/dashboard/customer" style={{ background: '#38a169', color: 'white', padding: '0.6rem 1rem', borderRadius: 8 }}>My Bookings</Link>
        )}
        {user && user.role === 'provider' && (
          <Link to="/dashboard/provider" style={{ background: '#38a169', color: 'white', padding: '0.6rem 1rem', borderRadius: 8 }}>Provider Dashboard</Link>
        )}
        {!user && (
          <Link to="/register" style={{ border: '1px solid #2d3748', padding: '0.6rem 1rem', borderRadius: 8 }}>Get Started</Link>
        )}
      </div>
    </div>
  )
}
