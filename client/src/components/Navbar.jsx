import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

function Navbar() {
  const { pathname } = useLocation()
  return (
    <div className="border-b bg-white/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/admin/dashboard" className="font-semibold text-xl text-brand">Smart Event Hub</Link>
        <div className="flex gap-4 items-center text-sm">
          <NavLink to="/admin/dashboard" active={pathname.startsWith('/admin/dashboard')}>Dashboard</NavLink>
          <NavLink to="/admin/events/new" active={pathname.startsWith('/admin/events')}>New Event</NavLink>
          <a href="https://wa.me/" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-900">WhatsApp</a>
        </div>
      </div>
    </div>
  )
}

function NavLink({ to, active, children }) {
  return (
    <Link to={to} className="relative px-2 py-1 rounded hover:text-brand">
      <span>{children}</span>
      {active && (
        <motion.div layoutId="nav-underline" className="absolute left-0 right-0 -bottom-1 h-0.5 bg-brand" />
      )}
    </Link>
  )
}

export default Navbar
