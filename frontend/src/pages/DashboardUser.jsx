import React, { useEffect, useState } from 'react'
import api from '../api'

export default function DashboardUser() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const { data } = await api.get('/bookings/customer')
        setBookings(data)
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load bookings')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div>
      <h2>My Bookings</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: '#e53e3e' }}>{error}</div>}

      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {bookings.map((b) => (
          <div key={b._id} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 8, padding: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <strong>{b.provider?.name}</strong>
                <div style={{ fontSize: 14, color: '#4a5568' }}>{b.providerProfile?.category} • {b.providerProfile?.location}</div>
              </div>
              <div>
                <span style={{ padding: '0.2rem 0.5rem', background: '#edf2f7', borderRadius: 6 }}>{b.status}</span>
              </div>
            </div>
            {b.scheduledDate && (
              <div style={{ marginTop: 6, fontSize: 14 }}>Date: {new Date(b.scheduledDate).toLocaleDateString()}</div>
            )}
            {b.address && <div style={{ fontSize: 14 }}>Address: {b.address}</div>}
            {b.notes && <div style={{ fontSize: 14, color: '#4a5568' }}>Notes: {b.notes}</div>}
          </div>
        ))}
        {!loading && bookings.length === 0 && <div>No bookings yet.</div>}
      </div>
    </div>
  )
}
