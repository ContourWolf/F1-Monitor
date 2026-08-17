import { Router } from 'express';
import { getTeams, getTeam } from '../controllers/teamsController.js';

const router = Router();

router.get('/', getTeams);
router.get('/:id', getTeam);

export default router;
