import mongoose from 'mongoose';

const AdminUserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, default: 'Administrator' },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const AdminUser = mongoose.model('AdminUser', AdminUserSchema);
