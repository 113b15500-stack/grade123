<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../services/api';

const route = useRoute();
const course = ref(null);

onMounted(async () => {
  course.value = await api.get(`/courses/${route.params.id}`);
});
</script>

<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Course Detail</p>
        <h1>{{ course?.name || '課程詳細頁' }}</h1>
        <p v-if="course" class="muted">{{ course.semester }} · {{ course.className }}</p>
      </div>
      <RouterLink class="small-button" to="/courses">返回課程列表</RouterLink>
    </div>

    <div class="action-grid">
      <RouterLink :to="`/courses/${route.params.id}/students`">學生名單管理</RouterLink>
      <RouterLink :to="`/courses/${route.params.id}/grade-items`">評分項目管理</RouterLink>
      <RouterLink :to="`/courses/${route.params.id}/grades`">成績輸入</RouterLink>
      <RouterLink :to="`/courses/${route.params.id}/summary`">成績總表與統計</RouterLink>
    </div>
  </section>
</template>
