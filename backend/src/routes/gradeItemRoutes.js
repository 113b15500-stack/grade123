import { Router } from 'express';
import * as gradeItemController from '../controllers/gradeItemController.js';

const router = Router();

router.put('/:id', gradeItemController.update);
router.delete('/:id', gradeItemController.destroy);

export default router;
