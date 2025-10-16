import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../lib/api'

function EventForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [event, setEvent] = useState({
    title: '', description: '', type: 'webinar', date: '', location: '', meetingLink: '', shareMessage: '',
    formFields: [
      { label: 'Full Name', type: 'text', required: true, key: 'name' },
      { label: 'Email', type: 'email', required: true, key: 'email' },
      { label: 'Department', type: 'text', required: false, key: 'department' },
    ],
  })
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) return navigate('/admin/login')
    if (isEdit) {
      apiFetch(`/events/${id}`, { token }).then(setEvent).catch(e => setError(e.message))
    }
  }, [id])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const payload = { ...event }
      if (isEdit) {
        const data = await apiFetch(`/events/${id}`, { method: 'PUT', body: payload, token })
        setEvent(data)
      } else {
        const data = await apiFetch('/events', { method: 'POST', body: payload, token })
        navigate(`/admin/events/${data._id}`)
      }
    } catch (e) { setError(e.message) }
  }

  const addField = () => setEvent(prev => ({ ...prev, formFields: [...prev.formFields, { label: 'New Field', type: 'text', required: false, key: `field_${prev.formFields.length+1}` }] }))
  const removeField = (idx) => setEvent(prev => ({ ...prev, formFields: prev.formFields.filter((_, i) => i !== idx) }))
  const updateField = (idx, patch) => setEvent(prev => ({ ...prev, formFields: prev.formFields.map((f, i) => i === idx ? { ...f, ...patch } : f) }))

  const onUploadTemplate = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch((import.meta.env.VITE_API_BASE || 'http://localhost:5000/api') + '/uploads/certificate-template', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Upload failed')
      setEvent(prev => ({ ...prev, certTemplateImagePath: data.path }))
    } catch (e) { setError(e.message) }
    finally { setUploading(false) }
  }

  const shareLink = useMemo(() => event.slug ? `${window.location.origin}/e/${event.slug}` : 'Create event to get link', [event.slug])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">{isEdit ? 'Edit Event' : 'Create Event'}</h1>
      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
      <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <input className="w-full border rounded px-3 py-2" placeholder="Title" value={event.title} onChange={e => setEvent({ ...event, title: e.target.value })} />
          <textarea className="w-full border rounded px-3 py-2" placeholder="Description" rows={5} value={event.description} onChange={e => setEvent({ ...event, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <select className="border rounded px-3 py-2" value={event.type} onChange={e => setEvent({ ...event, type: e.target.value })}>
              <option value="webinar">Webinar</option>
              <option value="seminar">Seminar</option>
              <option value="workshop">Workshop</option>
            </select>
            <input type="datetime-local" className="border rounded px-3 py-2" value={event.date ? new Date(event.date).toISOString().slice(0,16) : ''} onChange={e => setEvent({ ...event, date: e.target.value })} />
          </div>
          <input className="w-full border rounded px-3 py-2" placeholder="Location (optional)" value={event.location || ''} onChange={e => setEvent({ ...event, location: e.target.value })} />
          <input className="w-full border rounded px-3 py-2" placeholder="Meeting link (optional)" value={event.meetingLink || ''} onChange={e => setEvent({ ...event, meetingLink: e.target.value })} />
          <input className="w-full border rounded px-3 py-2" placeholder="Share message" value={event.shareMessage || ''} onChange={e => setEvent({ ...event, shareMessage: e.target.value })} />

          <div className="p-3 border rounded">
            <label className="block text-sm font-medium mb-1">Certificate Template (Canva export PNG/JPG)</label>
            <input type="file" accept="image/*" onChange={onUploadTemplate} />
            {uploading && <p className="text-xs text-gray-500 mt-1">Uploading...</p>}
            {event.certTemplateImagePath && <p className="text-xs text-green-700">Uploaded: {event.certTemplateImagePath}</p>}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Registration Form</h2>
            <button type="button" onClick={addField} className="px-3 py-1 text-sm border rounded">Add field</button>
          </div>
          <div className="space-y-2">
            {event.formFields.map((f, i) => (
              <div key={i} className="p-3 border rounded grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                <input className="border rounded px-2 py-1 md:col-span-2" value={f.label} onChange={e => updateField(i, { label: e.target.value })} />
                <select className="border rounded px-2 py-1" value={f.type} onChange={e => updateField(i, { type: e.target.value })}>
                  <option value="text">Text</option>
                  <option value="email">Email</option>
                  <option value="number">Number</option>
                  <option value="select">Select</option>
                </select>
                <div className="flex items-center gap-2">
                  <label className="text-sm"><input type="checkbox" className="mr-1" checked={f.required} onChange={e => updateField(i, { required: e.target.checked })} /> Required</label>
                  <button type="button" onClick={() => removeField(i)} className="text-red-600 text-sm">Remove</button>
                </div>
                {f.type === 'select' && (
                  <input className="border rounded px-2 py-1 md:col-span-4" placeholder="Comma separated options" value={(f.options || []).join(', ')} onChange={e => updateField(i, { options: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
                )}
                <input className="border rounded px-2 py-1 md:col-span-4" placeholder="Key (no spaces)" value={f.key} onChange={e => updateField(i, { key: e.target.value })} />
              </div>
            ))}
          </div>
          <button className="bg-brand text-white px-4 py-2 rounded hover:bg-brand-dark">{isEdit ? 'Save Changes' : 'Create Event'}</button>

          {isEdit && (
            <div className="text-sm text-gray-600">
              <p>Share link: <code>{shareLink}</code></p>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}

export default EventForm
