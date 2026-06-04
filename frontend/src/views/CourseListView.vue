<script setup>
import { onMounted, ref } from 'vue';
import { api } from '../services/api';

const courses = ref([]);
const error = ref('');
const loading = ref(false);

async function loadCourses() {
  loading.value = true;
  error.value = '';
  try {
    courses.value = await api.get('/courses');
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function removeCourse(course) {
  if (!confirm(`確定刪除「${course.name}」？`)) return;
  await api.delete(`/courses/${course.id}`);
  await loadCourses();
}

onMounted(loadCourses);
</script>

<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Courses</p>
        <h1>課程管理</h1>
      </div>
      <RouterLink class="button" to="/courses/new">新增課程</RouterLink>
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="loading">讀取中...</p>

    <div v-if="!loading" class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>課程名稱</th>
            <th>學期</th>
            <th>班級</th>
            <th class="actions">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="course in courses" :key="course.id">
            <td><RouterLink :to="`/courses/${course.id}`">{{ course.name }}</RouterLink></td>
            <td>{{ course.semester }}</td>
            <td>{{ course.className }}</td>
            <td class="actions">
              <RouterLink class="small-button" :to="`/courses/${course.id}/edit`">編輯</RouterLink>
              <button class="danger" type="button" @click="removeCourse(course)">刪除</button>
            </td>
          </tr>
          <tr v-if="courses.length === 0">
            <td colspan="4" class="empty">尚未建立課程</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
