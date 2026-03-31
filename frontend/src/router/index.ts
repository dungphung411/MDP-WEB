import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

import LoginView from '../views/LoginView.vue';
import SignupView from '../views/SignupView.vue';
import ForgotPasswordView from '../views/ForgotPasswordView.vue';
import ResetPasswordView from '../views/ResetPasswordView.vue';
import DashboardLayout from '../views/dashboard/DashboardLayout.vue';
import ProfilePage from '../views/dashboard/ProfilePage.vue';
import ChangePasswordPage from '../views/dashboard/ChangePasswordPage.vue';
import WeatherPage from '../views/dashboard/WeatherPage.vue';
import MonitorPage from '../views/dashboard/MonitorPage.vue';
import FacebookPage from '../views/dashboard/FacebookPage.vue';

const routes = [
  { path: '/', redirect: '/dashboard' },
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
  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    redirect: '/dashboard/profile',
    children: [
      { path: 'profile', name: 'dashboard-profile', component: ProfilePage },
      { path: 'change-password', name: 'dashboard-change-password', component: ChangePasswordPage },
      { path: 'weather', name: 'dashboard-weather', component: WeatherPage },
      { path: 'monitor', name: 'dashboard-monitor', component: MonitorPage },
      { path: 'facebook', name: 'dashboard-facebook', component: FacebookPage }
    ]
  },
  // Legacy: keep /profile redirect for any old bookmarks
  { path: '/profile', redirect: '/dashboard/profile' }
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
    try {
      if (!auth.user) await auth.fetchMe();
    } catch {
      const ok = await auth.refresh();
      if (!ok || !auth.user) return { name: 'login' };
    }
  }

  // Redirect logged-in users away from auth pages
  if ((to.name === 'login' || to.name === 'signup') && auth.user) {
    return { name: 'dashboard-profile' };
  }
});
