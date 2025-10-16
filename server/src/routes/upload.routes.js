import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { requireAuth } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, '../../uploads');
const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, uploadDir);
  },
  filename: function (_req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext).replace(/[^a-z0-9-_]+/gi, '_');
    cb(null, `${Date.now()}_${name}${ext}`);
  },
});

const upload = multer({ storage });

const router = Router();

router.post('/certificate-template', requireAuth, upload.single('file'), (req, res) => {
  // Return relative path to use as certTemplateImagePath on Event
  const relPath = `/uploads/${path.basename(req.file.path)}`;
  res.json({ path: relPath });
});

export default router;
