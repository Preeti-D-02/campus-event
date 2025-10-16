import { Router } from 'express';
import { registerForEvent, listRegistrations } from '../controllers/registration.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// public registration
router.post('/:slug/register', registerForEvent);

// admin list
router.get('/', requireAuth, listRegistrations);

export default router;
