import express from 'express';
import { generateReport, getReports } from '../controllers/reportController.js';

const router = express.Router();

router.post('/', generateReport);
router.get('/history', getReports);

export default router;