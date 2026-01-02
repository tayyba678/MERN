import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api, { getAuth } from '../api'

export default function ProviderDetails() {
  const { id } = useParams()
  const { user } = getAuth()
  const [provider, setProvider] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [scheduledDate, setScheduledDate] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [bookingMsg, setBookingMsg] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const { data } = await api.get(`/providers/${id}`)
        setProvider(data)
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load provider')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const createBooking = async (e) => {
    e.preventDefault()
    setBookingMsg('')
    try {
      await api.post('/bookings', {
        providerId: id,
        scheduledDate: scheduledDate || undefined,
        address: address || undefined,
        notes: notes || undefined,
      })
      setBookingMsg('Booking requested successfully!')
      setScheduledDate(''); setAddress(''); setNotes('')
    } catch (err) {
      setBookingMsg(err?.response?.data?.message || 'Booking failed')
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div style={{ color: '#e53e3e' }}>{error}</div>
  if (!provider) return <div>Provider not found</div>

  return (
    <div>
      <h2>{provider.user?.name}</h2>
      <div style={{ color: '#4a5568' }}>{provider.category} • {provider.location}</div>
      <div style={{ margin: '0.5rem 0' }}><strong>${provider.price}</strong></div>
      <p style={{ maxWidth: 700 }}>{provider.description}</p>

      {user?.role === 'customer' && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Book this provider</h3>
          <form onSubmit={createBooking} style={{ display: 'grid', gap: '0.5rem', maxWidth: 480 }}>
            <label>Preferred Date</label>
            <input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} />
            <label>Address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Your address" />
            <label>Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Any additional details" />
            {bookingMsg && <div>{bookingMsg}</div>}
            <button type="submit" style={{ background: '#38a169', color: 'white', padding: '0.6rem', border: 'none', borderRadius: 8 }}>
              Request Booking
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
