import { Router } from 'express';
import { adminController } from '../controllers/adminController';

const router = Router();

router.get('/stats', adminController.getDashboardStats);

export default router;
