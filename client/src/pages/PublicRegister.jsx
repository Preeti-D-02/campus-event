import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../lib/api'

function PublicRegister() {
  const { slug } = useParams()
  const [event, setEvent] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [values, setValues] = useState({ name: '', email: '' })
  const navigate = useNavigate()

  useEffect(() => {
    apiFetch(`/events/slug/${slug}`).then(setEvent).catch(e => setError(e.message))
  }, [slug])

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const responses = {}
      for (const f of event.formFields) {
        if (f.key !== 'name' && f.key !== 'email') responses[f.key] = values[f.key] || ''
      }
      await apiFetch(`/registrations/${slug}/register`, { method: 'POST', body: { name: values.name, email: values.email, responses } })
      navigate(`/e/${slug}/success`)
    } catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }

  const update = (k, v) => setValues(prev => ({ ...prev, [k]: v }))
  const shareText = encodeURIComponent(`${event?.shareMessage || 'Join this event!'}\n${window.location.href}`)

  if (!event) return <p>Loading...</p>

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">{event.title}</h1>
      <p className="text-gray-700 mb-4">{event.description}</p>
      <div className="text-sm text-gray-600 mb-4">
        <p>Type: <span className="capitalize">{event.type}</span></p>
        <p>Date: {new Date(event.date).toLocaleString()}</p>
      </div>
      <div className="mb-4">
        <a className="text-sm text-green-700 underline" href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
      </div>
      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

      <form onSubmit={onSubmit} className="bg-white rounded shadow p-4 space-y-3">
        {event.formFields.map((f, idx) => (
          <div key={idx}>
            <label className="block text-sm font-medium mb-1">{f.label}{f.required && <span className="text-red-600"> *</span>}</label>
            {f.type === 'select' ? (
              <select className="w-full border rounded px-3 py-2" value={values[f.key] || ''} onChange={e => update(f.key, e.target.value)} required={f.required}>
                <option value="">Select...</option>
                {(f.options || []).map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
              </select>
            ) : (
              <input className="w-full border rounded px-3 py-2" type={f.type} value={values[f.key] || ''} onChange={e => update(f.key, e.target.value)} required={f.required} />
            )}
          </div>
        ))}
        <button disabled={busy} className="bg-brand text-white px-4 py-2 rounded hover:bg-brand-dark disabled:opacity-50">{busy ? 'Submitting...' : 'Register'}</button>
      </form>
    </div>
  )
}

export default PublicRegister
