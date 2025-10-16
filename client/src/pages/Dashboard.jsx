import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiFetch } from '../lib/api'
import { motion } from 'framer-motion'

function Dashboard() {
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) return navigate('/admin/login')
    apiFetch('/events', { token }).then(setEvents).catch(e => setError(e.message))
  }, [])

  const togglePublish = async (event) => {
    try {
      const updated = await apiFetch(`/events/${event._id}/publish`, { method: 'POST', body: { isPublished: !event.isPublished }, token })
      setEvents(prev => prev.map(e => e._id === updated._id ? updated : e))
    } catch (e) { setError(e.message) }
  }

  const shareUrl = (slug) => `${window.location.origin}/e/${slug}`
  const waShare = (event) => {
    const url = shareUrl(event.slug)
    const text = encodeURIComponent(`${event.shareMessage || 'Join this event!'}\n${url}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <Link to="/admin/events/new" className="bg-brand text-white px-4 py-2 rounded hover:bg-brand-dark">Create Event</Link>
      </div>
      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map(ev => (
          <motion.div key={ev._id} layout whileHover={{ y: -2 }} className="bg-white rounded shadow p-4">
            <h3 className="text-lg font-semibold">{ev.title}</h3>
            <p className="text-sm text-gray-600 mb-2 capitalize">{ev.type}</p>
            <p className="text-sm text-gray-700 line-clamp-3 mb-3">{ev.description}</p>
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => navigate(`/admin/events/${ev._id}`)} className="px-3 py-1 text-sm border rounded">Edit</button>
              <button onClick={() => navigate(`/admin/events/${ev._id}/registrations`)} className="px-3 py-1 text-sm border rounded">Registrations</button>
              <button onClick={() => togglePublish(ev)} className={`px-3 py-1 text-sm rounded ${ev.isPublished ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>{ev.isPublished ? 'Published' : 'Unpublished'}</button>
              <button onClick={() => waShare(ev)} className="px-3 py-1 text-sm border rounded">Share on WhatsApp</button>
            </div>
            <div className="mt-2">
              <p className="text-xs text-gray-500">Share link:</p>
              <code className="text-xs break-all">{shareUrl(ev.slug)}</code>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
