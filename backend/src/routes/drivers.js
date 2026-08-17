import { Router } from 'express';
import { getDrivers, getDriver, getDriverResults } from '../controllers/driversController.js';

const router = Router();

router.get('/', getDrivers);
router.get('/:id', getDriver);
router.get('/:id/results', getDriverResults);

export default router;
