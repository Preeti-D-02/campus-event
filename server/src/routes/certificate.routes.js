import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { sendCertificatesForEvent } from '../controllers/certificate.controller.js';

const router = Router();

router.post('/send/:eventId', requireAuth, sendCertificatesForEvent);

export default router;
