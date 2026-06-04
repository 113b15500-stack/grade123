import { db, FieldValue } from '../firebase/admin.js';
import { assertCourseOwner } from './courseService.js';
import { httpError } from '../utils/httpError.js';

const students = db.collection('students');

export async function assertStudentOwner(studentId, teacherId) {
  const snapshot = await students.doc(studentId).get();

  if (!snapshot.exists) {
    throw httpError(404, 'Student not found');
  }

  const student = snapshot.data();
  await assertCourseOwner(student.courseId, teacherId);
  return { id: snapshot.id, ...student };
}

export async function listStudents(courseId, teacherId) {
  await assertCourseOwner(courseId, teacherId);
  const snapshot = await students.where('courseId', '==', courseId).get();
  return snapshot.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => a.studentNo.localeCompare(b.studentNo));
}

export async function createStudent(courseId, teacherId, payload) {
  await assertCourseOwner(courseId, teacherId);

  const data = {
    courseId,
    studentNo: payload.studentNo,
    name: payload.name,
    className: payload.className,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  };

  const doc = await students.add(data);
  return { id: doc.id, ...data };
}

export async function updateStudent(studentId, teacherId, payload) {
  await assertStudentOwner(studentId, teacherId);

  const data = {
    studentNo: payload.studentNo,
    name: payload.name,
    className: payload.className,
    updatedAt: FieldValue.serverTimestamp()
  };

  await students.doc(studentId).update(data);
  return { id: studentId, ...data };
}

export async function deleteStudent(studentId, teacherId) {
  await assertStudentOwner(studentId, teacherId);
  await students.doc(studentId).delete();
}
