import { Router } from 'express';
import { publicController } from '../controllers/publicController';

const router = Router();

router.get('/stats', publicController.getStats);

export default router;
