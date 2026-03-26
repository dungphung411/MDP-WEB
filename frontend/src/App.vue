<template>
  <div class="app">
    <header class="header">
      <div class="brand">WEB-MDP</div>
      <div class="actions">
        <button v-if="auth.user" class="link-button" @click="goProfile">Profile</button>
        <button v-if="auth.user" class="link-button" @click="doLogout">Logout</button>
        <button v-else class="link-button" @click="goLogin">Login</button>
      </div>
    </header>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';

const router = useRouter();
const auth = useAuthStore();

function goLogin() {
  router.push({ name: 'login' });
}

function goProfile() {
  router.push({ name: 'profile' });
}

async function doLogout() {
  await auth.logout();
  router.push({ name: 'login' });
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: #0b1020;
  color: #e8eefc;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.brand {
  font-weight: 700;
}
.actions {
  display: flex;
  gap: 12px;
}
.link-button {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: inherit;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
}
.content {
  max-width: 520px;
  margin: 24px auto;
  padding: 0 16px;
}
</style>

