import { Router } from 'express';
import { getRaces, getRace, getSeasons } from '../controllers/racesController.js';

const router = Router();

router.get('/seasons', getSeasons);
router.get('/', getRaces);
router.get('/:id', getRace);

export default router;
