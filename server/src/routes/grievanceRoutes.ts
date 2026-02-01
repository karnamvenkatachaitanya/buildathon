import { Router } from 'express';
import { submitGrievance, getGrievanceById, getGrievances, updateGrievanceStatus, analyzeGrievance } from '../controllers/grievanceController';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/', upload.single('image'), submitGrievance);
router.get('/:id', getGrievanceById);
// Note: In app.ts logic, getGrievances was "/official/grievance"
// If we mount this router at "/api/grievance", clean pathing is strict.
// But "/official/grievance" suggests maybe a separate route or query params on main.
// I will separate:
// GET / -> getGrievances (filtered).
// PATCH /:id/status -> updateGrievanceStatus.

router.post('/analyze', upload.single('image'), analyzeGrievance);
router.get('/', getGrievances);
router.patch('/:id/status', updateGrievanceStatus);

export default router;
