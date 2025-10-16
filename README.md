# Smart Event Hub (MERN) - MVP

An end-to-end MERN application for managing campus events (webinar, seminar, workshop) with:
- Admin dashboard to create, edit, publish events and build custom registration forms
- Public registration page with WhatsApp sharing
- Registration confirmation emails
- Certificate generation and email sending after event (uses pdf-lib with optional Canva template image)

## Stack
- Server: Node.js, Express, MongoDB (Mongoose), Nodemailer, pdf-lib, Multer
- Client: React (Vite), TailwindCSS, Framer Motion, React Router

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas) and a valid connection string
- SMTP credentials for sending emails

## Setup

1) Server
- Copy server/.env.example to server/.env and fill values:
  - MONGODB_URI=mongodb://127.0.0.1:27017/smart_event_hub
  - ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_JWT_SECRET
  - SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM
- Install dependencies and run:
```powershell
# from project root
npm --prefix .\server install
npm --prefix .\server run dev
```
Server starts on http://localhost:5000

2) Client
- Optionally create client/.env.local to override API base:
  - VITE_API_BASE=http://localhost:5000/api
- Install and run client:
```powershell
npm --prefix .\client install
npm --prefix .\client run dev
```
Client starts on http://localhost:5173

## Usage

- Login at /admin/login using ADMIN_EMAIL/ADMIN_PASSWORD from server .env
- Create a new event and configure:
  - Title, type, date/time, location or meeting link
  - Share message (used for WhatsApp prefill)
  - Registration form fields (text/email/number/select)
  - Certificate template: upload a PNG/JPG exported from Canva (Design in Canva, download as PNG, upload here)
- Save event, then publish it from the dashboard
- Share the public registration link or use the "Share on WhatsApp" button
- Participants register with their name and email and receive a confirmation email
- After the event, go to Registrations for the event and click "Send Certificates"

## Notes on Certificates and Canva
- This MVP does not integrate the Canva API. Instead, design your certificate in Canva and export as PNG/JPG.
- Upload that image in the admin Event form. The backend will place it as background and render participant name, event title, and date on top into a PDF via pdf-lib.

## Security and Production
- Replace secrets with strong values and store securely
- Use a real SMTP service (e.g., SES, SendGrid with SMTP)
- Behind a reverse proxy (Nginx) with HTTPS for production

## API Overview (selected)
- POST /api/auth/login { email, password } -> { token }
- GET /api/events (admin)
- POST /api/events (admin)
- PUT /api/events/:id (admin)
- POST /api/events/:id/publish { isPublished }
- GET /api/events/slug/:slug (public)
- POST /api/registrations/:slug/register (public)
- GET /api/registrations?eventId=... (admin)
- POST /api/certificates/send/:eventId (admin)
- POST /api/uploads/certificate-template (admin, form-data file)

## Troubleshooting
- If node-canvas build issues occur on Windows, note we do not use node-canvas; pdf-lib is pure JS.
- If emails do not send, verify SMTP and firewall rules.
- If MongoDB connection fails, verify MONGODB_URI and that the DB is running.
