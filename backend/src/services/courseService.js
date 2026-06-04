import { db, FieldValue } from '../firebase/admin.js';
import { httpError } from '../utils/httpError.js';

const courses = db.collection('courses');

export async function assertCourseOwner(courseId, teacherId) {
  const snapshot = await courses.doc(courseId).get();

  if (!snapshot.exists) {
    throw httpError(404, 'Course not found');
  }

  const course = snapshot.data();
  if (course.teacherId !== teacherId) {
    throw httpError(403, 'You do not have access to this course');
  }

  return { id: snapshot.id, ...course };
}

export async function listCourses(teacherId) {
  const snapshot = await courses.where('teacherId', '==', teacherId).get();
  return snapshot.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => String(b.createdAt?.toDate?.() || '').localeCompare(String(a.createdAt?.toDate?.() || '')));
}

export async function createCourse(teacherId, payload) {
  const data = {
    name: payload.name,
    semester: payload.semester,
    className: payload.className,
    teacherId,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  };

  const doc = await courses.add(data);
  return { id: doc.id, ...data };
}

export async function updateCourse(courseId, teacherId, payload) {
  await assertCourseOwner(courseId, teacherId);

  const data = {
    name: payload.name,
    semester: payload.semester,
    className: payload.className,
    updatedAt: FieldValue.serverTimestamp()
  };

  await courses.doc(courseId).update(data);
  return { id: courseId, ...data };
}

export async function deleteCourse(courseId, teacherId) {
  await assertCourseOwner(courseId, teacherId);
  await courses.doc(courseId).delete();
}
