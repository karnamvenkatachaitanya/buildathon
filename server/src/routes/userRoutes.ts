import { Router } from 'express';
import { getUsers, getUserByEmail, updateUserRole } from '../controllers/userController';

const router = Router();

router.get('/', getUsers);
router.get('/email/:email', getUserByEmail);
router.patch('/:id/role', updateUserRole);

export default router;
