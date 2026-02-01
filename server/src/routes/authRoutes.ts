import { Router } from 'express';
import { login, syncUser } from '../controllers/authController';

const router = Router();

router.post('/login', login);
router.post('/sync', syncUser);

export default router;
