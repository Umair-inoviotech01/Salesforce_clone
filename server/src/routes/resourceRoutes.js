import { Router } from 'express';
import {
  createResource,
  deleteResource,
  getResource,
  listResources,
  updateResource,
} from '../controllers/resourceController.js';

const router = Router();

router.get('/', listResources);
router.get('/:idOrSlug', getResource);
router.post('/', createResource);
router.patch('/:id', updateResource);
router.delete('/:id', deleteResource);

export default router;
