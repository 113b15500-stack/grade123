import { db, FieldValue } from '../firebase/admin.js';
import { assertCourseOwner } from './courseService.js';
import { httpError } from '../utils/httpError.js';

const gradeItems = db.collection('gradeItems');

export async function assertGradeItemOwner(gradeItemId, teacherId) {
  const snapshot = await gradeItems.doc(gradeItemId).get();

  if (!snapshot.exists) {
    throw httpError(404, 'Grade item not found');
  }

  const item = snapshot.data();
  await assertCourseOwner(item.courseId, teacherId);
  return { id: snapshot.id, ...item };
}

export async function listGradeItems(courseId, teacherId) {
  await assertCourseOwner(courseId, teacherId);
  const snapshot = await gradeItems.where('courseId', '==', courseId).get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function createGradeItem(courseId, teacherId, payload) {
  await assertCourseOwner(courseId, teacherId);
  await assertWeightLimit(courseId, Number(payload.weight));

  const data = {
    courseId,
    title: payload.title,
    weight: Number(payload.weight),
    maxScore: Number(payload.maxScore),
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  };

  const doc = await gradeItems.add(data);
  return { id: doc.id, ...data };
}

export async function updateGradeItem(gradeItemId, teacherId, payload) {
  const current = await assertGradeItemOwner(gradeItemId, teacherId);
  await assertWeightLimit(current.courseId, Number(payload.weight), gradeItemId);

  const data = {
    title: payload.title,
    weight: Number(payload.weight),
    maxScore: Number(payload.maxScore),
    updatedAt: FieldValue.serverTimestamp()
  };

  await gradeItems.doc(gradeItemId).update(data);
  return { id: gradeItemId, ...data };
}

export async function deleteGradeItem(gradeItemId, teacherId) {
  await assertGradeItemOwner(gradeItemId, teacherId);
  await gradeItems.doc(gradeItemId).delete();
}

async function assertWeightLimit(courseId, nextWeight, ignoredItemId = null) {
  if (Number.isNaN(nextWeight) || nextWeight < 0 || nextWeight > 100) {
    throw httpError(400, 'Weight must be between 0 and 100');
  }

  const snapshot = await gradeItems.where('courseId', '==', courseId).get();
  const currentTotal = snapshot.docs.reduce((sum, doc) => {
    if (doc.id === ignoredItemId) return sum;
    return sum + Number(doc.data().weight || 0);
  }, 0);

  if (currentTotal + nextWeight > 100) {
    throw httpError(400, 'Total grade item weight cannot exceed 100');
  }
}
