<template>
  <div class="card">
    <h2>Forgot password</h2>

    <form class="form" @submit.prevent="onSubmit">
      <label class="label">Email</label>
      <input v-model="email" type="email" class="input" autocomplete="email" required />

      <button class="button" type="submit" :disabled="loading">
        {{ loading ? 'Sending...' : 'Send reset link' }}
      </button>

      <p v-if="message" class="message">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
    </form>

    <div class="links">
      <a class="link" @click="goTo('login')">Back to login</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../axios';

const router = useRouter();

const email = ref('');
const loading = ref(false);
const message = ref<string | null>(null);
const error = ref<string | null>(null);

function goTo(name: string) {
  router.push({ name });
}

async function onSubmit() {
  loading.value = true;
  error.value = null;
  message.value = null;

  try {
    const resp = await api.post('/api/auth/forgot-password', { email: email.value });
    message.value = resp.data.message;
  } catch (e: any) {
    error.value = e?.response?.data?.error || 'Request failed';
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
.links {
  margin-top: 12px;
}
.link {
  cursor: pointer;
  color: #9dc1ff;
  text-decoration: underline;
}
</style>

