<template>
  <div class="card">
    <h2>Reset password</h2>

    <form class="form" @submit.prevent="onSubmit">
      <label class="label">New password</label>
      <input
        v-model="newPassword"
        type="password"
        class="input"
        autocomplete="new-password"
        required
      />

      <button class="button" type="submit" :disabled="loading">
        {{ loading ? 'Resetting...' : 'Reset password' }}
      </button>

      <p v-if="message" class="message">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { api } from '../axios';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const token = computed(() => (typeof route.query.token === 'string' ? route.query.token : ''));
const newPassword = ref('');
const loading = ref(false);
const message = ref<string | null>(null);
const error = ref<string | null>(null);

watch(
  () => token.value,
  () => {
    message.value = null;
    error.value = null;
  }
);

async function onSubmit() {
  if (!token.value) {
    error.value = 'Missing token';
    return;
  }

  loading.value = true;
  error.value = null;
  message.value = null;

  try {
    const resp = await api.post('/api/auth/reset-password', {
      token: token.value,
      newPassword: newPassword.value
    });
    const user = resp.data.user;
    const accessToken = resp.data.accessToken;
    auth.setSession(user, accessToken);
    router.push({ name: 'profile' });
  } catch (e: any) {
    error.value = e?.response?.data?.error || 'Reset failed';
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 18px;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.label {
  font-size: 14px;
}
.input {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(0, 0, 0, 0.15);
  color: inherit;
}
.button {
  padding: 10px 12px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: #2f7cf6;
  color: #fff;
}
.error {
  margin: 6px 0 0;
  color: #ffb3b3;
}
.message {
  margin: 6px 0 0;
  color: #cfe3ff;
}
</style>

