import * as gradeItemService from '../services/gradeItemService.js';
import { requireFields } from '../utils/validation.js';

export async function index(req, res, next) {
  try {
    res.json(await gradeItemService.listGradeItems(req.params.courseId, req.user.uid));
  } catch (error) {
    next(error);
  }
}

export async function store(req, res, next) {
  try {
    requireFields(req.body, ['title', 'weight', 'maxScore']);
    res.status(201).json(await gradeItemService.createGradeItem(req.params.courseId, req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    requireFields(req.body, ['title', 'weight', 'maxScore']);
    res.json(await gradeItemService.updateGradeItem(req.params.id, req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function destroy(req, res, next) {
  try {
    await gradeItemService.deleteGradeItem(req.params.id, req.user.uid);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
