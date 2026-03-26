import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

import LoginView from '../views/LoginView.vue';
import SignupView from '../views/SignupView.vue';
import ForgotPasswordView from '../views/ForgotPasswordView.vue';
import ResetPasswordView from '../views/ResetPasswordView.vue';
import ProfileView from '../views/ProfileView.vue';

const routes = [
  { path: '/', redirect: '/profile' },
  { path: '/login', name: 'login', component: LoginView, meta: { public: true } },
  { path: '/signup', name: 'signup', component: SignupView, meta: { public: true } },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: ForgotPasswordView,
    meta: { public: true }
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: ResetPasswordView,
    meta: { public: true }
  },
  { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach(async (to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth) {
    if (!auth.accessToken) {
      const ok = await auth.refresh();
      if (!ok || !auth.user) return { name: 'login' };
    }
    // Token exists; try to ensure user is loaded/valid.
    try {
      if (!auth.user) await auth.fetchMe();
    } catch {
      const ok = await auth.refresh();
      if (!ok || !auth.user) return { name: 'login' };
    }
  }

  if (to.name === 'login' && auth.user) return { name: 'profile' };
  if (to.name === 'signup' && auth.user) return { name: 'profile' };
});

