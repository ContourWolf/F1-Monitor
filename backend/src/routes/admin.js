import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  login,
  addRaceResults,
  updateRaceStatus,
  createRace,
  updateDriver,
  addChampionship,
  getAdminRaces,
} from '../controllers/adminController.js';

const router = Router();

router.post('/login', login);

// All routes below require JWT
router.use(authMiddleware);

router.get('/races', getAdminRaces);
router.post('/races/:id/results', addRaceResults);
router.put('/races/:id/status', updateRaceStatus);
router.post('/races', createRace);
router.put('/drivers/:id', updateDriver);
router.post('/history', addChampionship);

export default router;
