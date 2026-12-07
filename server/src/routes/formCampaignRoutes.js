import { Router } from 'express';
import {
  createFormCampaign,
  deleteFormCampaign,
  getFormCampaign,
  listFormCampaigns,
  submitFormCampaign,
} from '../controllers/formCampaignController.js';

const router = Router();

router.get('/', listFormCampaigns);
router.get('/:idOrSlug', getFormCampaign);
router.post('/', createFormCampaign);
router.post('/:idOrSlug/submit', submitFormCampaign);
router.delete('/:id', deleteFormCampaign);

export default router;
