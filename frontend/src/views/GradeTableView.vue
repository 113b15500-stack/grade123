<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../services/api';

const route = useRoute();
const summary = ref({ gradeItems: [], rows: [], statistics: {} });
const sortByTotal = ref(false);

const rows = computed(() => {
  const data = [...summary.value.rows];
  if (!sortByTotal.value) return data;
  return data.sort((a, b) => b.total - a.total);
});

async function loadSummary() {
  summary.value = await api.get(`/courses/${route.params.id}/grade-summary`);
}

onMounted(loadSummary);
</script>

<template>
  <section class="page wide">
    <div class="page-header">
      <div>
        <p class="eyebrow">Summary</p>
        <h1>成績總表與統計</h1>
      </div>
      <div class="button-row">
        <button class="small-button" type="button" @click="sortByTotal = !sortByTotal">
          {{ sortByTotal ? '依學號排序' : '依總分排序' }}
        </button>
        <button class="small-button" type="button" @click="loadSummary">重新整理</button>
        <RouterLink class="small-button" :to="`/courses/${route.params.id}`">返回課程</RouterLink>
      </div>
    </div>

    <div class="summary-grid">
      <article>
        <span>平均分</span>
        <strong>{{ summary.statistics.average ?? 0 }}</strong>
      </article>
      <article>
        <span>最高分</span>
        <strong>{{ summary.statistics.highest ?? 0 }}</strong>
      </article>
      <article>
        <span>最低分</span>
        <strong>{{ summary.statistics.lowest ?? 0 }}</strong>
      </article>
      <article>
        <span>人數</span>
        <strong>{{ summary.statistics.studentCount ?? 0 }}</strong>
      </article>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>學號</th>
            <th>姓名</th>
            <th v-for="item in summary.gradeItems" :key="item.id">{{ item.title }}</th>
            <th>總分</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.student.id">
            <td>{{ row.student.studentNo }}</td>
            <td>{{ row.student.name }}</td>
            <td v-for="item in summary.gradeItems" :key="item.id">
              {{ row.scores[item.id] ?? '-' }}
            </td>
            <td><strong>{{ row.total }}</strong></td>
          </tr>
          <tr v-if="rows.length === 0">
            <td :colspan="3 + summary.gradeItems.length" class="empty">尚無成績資料</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
