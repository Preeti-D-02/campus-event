import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { config } from '../config/env.js'

export async function connectMongo(uri) {
  if (!uri) throw new Error('MONGODB_URI is not set')
  await mongoose.connect(uri)
}

export async function hashPassword(plain) {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(plain, salt)
}
