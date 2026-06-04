import * as gradeService from '../services/gradeService.js';
import { requireFields } from '../utils/validation.js';

export async function index(req, res, next) {
  try {
    res.json(await gradeService.listGrades(req.params.courseId, req.user.uid));
  } catch (error) {
    next(error);
  }
}

export async function store(req, res, next) {
  try {
    requireFields(req.body, ['courseId', 'studentId', 'gradeItemId', 'score']);
    res.json(await gradeService.upsertGrade(req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function summary(req, res, next) {
  try {
    res.json(await gradeService.getGradeSummary(req.params.courseId, req.user.uid));
  } catch (error) {
    next(error);
  }
}
