import { Router } from 'express';
import * as gradeController from '../controllers/gradeController.js';

const router = Router();

router.post('/', gradeController.store);

export default router;
