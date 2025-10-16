import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../lib/api'

function Registrations() {
  const { id } = useParams()
  const [registrations, setRegistrations] = useState([])
  const [event, setEvent] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) return navigate('/admin/login')
    apiFetch(`/events/${id}`, { token }).then(setEvent).catch(e => setError(e.message))
    apiFetch(`/registrations?eventId=${id}`, { token }).then(setRegistrations).catch(e => setError(e.message))
  }, [id])

  const sendCertificates = async () => {
    setBusy(true)
    setError('')
    try {
      const res = await apiFetch(`/certificates/send/${id}`, { method: 'POST', token })
      alert(`Certificates sent: ${res.sent}`)
      apiFetch(`/registrations?eventId=${id}`, { token }).then(setRegistrations)
    } catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Registrations</h1>
        <button onClick={sendCertificates} disabled={busy} className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50">Send Certificates</button>
      </div>
      {event && (
        <div className="text-sm text-gray-700 mb-2">
          <p>Event: <strong>{event.title}</strong></p>
        </div>
      )}
      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Email</th>
              <th className="text-left p-2">Registered</th>
              <th className="text-left p-2">Certificate</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map(r => (
              <tr key={r._id} className="border-t">
                <td className="p-2">{r.name}</td>
                <td className="p-2">{r.email}</td>
                <td className="p-2">{new Date(r.createdAt).toLocaleString()}</td>
                <td className="p-2">{r.certificateSent ? 'Sent' : 'Pending'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Registrations
