import { defineStore } from 'pinia';
import { api } from '../axios';

export type Role = 'admin' | 'user';

export type PublicUser = {
  _id: string;
  email: string;
  name: string;
  role: Role;
};

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as PublicUser | null,
    accessToken: null as string | null,
    loading: false,
    error: null as string | null
  }),
  actions: {
    setSession(user: PublicUser | null, accessToken: string | null) {
      this.user = user;
      this.accessToken = accessToken;
    },
    async refresh() {
      this.loading = true;
      this.error = null;
      try {
        const resp = await api.post('/api/auth/refresh');
        this.setSession(resp.data.user, resp.data.accessToken);
        return true;
      } catch (err: any) {
        this.setSession(null, null);
        this.error = err?.response?.data?.error || 'Unauthorized';
        return false;
      } finally {
        this.loading = false;
      }
    },
    async login(input: { email: string; password: string; rememberMe?: boolean }) {
      this.loading = true;
      this.error = null;
      try {
        const resp = await api.post('/api/auth/login', input);
        this.setSession(resp.data.user, resp.data.accessToken);
      } catch (err: any) {
        this.error = err?.response?.data?.error || 'Login failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async signup(input: { email: string; password: string; name?: string; rememberMe?: boolean }) {
      this.loading = true;
      this.error = null;
      try {
        const resp = await api.post('/api/auth/signup', input);
        this.setSession(resp.data.user, resp.data.accessToken);
      } catch (err: any) {
        this.error = err?.response?.data?.error || 'Signup failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async logout() {
      this.loading = true;
      this.error = null;
      try {
        await api.post('/api/auth/logout');
      } finally {
        this.setSession(null, null);
        this.loading = false;
      }
    },
    async fetchMe() {
      if (!this.accessToken) return null;
      const resp = await api.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${this.accessToken}` }
      });
      this.user = resp.data.user;
      return this.user;
    }
  }
});

