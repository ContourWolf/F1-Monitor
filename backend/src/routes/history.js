import { Router } from 'express';
import { getHistoryByYear, getAllChampionships } from '../controllers/historyController.js';

const router = Router();

router.get('/all', getAllChampionships);
router.get('/', getHistoryByYear);

export default router;
