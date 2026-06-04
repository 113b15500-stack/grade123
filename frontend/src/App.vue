<script setup>
import { authStore, logout } from './stores/authStore';
import { useRouter } from 'vue-router';

const router = useRouter();

async function handleLogout() {
  await logout();
  router.push('/login');
}
</script>

<template>
  <div class="app-shell">
    <aside v-if="authStore.user" class="sidebar">
      <RouterLink class="brand" to="/">成績管理</RouterLink>
      <nav>
        <RouterLink to="/">首頁</RouterLink>
        <RouterLink to="/courses">課程管理</RouterLink>
      </nav>
      <div class="account">
        <span>{{ authStore.user.email }}</span>
        <button class="ghost" type="button" @click="handleLogout">登出</button>
      </div>
    </aside>
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>
