import * as studentService from '../services/studentService.js';
import { requireFields } from '../utils/validation.js';

export async function index(req, res, next) {
  try {
    res.json(await studentService.listStudents(req.params.courseId, req.user.uid));
  } catch (error) {
    next(error);
  }
}

export async function store(req, res, next) {
  try {
    requireFields(req.body, ['studentNo', 'name', 'className']);
    res.status(201).json(await studentService.createStudent(req.params.courseId, req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    requireFields(req.body, ['studentNo', 'name', 'className']);
    res.json(await studentService.updateStudent(req.params.id, req.user.uid, req.body));
  } catch (error) {
    next(error);
  }
}

export async function destroy(req, res, next) {
  try {
    await studentService.deleteStudent(req.params.id, req.user.uid);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
