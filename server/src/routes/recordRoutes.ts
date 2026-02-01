import { Router } from 'express';
import { searchRecords, getRecordById, aiSearchRecords, uploadSearch } from '../controllers/recordController';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = Router();

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../../uploads/temp');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
});

const upload = multer({ storage: storage });

router.post('/ai-search', aiSearchRecords);
router.post('/upload-search', upload.single('file'), uploadSearch);

router.get('/', searchRecords);
router.get('/:id', getRecordById);

export default router;
