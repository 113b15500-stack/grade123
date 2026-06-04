import { Router } from 'express';
import * as studentController from '../controllers/studentController.js';

const router = Router();

router.put('/:id', studentController.update);
router.delete('/:id', studentController.destroy);

export default router;
