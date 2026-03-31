<template>
  <div class="app">
    <!-- Global header — only shown outside /dashboard -->
    <header v-if="showGlobalHeader" class="header">
      <div class="brand">WEB-MDP</div>
      <div class="actions">
        <button v-if="auth.user" class="link-button" @click="goDashboard">Dashboard</button>
        <button v-if="auth.user" class="link-button" @click="doLogout">Logout</button>
        <button v-else class="link-button" @click="goLogin">Login</button>
      </div>
    </header>

    <main :class="showGlobalHeader ? 'content' : 'content-full'">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from './stores/auth';

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

// Hide the global header when inside /dashboard — DashboardLayout has its own
const showGlobalHeader = computed(() => !route.path.startsWith('/dashboard'));

function goLogin() {
  router.push({ name: 'login' });
}

function goDashboard() {
  router.push({ name: 'dashboard-profile' });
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
/* Full page for dashboard — no padding, no max-width */
.content-full {
  padding: 0;
}
</style>
