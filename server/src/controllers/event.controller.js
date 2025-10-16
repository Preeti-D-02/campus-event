import dayjs from 'dayjs';
import { Event } from '../models/Event.js';

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}
export async function createEvent(req, res) {
  try {
    const { title, description, type, date, location, meetingLink, formFields, shareMessage } = req.body;
    if (!title || !type || !date) return res.status(400).json({ message: 'title, type, date are required' });

    const slugBase = slugify(title + '-' + dayjs(date).format('YYYYMMDDHHmm'));
    const slug = slugBase;

    const event = await Event.create({
      title,
      description,
      type,
      date,
      location,
      meetingLink,
      slug,
      formFields: Array.isArray(formFields) ? formFields : [],
      shareMessage: shareMessage || `Join our ${type} ${title} on ${dayjs(date).format('MMM D, YYYY')}!`,
    });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create event', error: err.message });
  }
}

export async function listEvents(_req, res) {
  const events = await Event.find().sort({ createdAt: -1 });
  res.json(events);
}

export async function getEventById(req, res) {
  const { id } = req.params;
  const event = await Event.findById(id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
}

export async function getEventBySlug(req, res) {
  const { slug } = req.params;
  const event = await Event.findOne({ slug, isPublished: true });
  if (!event) return res.status(404).json({ message: 'Event not found' });
  // For public consumption, return limited fields
  res.json({
    id: event._id,
    title: event.title,
    description: event.description,
    type: event.type,
    date: event.date,
    location: event.location,
    meetingLink: event.meetingLink,
    slug: event.slug,
    formFields: event.formFields,
    shareMessage: event.shareMessage,
  });
}

export async function updateEvent(req, res) {
  const { id } = req.params;
  const update = req.body;
  const event = await Event.findByIdAndUpdate(id, update, { new: true });
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
}

export async function deleteEvent(req, res) {
  const { id } = req.params;
  const event = await Event.findByIdAndDelete(id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json({ ok: true });
}

export async function publishEvent(req, res) {
  const { id } = req.params;
  const { isPublished } = req.body;
  const event = await Event.findByIdAndUpdate(id, { isPublished: !!isPublished }, { new: true });
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
}
