import React from 'react'
import { Link, useParams } from 'react-router-dom'

function RegisterSuccess() {
  const { slug } = useParams()
  return (
    <div className="max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-semibold mb-2">Registration Successful</h1>
      <p className="text-gray-700 mb-4">Check your email for confirmation. See you at the event!</p>
      <Link to={`/e/${slug}`} className="text-brand underline">Back to event</Link>
    </div>
  )
}

export default RegisterSuccess
