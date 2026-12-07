import { Router } from 'express';
import {
  createIndustry,
  deleteIndustry,
  getIndustry,
  listIndustries,
  updateIndustry,
} from '../controllers/industryController.js';

const router = Router();

router.get('/', listIndustries);
router.get('/:idOrSlug', getIndustry);
router.post('/', createIndustry);
router.patch('/:id', updateIndustry);
router.delete('/:id', deleteIndustry);

export default router;
