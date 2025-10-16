import mongoose from 'mongoose';

const FormFieldSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    type: { type: String, enum: ['text', 'email', 'number', 'select'], default: 'text' },
    required: { type: Boolean, default: false },
    options: [{ type: String }],
    key: { type: String, required: true },
  },
  { _id: false }
);

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    type: { type: String, enum: ['webinar', 'seminar', 'workshop'], required: true },
    date: { type: Date, required: true },
    location: { type: String },
    meetingLink: { type: String },
    slug: { type: String, unique: true, index: true },
    isPublished: { type: Boolean, default: false },
    formFields: [FormFieldSchema],
    shareMessage: { type: String },
    certTemplateImagePath: { type: String },
    certTemplateImageUrl: { type: String },
  },
  { timestamps: true }
);

export const Event = mongoose.model('Event', EventSchema);
