<script setup>
import { onMounted, reactive, ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '../services/api';

const route = useRoute();
const router = useRouter();
const isEdit = computed(() => Boolean(route.params.id));
const error = ref('');
const form = reactive({
  name: '',
  semester: '',
  className: ''
});

onMounted(async () => {
  if (!isEdit.value) return;
  const course = await api.get(`/courses/${route.params.id}`);
  Object.assign(form, {
    name: course.name,
    semester: course.semester,
    className: course.className
  });
});

async function submit() {
  error.value = '';
  try {
    if (isEdit.value) {
      await api.put(`/courses/${route.params.id}`, form);
      router.push(`/courses/${route.params.id}`);
    } else {
      const course = await api.post('/courses', form);
      router.push(`/courses/${course.id}`);
    }
  } catch (err) {
    error.value = err.message;
  }
}
</script>

<template>
  <section class="page narrow">
    <div class="page-header">
      <div>
        <p class="eyebrow">Course</p>
        <h1>{{ isEdit ? '編輯課程' : '新增課程' }}</h1>
      </div>
    </div>

    <form class="form-panel" @submit.prevent="submit">
      <label>
        課程名稱
        <input v-model="form.name" required placeholder="程式設計" />
      </label>
      <label>
        學期
        <input v-model="form.semester" required placeholder="114-1" />
      </label>
      <label>
        班級
        <input v-model="form.className" required placeholder="資工一A" />
      </label>
      <p v-if="error" class="error">{{ error }}</p>
      <div class="button-row">
        <button type="submit">儲存</button>
        <RouterLink class="small-button" to="/courses">返回</RouterLink>
      </div>
    </form>
  </section>
</template>
