<script setup>
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../services/api';

const route = useRoute();
const students = ref([]);
const editingId = ref('');
const error = ref('');
const form = reactive({ studentNo: '', name: '', className: '' });

function resetForm() {
  editingId.value = '';
  Object.assign(form, { studentNo: '', name: '', className: '' });
}

async function loadStudents() {
  students.value = await api.get(`/courses/${route.params.id}/students`);
}

function editStudent(student) {
  editingId.value = student.id;
  Object.assign(form, {
    studentNo: student.studentNo,
    name: student.name,
    className: student.className
  });
}

async function submit() {
  error.value = '';
  try {
    if (editingId.value) {
      await api.put(`/students/${editingId.value}`, form);
    } else {
      await api.post(`/courses/${route.params.id}/students`, form);
    }
    resetForm();
    await loadStudents();
  } catch (err) {
    error.value = err.message;
  }
}

async function removeStudent(student) {
  if (!confirm(`確定刪除「${student.name}」？`)) return;
  await api.delete(`/students/${student.id}`);
  await loadStudents();
}

onMounted(loadStudents);
</script>

<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Students</p>
        <h1>學生名單管理</h1>
      </div>
      <RouterLink class="small-button" :to="`/courses/${route.params.id}`">返回課程</RouterLink>
    </div>

    <form class="inline-form" @submit.prevent="submit">
      <input v-model="form.studentNo" required placeholder="學號" />
      <input v-model="form.name" required placeholder="姓名" />
      <input v-model="form.className" required placeholder="班級" />
      <button type="submit">{{ editingId ? '更新學生' : '新增學生' }}</button>
      <button v-if="editingId" class="ghost" type="button" @click="resetForm">取消</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>學號</th>
            <th>姓名</th>
            <th>班級</th>
            <th class="actions">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in students" :key="student.id">
            <td>{{ student.studentNo }}</td>
            <td>{{ student.name }}</td>
            <td>{{ student.className }}</td>
            <td class="actions">
              <button class="small-button" type="button" @click="editStudent(student)">編輯</button>
              <button class="danger" type="button" @click="removeStudent(student)">刪除</button>
            </td>
          </tr>
          <tr v-if="students.length === 0">
            <td colspan="4" class="empty">尚未建立學生名單</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
