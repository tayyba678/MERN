import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api, { setAuth } from '../api'

export default function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role })
      setAuth(data.token, data.user)
      navigate(data.user.role === 'provider' ? '/dashboard/provider' : '/dashboard/customer')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '1rem auto' }}>
      <h2>Register</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: '0.5rem' }}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" required />
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
        <label>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" required />
        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="customer">Customer</option>
          <option value="provider">Provider</option>
        </select>
        {error && <div style={{ color: '#e53e3e' }}>{error}</div>}
        <button disabled={loading} type="submit" style={{ background: '#2b6cb0', color: 'white', padding: '0.6rem', border: 'none', borderRadius: 8 }}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p style={{ marginTop: 8 }}>
        Have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}
