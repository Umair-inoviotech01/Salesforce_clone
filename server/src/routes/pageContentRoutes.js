import { Router } from 'express';
import {
  deletePageContent,
  getPageContent,
  listPageContents,
  upsertPageContent,
} from '../controllers/pageContentController.js';

const router = Router();

router.get('/', listPageContents);
router.get('/:category/:slug', getPageContent);
router.post('/', upsertPageContent);
router.delete('/:id', deletePageContent);

export default router;
