<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../services/api';
import { authStore } from '../stores/authStore';

const teacher = ref(null);

onMounted(async () => {
  teacher.value = await api.get('/auth/me');
});
</script>

<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Dashboard</p>
        <h1>首頁</h1>
      </div>
      <RouterLink class="button" to="/courses">管理課程</RouterLink>
    </div>

    <div class="summary-grid">
      <article>
        <span>目前登入</span>
        <strong>{{ teacher?.email || authStore.user?.email }}</strong>
      </article>
      <article>
        <span>第一版流程</span>
        <strong>課程、學生、評分、成績總表</strong>
      </article>
      <article>
        <span>資料來源</span>
        <strong>Express API + Firestore</strong>
      </article>
    </div>
  </section>
</template>
