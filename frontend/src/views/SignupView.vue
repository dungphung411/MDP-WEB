<template>
  <div class="card">
    <h2>Sign up</h2>

    <form class="form" @submit.prevent="onSubmit">
      <label class="label">Email</label>
      <input v-model="email" type="email" class="input" autocomplete="email" required />

      <label class="label">Name (optional)</label>
      <input v-model="name" type="text" class="input" autocomplete="name" />

      <label class="label">Password</label>
      <input
        v-model="password"
        type="password"
        class="input"
        autocomplete="new-password"
        required
      />

      <label class="checkbox">
        <input v-model="rememberMe" type="checkbox" />
        Remember me
      </label>

      <button class="button" type="submit" :disabled="auth.loading">
        {{ auth.loading ? 'Creating...' : 'Create account' }}
      </button>

      <p v-if="error" class="error">{{ error }}</p>
    </form>

    <div class="links">
      <a class="link" @click="goTo('login')">I already have an account</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

const email = ref('');
const name = ref('');
const password = ref('');
const rememberMe = ref(true);

const error = computed(() => auth.error || (route.query.error ? String(route.query.error) : ''));

watch(
  () => route.query.error,
  () => {
    auth.error = null;
  }
);

function goTo(name: string) {
  router.push({ name });
}

async function onSubmit() {
  auth.error = null;
  await auth.signup({
    email: email.value,
    password: password.value,
    name: name.value || undefined,
    rememberMe: rememberMe.value
  });
  router.push({ name: 'profile' });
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
.checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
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
.links {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
}
.link {
  cursor: pointer;
  color: #9dc1ff;
  text-decoration: underline;
}
</style>

