<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '../stores/authStore';

const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function submit() {
  error.value = '';
  loading.value = true;

  try {
    await login(email.value, password.value);
    router.push('/');
  } catch (err) {
    error.value = '登入失敗，請確認 Email 與密碼是否正確。';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="login-page">
    <form class="login-panel" @submit.prevent="submit">
      <h1>教師個人成績管理系統</h1>
      <p>請使用 Firebase Authentication 建立的教師帳號登入。</p>

      <label>
        Email
        <input v-model="email" type="email" autocomplete="email" required />
      </label>

      <label>
        密碼
        <input v-model="password" type="password" autocomplete="current-password" required />
      </label>

      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? '登入中...' : '登入' }}</button>
    </form>
  </section>
</template>
