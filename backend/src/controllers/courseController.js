import * as courseService from '../services/courseService.js';
import { requireFields } from '../utils/validation.js';

export async function index(req, res, next) {
  try {
    res.json(await courseService.listCourses(req.user.uid));
  } catch (error) {
    next(error);
  }
}

export async function show(req, res, next) {
  try {
    res.json(await courseService.assertCourseOwner(req.params.id, req.user.uid));
  } catch (error) {
    next(error);
  }
}

export async function store(req, res, next) {
  try {
    requireFields(req.body, ['name', 'semester', 'className']);
    res.status(201).json(await courseService.createCourse(req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    requireFields(req.body, ['name', 'semester', 'className']);
    res.json(await courseService.updateCourse(req.params.id, req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function destroy(req, res, next) {
  try {
    await courseService.deleteCourse(req.params.id, req.user.uid);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
