import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import Dashboard from './pages/Dashboard.jsx'
import EventForm from './pages/EventForm.jsx'
import Registrations from './pages/Registrations.jsx'
import PublicRegister from './pages/PublicRegister.jsx'
import RegisterSuccess from './pages/RegisterSuccess.jsx'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/events/new" element={<EventForm />} />
          <Route path="/admin/events/:id" element={<EventForm />} />
          <Route path="/admin/events/:id/registrations" element={<Registrations />} />

          <Route path="/e/:slug" element={<PublicRegister />} />
          <Route path="/e/:slug/success" element={<RegisterSuccess />} />

          <Route path="*" element={<Navigate to="/admin/login" />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
