import { Router } from 'express';
import * as projectController from '../controllers/projectController';

const router = Router();

router.get('/', projectController.list);
router.get('/create', projectController.showCreate);
router.post('/create', projectController.create);
router.get('/:id/edit', projectController.showEdit);
router.post('/:id/edit', projectController.update);
router.get('/:id', projectController.detail);
router.post('/:id/delete', projectController.remove);

export default router;
