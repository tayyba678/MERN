import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function Providers() {
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [providers, setProviders] = useState([])
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get('/providers', { params: category ? { category } : {} })
      setProviders(data)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load providers')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <h2>Providers</h2>
      <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0', flexWrap: 'wrap' }}>
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Filter by category (e.g., plumber)" />
        <button onClick={load} style={{ background: '#2b6cb0', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: 6 }}>Search</button>
        <button onClick={() => { setCategory(''); load() }} style={{ border: '1px solid #2d3748', padding: '0.4rem 0.8rem', borderRadius: 6 }}>Reset</button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: '#e53e3e' }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
        {providers.map((p) => (
          <div key={p._id} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 8, padding: '0.75rem' }}>
            <h3 style={{ marginBottom: 4 }}>{p.user?.name}</h3>
            <div style={{ color: '#4a5568', fontSize: 14 }}>{p.category} • {p.location}</div>
            <div style={{ margin: '0.25rem 0 0.5rem' }}><strong>${p.price}</strong></div>
            <p style={{ fontSize: 14, color: '#4a5568' }}>{p.description}</p>
            <Link to={`/providers/${p._id}`} style={{ marginTop: 8, display: 'inline-block', color: '#2b6cb0' }}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
