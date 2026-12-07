import { Router } from 'express';
import {
  createEvent,
  deleteEvent,
  getEvent,
  listEventRegistrations,
  listEvents,
  registerForEvent,
  updateEvent,
} from '../controllers/eventController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', listEvents);
router.get('/:idOrSlug', getEvent);
router.post('/', createEvent);
router.patch('/:id', updateEvent);
router.delete('/:id', deleteEvent);
router.post('/:idOrSlug/register', optionalAuth, registerForEvent);
router.get('/:idOrSlug/registrations', listEventRegistrations);

export default router;
