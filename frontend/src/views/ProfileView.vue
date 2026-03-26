<template>
  <div class="card">
    <h2>Profile</h2>

    <div v-if="auth.user" class="box">
      <p><strong>Email:</strong> {{ auth.user.email }}</p>
      <p><strong>Name:</strong> {{ auth.user.name }}</p>
      <p><strong>Role:</strong> {{ auth.user.role }}</p>
      <p class="muted"><strong>User ID:</strong> {{ auth.user._id }}</p>
      <p v-if="auth.user.role === 'admin'" class="admin-note">
        Admin dashboard enabled (local first account bootstrap).
      </p>
    </div>

    <div v-else class="box">
      <p>Loading...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();

onMounted(async () => {
  if (!auth.user) {
    await auth.fetchMe();
  }
});
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 18px;
}
.box {
  padding: 10px 0;
}
.muted {
  opacity: 0.8;
}

.admin-note {
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(47, 124, 246, 0.15);
  border: 1px solid rgba(47, 124, 246, 0.35);
}
</style>

