import { db, FieldValue } from '../firebase/admin.js';
import { assertCourseOwner } from './courseService.js';
import { assertStudentOwner } from './studentService.js';
import { assertGradeItemOwner } from './gradeItemService.js';
import { httpError } from '../utils/httpError.js';

const grades = db.collection('grades');

export async function listGrades(courseId, teacherId) {
  await assertCourseOwner(courseId, teacherId);
  const snapshot = await grades.where('courseId', '==', courseId).get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function upsertGrade(teacherId, payload) {
  const { courseId, studentId, gradeItemId } = payload;
  const score = Number(payload.score);

  if (Number.isNaN(score) || score < 0) {
    throw httpError(400, 'Score must be a non-negative number');
  }

  await assertCourseOwner(courseId, teacherId);
  const student = await assertStudentOwner(studentId, teacherId);
  const item = await assertGradeItemOwner(gradeItemId, teacherId);

  if (student.courseId !== courseId || item.courseId !== courseId) {
    throw httpError(400, 'Student and grade item must belong to the same course');
  }

  if (score > Number(item.maxScore)) {
    throw httpError(400, `Score cannot exceed max score ${item.maxScore}`);
  }

  const existing = await grades
    .where('courseId', '==', courseId)
    .where('studentId', '==', studentId)
    .where('gradeItemId', '==', gradeItemId)
    .limit(1)
    .get();

  const data = {
    courseId,
    studentId,
    gradeItemId,
    score,
    updatedAt: FieldValue.serverTimestamp()
  };

  if (existing.empty) {
    const doc = await grades.add(data);
    return { id: doc.id, ...data };
  }

  const doc = existing.docs[0];
  await doc.ref.update(data);
  return { id: doc.id, ...data };
}

export async function getGradeSummary(courseId, teacherId) {
  await assertCourseOwner(courseId, teacherId);

  const [studentsSnapshot, itemsSnapshot, gradesSnapshot] = await Promise.all([
    db.collection('students').where('courseId', '==', courseId).get(),
    db.collection('gradeItems').where('courseId', '==', courseId).get(),
    grades.where('courseId', '==', courseId).get()
  ]);

  const students = studentsSnapshot.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => a.studentNo.localeCompare(b.studentNo));
  const gradeItems = itemsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  const gradeMap = new Map();

  gradesSnapshot.docs.forEach((doc) => {
    const grade = doc.data();
    gradeMap.set(`${grade.studentId}:${grade.gradeItemId}`, { id: doc.id, ...grade });
  });

  const rows = students.map((student) => {
    const scores = {};
    let total = 0;

    gradeItems.forEach((item) => {
      const grade = gradeMap.get(`${student.id}:${item.id}`);
      const score = grade?.score ?? null;
      scores[item.id] = score;

      if (score !== null && Number(item.maxScore) > 0) {
        total += (Number(score) / Number(item.maxScore)) * Number(item.weight);
      }
    });

    return {
      student,
      scores,
      total: Number(total.toFixed(2))
    };
  });

  const totals = rows.map((row) => row.total);
  const studentCount = rows.length;
  const average = studentCount ? totals.reduce((sum, total) => sum + total, 0) / studentCount : 0;

  return {
    gradeItems,
    rows,
    statistics: {
      average: Number(average.toFixed(2)),
      highest: studentCount ? Math.max(...totals) : 0,
      lowest: studentCount ? Math.min(...totals) : 0,
      studentCount
    }
  };
}
