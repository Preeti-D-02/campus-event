import { Event } from '../models/Event.js';
import { Registration } from '../models/Registration.js';
import { generateCertificatePdf } from '../services/certificate.service.js';
import { sendCertificateEmail } from '../services/email.service.js';

export async function sendCertificatesForEvent(req, res) {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const regs = await Registration.find({ event: eventId, certificateSent: false });

    let sent = 0;
    for (const reg of regs) {
      const pdfBytes = await generateCertificatePdf({ participantName: reg.name, event });
      const attachments = [
        {
          filename: `Certificate-${event.title}-${reg.name}.pdf`,
          content: Buffer.from(pdfBytes),
          contentType: 'application/pdf',
        },
      ];
      await sendCertificateEmail({
        to: reg.email,
        subject: `Certificate: ${event.title}`,
        html: `<p>Hi ${reg.name},</p><p>Thanks for participating in ${event.title}. Attached is your certificate.</p>`,
        attachments,
      });
      reg.certificateSent = true;
      await reg.save();
      sent += 1;
    }

    res.json({ ok: true, sent });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send certificates', error: err.message });
  }
}
