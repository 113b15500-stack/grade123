<script setup>
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../services/api';

const route = useRoute();
const students = ref([]);
const gradeItems = ref([]);
const scores = reactive({});
const savedMessage = ref('');
const error = ref('');

function scoreKey(studentId, itemId) {
  return `${studentId}:${itemId}`;
}

async function loadData() {
  const [studentList, itemList, gradeList] = await Promise.all([
    api.get(`/courses/${route.params.id}/students`),
    api.get(`/courses/${route.params.id}/grade-items`),
    api.get(`/courses/${route.params.id}/grades`)
  ]);

  students.value = studentList;
  gradeItems.value = itemList;
  Object.keys(scores).forEach((key) => delete scores[key]);

  gradeList.forEach((grade) => {
    scores[scoreKey(grade.studentId, grade.gradeItemId)] = grade.score;
  });
}

async function saveScore(student, item) {
  const value = scores[scoreKey(student.id, item.id)];
  if (value === '' || value === null || value === undefined) return;

  error.value = '';
  savedMessage.value = '';
  try {
    await api.post('/grades', {
      courseId: route.params.id,
      studentId: student.id,
      gradeItemId: item.id,
      score: Number(value)
    });
    savedMessage.value = '已儲存';
  } catch (err) {
    error.value = err.message;
  }
}

onMounted(loadData);
</script>

<template>
  <section class="page wide">
    <div class="page-header">
      <div>
        <p class="eyebrow">Grades</p>
        <h1>成績輸入</h1>
      </div>
      <RouterLink class="small-button" :to="`/courses/${route.params.id}`">返回課程</RouterLink>
    </div>

    <p v-if="savedMessage" class="success">{{ savedMessage }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>學號</th>
            <th>姓名</th>
            <th v-for="item in gradeItems" :key="item.id">{{ item.title }} / {{ item.maxScore }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in students" :key="student.id">
            <td>{{ student.studentNo }}</td>
            <td>{{ student.name }}</td>
            <td v-for="item in gradeItems" :key="item.id">
              <input
                v-model.number="scores[scoreKey(student.id, item.id)]"
                class="score-input"
                type="number"
                min="0"
                :max="item.maxScore"
                @change="saveScore(student, item)"
              />
            </td>
          </tr>
          <tr v-if="students.length === 0 || gradeItems.length === 0">
            <td :colspan="2 + gradeItems.length" class="empty">請先建立學生與評分項目</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
