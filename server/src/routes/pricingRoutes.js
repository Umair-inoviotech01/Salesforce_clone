import { Router } from 'express';
import {
  createPricingPlan,
  deletePricingPlan,
  getPricingPlan,
  listPricingPlans,
  updatePricingPlan,
} from '../controllers/pricingController.js';

const router = Router();

router.get('/', listPricingPlans);
router.get('/:idOrSlug', getPricingPlan);
router.post('/', createPricingPlan);
router.patch('/:id', updatePricingPlan);
router.delete('/:id', deletePricingPlan);

export default router;
