import React, { useEffect, useMemo, useState } from 'react'
import api from '../api'

export default function DashboardProvider() {
  // Profile state
  const [profile, setProfile] = useState(null)
  const [pCat, setPCat] = useState('')
  const [pDesc, setPDesc] = useState('')
  const [pPrice, setPPrice] = useState('')
  const [pLoc, setPLoc] = useState('')
  const [pMsg, setPMsg] = useState('')

  // Bookings state
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      // Load profile (may be 404 if not created yet)
      try {
        const { data: prof } = await api.get('/providers/me')
        setProfile(prof)
        setPCat(prof.category); setPDesc(prof.description); setPPrice(String(prof.price)); setPLoc(prof.location)
      } catch (err) {
        if (err?.response?.status === 404) {
          setProfile(null)
        } else {
          throw err
        }
      }

      const { data: bks } = await api.get('/bookings/provider')
      setBookings(bks)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const saveProfile = async (e) => {
    e.preventDefault()
    setPMsg('')
    try {
      const { data } = await api.post('/providers', {
        category: pCat,
        description: pDesc,
        price: Number(pPrice),
        location: pLoc,
      })
      setProfile(data)
      setPMsg('Profile saved!')
    } catch (err) {
      setPMsg(err?.response?.data?.message || 'Failed to save profile')
    }
  }

  const allowedNext = useMemo(() => ({
    pending: ['accepted', 'cancelled'],
    accepted: ['completed', 'cancelled'],
    completed: [],
    cancelled: [],
  }), [])

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status })
      await loadData()
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to update status')
    }
  }

  return (
    <div>
      <h2>Provider Dashboard</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: '#e53e3e' }}>{error}</div>}

      <section style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 8, padding: '0.75rem', marginBottom: '1rem' }}>
        <h3 style={{ marginBottom: 8 }}>My Provider Profile</h3>
        <form onSubmit={saveProfile} style={{ display: 'grid', gap: '0.5rem', maxWidth: 520 }}>
          <label>Category</label>
          <input value={pCat} onChange={(e) => setPCat(e.target.value)} placeholder="e.g., plumber" required />
          <label>Description</label>
          <textarea value={pDesc} onChange={(e) => setPDesc(e.target.value)} placeholder="Describe your services" required />
          <label>Price</label>
          <input type="number" value={pPrice} onChange={(e) => setPPrice(e.target.value)} min={0} step={1} required />
          <label>Location</label>
          <input value={pLoc} onChange={(e) => setPLoc(e.target.value)} placeholder="City/Area" required />
          {pMsg && <div>{pMsg}</div>}
          <button type="submit" style={{ background: '#38a169', color: 'white', padding: '0.6rem', border: 'none', borderRadius: 8 }}>Save Profile</button>
        </form>
      </section>

      <section>
        <h3 style={{ marginBottom: 8 }}>Bookings</h3>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {bookings.map((b) => (
            <div key={b._id} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 8, padding: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <strong>{b.customer?.name}</strong>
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

              <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                {allowedNext[b.status].length === 0 ? (
                  <span>No further actions</span>
                ) : (
                  allowedNext[b.status].map((s) => (
                    <button key={s} onClick={() => updateStatus(b._id, s)} style={{ padding: '0.4rem 0.6rem', borderRadius: 6, border: '1px solid #cbd5e0', background: s === 'cancelled' ? '#e53e3e' : s === 'completed' ? '#38a169' : '#2b6cb0', color: 'white' }}>
                      Mark {s}
                    </button>
                  ))
                )}
              </div>
            </div>
          ))}
          {!loading && bookings.length === 0 && <div>No bookings yet.</div>}
        </div>
      </section>
    </div>
  )
}
