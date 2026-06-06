import { Router } from 'express';
import * as orderController from '../controllers/orderController';

const router = Router();

router.get('/', orderController.list);
router.get('/create', orderController.showCreate);
router.post('/create', orderController.create);
router.get('/:id', orderController.detail);
router.post('/:id/status', orderController.updateStatus);
router.post('/:id/delete', orderController.remove);

export default router;
