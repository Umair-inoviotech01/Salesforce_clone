import { Router } from 'express';
import {
  createCustomerStory,
  deleteCustomerStory,
  getCustomerStory,
  listCustomerStories,
  updateCustomerStory,
} from '../controllers/customerStoryController.js';

const router = Router();

router.get('/', listCustomerStories);
router.get('/:idOrSlug', getCustomerStory);
router.post('/', createCustomerStory);
router.patch('/:id', updateCustomerStory);
router.delete('/:id', deleteCustomerStory);

export default router;
