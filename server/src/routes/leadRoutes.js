import { Router } from 'express';
import {
  createLead,
  deleteLead,
  getLeadById,
  listLeads,
  listMyLeads,
  updateLead,
} from '../controllers/leadController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/', createLead);
router.get('/mine', protect, listMyLeads);
router.get('/', listLeads);
router.get('/:id', getLeadById);
router.patch('/:id', updateLead);
router.delete('/:id', deleteLead);

export default router;
