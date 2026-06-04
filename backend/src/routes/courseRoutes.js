import { Router } from 'express';
import * as courseController from '../controllers/courseController.js';
import * as studentController from '../controllers/studentController.js';
import * as gradeItemController from '../controllers/gradeItemController.js';
import * as gradeController from '../controllers/gradeController.js';

const router = Router();

router.get('/', courseController.index);
router.post('/', courseController.store);
router.get('/:id', courseController.show);
router.put('/:id', courseController.update);
router.delete('/:id', courseController.destroy);

router.get('/:courseId/students', studentController.index);
router.post('/:courseId/students', studentController.store);
router.get('/:courseId/grade-items', gradeItemController.index);
router.post('/:courseId/grade-items', gradeItemController.store);
router.get('/:courseId/grades', gradeController.index);
router.get('/:courseId/grade-summary', gradeController.summary);

export default router;
