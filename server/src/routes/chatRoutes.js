import { Router } from 'express';
import {
  deleteSession,
  getSession,
  postMessage,
} from '../controllers/chatController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.post('/message', optionalAuth, postMessage);
router.get('/:sessionId', getSession);
router.delete('/:sessionId', deleteSession);

export default router;
