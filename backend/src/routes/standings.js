import { Router } from 'express';
import { getDriverStandings, getConstructorStandings, getDriverPointsHistory } from '../controllers/standingsController.js';

const router = Router();

router.get('/drivers', getDriverStandings);
router.get('/constructors', getConstructorStandings);
router.get('/drivers/history/:driverId', getDriverPointsHistory);

export default router;
