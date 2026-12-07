import { Router } from 'express';
import {
  createFaq,
  deleteFaq,
  listFaqs,
  updateFaq,
} from '../controllers/faqController.js';

const router = Router();

router.get('/', listFaqs);
router.post('/', createFaq);
router.patch('/:id', updateFaq);
router.delete('/:id', deleteFaq);

export default router;
