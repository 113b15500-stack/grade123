import { Router } from 'express';
import { getMe } from '../controllers/authController.js';

const router = Router();

router.get('/me', (req, res, next) => {
  getMe(req, res).catch(next);
});

export default router;
