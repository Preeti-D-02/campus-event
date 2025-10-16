import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', index: true, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    responses: { type: Object, default: {} },
    certificateSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

RegistrationSchema.index({ event: 1, email: 1 }, { unique: true });

export const Registration = mongoose.model('Registration', RegistrationSchema);
