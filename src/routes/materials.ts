import { Router } from 'express';
import * as materialController from '../controllers/materialController';

const router = Router();

router.get('/', materialController.list);
router.get('/upload', materialController.showUpload);
router.post('/upload', materialController.upload.single('file'), materialController.uploadMaterial);
router.post('/:id/delete', materialController.remove);

export default router;
