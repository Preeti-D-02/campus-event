import { connectMongo, hashPassword } from '../utils/db.js'
import { config } from '../config/env.js'
import { AdminUser } from '../models/AdminUser.js'

async function run() {
  await connectMongo(config.mongodbUri)

  const email = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase()
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!'
  const name = 'Administrator'

  const existing = await AdminUser.findOne({ email })
  const passwordHash = await hashPassword(password)

  if (existing) {
    existing.passwordHash = passwordHash
    existing.name = existing.name || name
    await existing.save()
    console.log('Updated existing admin user:', email)
  } else {
    await AdminUser.create({ email, passwordHash, name })
    console.log('Created admin user:', email)
  }

  process.exit(0)
}

run().catch(err => {
  console.error('Seed admin failed:', err)
  process.exit(1)
})
