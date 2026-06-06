import { Router } from 'express';
import * as storyboardController from '../controllers/storyboardController';

const router = Router();

router.get('/', storyboardController.list);
router.get('/create', storyboardController.showCreate);
router.post('/create', storyboardController.create);
router.get('/:id', storyboardController.detail);
router.post('/:id/delete', storyboardController.remove);

export default router;
