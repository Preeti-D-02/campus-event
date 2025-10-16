import dayjs from 'dayjs'
import { connectMongo } from '../utils/db.js'
import { config } from '../config/env.js'
import { Event } from '../models/Event.js'

async function run() {
  await connectMongo(config.mongodbUri)

  const date = dayjs().add(2, 'day').hour(11).minute(0).second(0).toDate()
  const title = 'Intro to Smart Event Hub'
  const type = 'webinar'

  const ev = await Event.create({
    title,
    description: 'An overview of the Smart Event Hub platform and features.',
    type,
    date,
    location: 'Auditorium A',
    meetingLink: 'https://example.com/meet',
    isPublished: true,
    formFields: [
      { label: 'Full Name', type: 'text', required: true, key: 'name' },
      { label: 'Email', type: 'email', required: true, key: 'email' },
      { label: 'Department', type: 'text', required: false, key: 'department' },
      { label: 'Year', type: 'select', required: false, key: 'year', options: ['1st', '2nd', '3rd', '4th'] },
    ],
    shareMessage: 'Join our upcoming webinar on Smart Event Hub!'
  })

  console.log('Created sample event with slug:', ev.slug)
  process.exit(0)
}

run().catch(err => {
  console.error('Seed sample event failed:', err)
  process.exit(1)
})
