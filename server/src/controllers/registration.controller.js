import { Event } from '../models/Event.js';
import { Registration } from '../models/Registration.js';
import { sendRegistrationEmail } from '../services/email.service.js';

export async function registerForEvent(req, res) {
  try {
    const { slug } = req.params;
    const { name, email, responses } = req.body || {};
    if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
    const event = await Event.findOne({ slug, isPublished: true });
    if (!event) return res.status(404).json({ message: 'Event not found or not published' });

    const reg = await Registration.create({
      event: event._id,
      name,
      email,
      responses: responses || {},
    });

    // Email confirmation
    await sendRegistrationEmail({ to: email, name, event });
    res.status(201).json({ ok: true, registrationId: reg._id });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'You have already registered with this email for this event.' });
    }
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
}

export async function listRegistrations(req, res) {
  const { eventId } = req.query;
  const query = eventId ? { event: eventId } : {};
  const regs = await Registration.find(query).sort({ createdAt: -1 });
  res.json(regs);
}
