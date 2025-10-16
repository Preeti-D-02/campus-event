import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createEvent, listEvents, getEventById, getEventBySlug, updateEvent, deleteEvent, publishEvent } from '../controllers/event.controller.js';

const router = Router();

// public
router.get('/slug/:slug', getEventBySlug);

// admin
router.get('/', requireAuth, listEvents);
router.get('/:id', requireAuth, getEventById);
router.post('/', requireAuth, createEvent);
router.put('/:id', requireAuth, updateEvent);
router.delete('/:id', requireAuth, deleteEvent);
router.post('/:id/publish', requireAuth, publishEvent);

export default router;
