import { Router } from 'express';
import authRoutes from './auth';
import projectRoutes from './projects';
import scriptRoutes from './scripts';
import materialRoutes from './materials';
import storyboardRoutes from './storyboards';
import orderRoutes from './orders';
import * as dashboardController from '../controllers/dashboardController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/', (req, res) => {
  if (req.session.userId) {
    res.redirect('/dashboard');
  } else {
    res.redirect('/auth/login');
  }
});

router.use('/auth', authRoutes);
router.use('/projects', requireAuth, projectRoutes);
router.use('/scripts', requireAuth, scriptRoutes);
router.use('/materials', requireAuth, materialRoutes);
router.use('/storyboards', requireAuth, storyboardRoutes);
router.use('/orders', requireAuth, orderRoutes);
router.get('/dashboard', requireAuth, dashboardController.overview);

export default router;
