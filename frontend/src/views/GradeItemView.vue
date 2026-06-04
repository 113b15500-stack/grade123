<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../services/api';

const route = useRoute();
const gradeItems = ref([]);
const editingId = ref('');
const error = ref('');
const form = reactive({ title: '', weight: 0, maxScore: 100 });
const totalWeight = computed(() => gradeItems.value.reduce((sum, item) => sum + Number(item.weight || 0), 0));

function resetForm() {
  editingId.value = '';
  Object.assign(form, { title: '', weight: 0, maxScore: 100 });
}

async function loadItems() {
  gradeItems.value = await api.get(`/courses/${route.params.id}/grade-items`);
}

function editItem(item) {
  editingId.value = item.id;
  Object.assign(form, {
    title: item.title,
    weight: item.weight,
    maxScore: item.maxScore
  });
}

async function submit() {
  error.value = '';
  try {
    if (editingId.value) {
      await api.put(`/grade-items/${editingId.value}`, form);
    } else {
      await api.post(`/courses/${route.params.id}/grade-items`, form);
    }
    resetForm();
    await loadItems();
  } catch (err) {
    error.value = err.message;
  }
}

async function removeItem(item) {
  if (!confirm(`確定刪除「${item.title}」？`)) return;
  await api.delete(`/grade-items/${item.id}`);
  await loadItems();
}

onMounted(loadItems);
</script>

<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Grade Items</p>
        <h1>評分項目管理</h1>
      </div>
      <RouterLink class="small-button" :to="`/courses/${route.params.id}`">返回課程</RouterLink>
    </div>

    <div class="notice" :class="{ warning: totalWeight !== 100 }">
      目前權重合計：{{ totalWeight }}%
    </div>

    <form class="inline-form" @submit.prevent="submit">
      <input v-model="form.title" required placeholder="項目名稱" />
      <input v-model.number="form.weight" required type="number" min="0" max="100" placeholder="權重" />
      <input v-model.number="form.maxScore" required type="number" min="1" placeholder="滿分" />
      <button type="submit">{{ editingId ? '更新項目' : '新增項目' }}</button>
      <button v-if="editingId" class="ghost" type="button" @click="resetForm">取消</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>項目</th>
            <th>權重</th>
            <th>滿分</th>
            <th class="actions">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in gradeItems" :key="item.id">
            <td>{{ item.title }}</td>
            <td>{{ item.weight }}%</td>
            <td>{{ item.maxScore }}</td>
            <td class="actions">
              <button class="small-button" type="button" @click="editItem(item)">編輯</button>
              <button class="danger" type="button" @click="removeItem(item)">刪除</button>
            </td>
          </tr>
          <tr v-if="gradeItems.length === 0">
            <td colspan="4" class="empty">尚未建立評分項目</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
