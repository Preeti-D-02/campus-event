import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

let transporter;

export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }
  return transporter;
}

export async function sendRegistrationEmail({ to, event, name }) {
  const subject = `Registration Confirmed: ${event.title}`;
  const html = `
    <div>
      <p>Hi ${name},</p>
      <p>You have successfully registered for <strong>${event.title}</strong> (${event.type}) on <strong>${new Date(event.date).toLocaleString()}</strong>.</p>
      ${event.location ? `<p>Location: ${event.location}</p>` : ''}
      ${event.meetingLink ? `<p>Join link: <a href="${event.meetingLink}">${event.meetingLink}</a></p>` : ''}
      <p>We'll share the certificate after the event is completed.</p>
      <p>Regards,<br/>${config.cert.orgName}</p>
    </div>
  `;
  await getTransporter().sendMail({ from: config.smtp.from, to, subject, html });
}

export async function sendCertificateEmail({ to, subject, html, attachments }) {
  await getTransporter().sendMail({ from: config.smtp.from, to, subject, html, attachments });
}
