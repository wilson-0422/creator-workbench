import { Router } from 'express';
import * as scriptController from '../controllers/scriptController';

const router = Router();

router.get('/', scriptController.list);
router.get('/create', scriptController.showCreate);
router.post('/create', scriptController.create);
router.get('/:id/edit', scriptController.showEdit);
router.post('/:id/edit', scriptController.update);
router.get('/:id', scriptController.detail);
router.post('/:id/delete', scriptController.remove);

export default router;
