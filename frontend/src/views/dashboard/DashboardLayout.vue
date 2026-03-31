<template>
  <div class="dashboard" :class="{ 'sidebar-collapsed': collapsed, 'sidebar-mobile-open': mobileOpen }">
    <!-- Overlay for mobile -->
    <div class="overlay" @click="mobileOpen = false" />

    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo-area">
          <div class="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
              <polygon points="12,7 17,10 17,14 12,17 7,14 7,10" fill="currentColor" opacity="0.4" />
            </svg>
          </div>
          <span class="logo-text">WEB-MDP</span>
        </div>
        <button class="collapse-btn" @click="collapsed = !collapsed" title="Toggle sidebar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path v-if="!collapsed" d="M15 18l-6-6 6-6" />
            <path v-else d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <nav class="nav">
        <template v-for="item in navItems" :key="item.name">
          <!-- External Link -->
          <a
            v-if="item.external"
            :href="item.path"
            target="_blank"
            class="nav-item"
            :title="collapsed ? item.label : ''"
          >
            <span class="nav-icon" v-html="item.icon" />
            <span class="nav-label">{{ item.label }}</span>
            <span class="nav-external-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15,3 21,3 21,9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </span>
          </a>

          <!-- Internal Route -->
          <router-link
            v-else
            :to="item.path"
            class="nav-item"
            active-class="nav-item--active"
            :title="collapsed ? item.label : ''"
          >
            <span class="nav-icon" v-html="item.icon" />
            <span class="nav-label">{{ item.label }}</span>
            <span v-if="!collapsed && (item as any).badge" class="nav-badge">{{ (item as any).badge }}</span>
          </router-link>
        </template>
      </nav>

      <div class="sidebar-footer">
        <div class="user-info">
          <div class="avatar">{{ avatarInitial }}</div>
          <div class="user-meta">
            <span class="user-name">{{ auth.user?.name || 'User' }}</span>
            <span class="user-role">{{ auth.user?.role }}</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main area -->
    <div class="main">
      <!-- Header -->
      <header class="topbar">
        <button class="hamburger" @click="mobileOpen = !mobileOpen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div class="topbar-title">
          <span class="page-title">{{ currentPageTitle }}</span>
        </div>

        <div class="topbar-actions">
          <div class="status-dot" title="Connected" />
          <button class="topbar-btn" @click="doLogout" title="Logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Content -->
      <main class="content">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" :key="$route.path" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

const collapsed = ref(false);
const mobileOpen = ref(false);

const navItems = [
  {
    name: 'profile',
    label: 'Profile',
    path: '/dashboard/profile',
    external: false,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`
  },
  {
    name: 'change-password',
    label: 'Change Password',
    path: '/dashboard/change-password',
    external: false,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
  },
  {
    name: 'weather',
    label: 'Weather',
    path: '/dashboard/weather',
    external: false,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/></svg>`
  },
  {
    name: 'monitor',
    label: 'Monitor',
    path: '/dashboard/monitor',
    external: false,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polyline points="7,12 10,9 13,11 16,8"/></svg>`
  },
  {
    name: 'facebook',
    label: 'Facebook',
    path: '/dashboard/facebook',
    external: false,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`
  },
  {
    name: 'csc-jsc',
    label: 'CSC-JSC',
    path: 'http://localhost:4000/api/links/csc-jsc',
    external: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
  }
];

const currentPageTitle = computed(() => {
  const matched = navItems.find(item => route.path.startsWith(item.path));
  return matched?.label ?? 'Dashboard';
});

const avatarInitial = computed(() => {
  const name = auth.user?.name || auth.user?.email || 'U';
  return name.charAt(0).toUpperCase();
});

async function doLogout() {
  await auth.logout();
  router.push({ name: 'login' });
}
</script>

<style scoped>
/* ─── Design tokens ─────────────────────────────────────── */
.dashboard {
  --sidebar-w: 240px;
  --sidebar-w-collapsed: 68px;
  --bg-sidebar: #0d1117;
  --bg-main: #0f1623;
  --bg-topbar: rgba(15, 22, 35, 0.92);
  --accent: #3b82f6;
  --accent-glow: rgba(59, 130, 246, 0.18);
  --accent-mint: #34d399;
  --text-primary: #e2e8f0;
  --text-muted: #64748b;
  --text-dim: #94a3b8;
  --border: rgba(255,255,255,0.06);
  --border-hover: rgba(59,130,246,0.35);
  --nav-hover-bg: rgba(59,130,246,0.08);
  --nav-active-bg: rgba(59,130,246,0.15);
  --nav-active-border: #3b82f6;
  --topbar-h: 60px;
  --radius: 12px;
  --transition: 0.22s cubic-bezier(0.4, 0, 0.2, 1);

  display: flex;
  min-height: 100vh;
  background: var(--bg-main);
  color: var(--text-primary);
  font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
}

/* ─── Overlay (mobile) ───────────────────────────────────── */
.overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  z-index: 40;
  backdrop-filter: blur(2px);
}

/* ─── Sidebar ────────────────────────────────────────────── */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: var(--sidebar-w);
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  z-index: 50;
  overflow: hidden;
  transition: width var(--transition);
}

.sidebar-collapsed .sidebar {
  width: var(--sidebar-w-collapsed);
}

/* ─── Sidebar header ─────────────────────────────────────── */
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  height: var(--topbar-h);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
}

.logo-icon {
  width: 34px;
  height: 34px;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  box-shadow: 0 0 16px rgba(59,130,246,0.35);
}

.logo-text {
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  transition: opacity var(--transition), width var(--transition);
}

.sidebar-collapsed .logo-text {
  opacity: 0;
  width: 0;
}

.collapse-btn {
  width: 28px;
  height: 28px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.04);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-muted);
  flex-shrink: 0;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.collapse-btn:hover {
  background: var(--nav-hover-bg);
  border-color: var(--border-hover);
  color: var(--accent);
}

/* ─── Nav items ──────────────────────────────────────────── */
.nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav::-webkit-scrollbar { width: 4px; }
.nav::-webkit-scrollbar-track { background: transparent; }
.nav::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  text-decoration: none;
  color: var(--text-dim);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition: background var(--transition), color var(--transition), padding var(--transition);
  border: 1px solid transparent;
  position: relative;
}

.nav-item:hover {
  background: var(--nav-hover-bg);
  color: var(--text-primary);
  border-color: var(--border-hover);
}

.nav-item--active {
  background: var(--nav-active-bg);
  color: var(--accent);
  border-color: rgba(59,130,246,0.25);
}

.nav-item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 20%;
  height: 60%;
  width: 3px;
  background: var(--accent);
  border-radius: 0 3px 3px 0;
}

.nav-icon {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  width: 20px;
  justify-content: center;
}

.nav-label {
  overflow: hidden;
  transition: opacity var(--transition), width var(--transition);
}

.sidebar-collapsed .nav-label {
  opacity: 0;
  width: 0;
  overflow: hidden;
}

.sidebar-collapsed .nav-item {
  padding: 10px;
  justify-content: center;
}

.nav-badge {
  margin-left: auto;
  background: var(--accent);
  color: white;
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 99px;
}

.nav-external-icon {
  margin-left: auto;
  opacity: 0.4;
  display: flex;
  align-items: center;
  transition: opacity 0.2s;
}
.nav-item:hover .nav-external-icon {
  opacity: 1;
}

/* ─── Sidebar footer ─────────────────────────────────────── */
.sidebar-footer {
  padding: 12px 8px;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 10px;
  overflow: hidden;
}

.avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: white;
  flex-shrink: 0;
}

.user-meta {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: opacity var(--transition);
}

.sidebar-collapsed .user-meta {
  opacity: 0;
  width: 0;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 11px;
  color: var(--accent-mint);
  text-transform: capitalize;
  white-space: nowrap;
}

/* ─── Main area ──────────────────────────────────────────── */
.main {
  flex: 1;
  min-width: 0;
  margin-left: var(--sidebar-w);
  transition: margin-left var(--transition);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.sidebar-collapsed .main {
  margin-left: var(--sidebar-w-collapsed);
}

/* ─── Topbar ─────────────────────────────────────────────── */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  height: var(--topbar-h);
  background: var(--bg-topbar);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 16px;
}

.hamburger {
  display: none;
  width: 36px;
  height: 36px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.04);
  border-radius: 9px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-dim);
}

.topbar-title {
  flex: 1;
}

.page-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-mint);
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.6);
  animation: pulse 2.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 8px rgba(52, 211, 153, 0.6); }
  50% { opacity: 0.6; box-shadow: 0 0 4px rgba(52, 211, 153, 0.3); }
}

.topbar-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.04);
  border-radius: 9px;
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.topbar-btn:hover {
  background: rgba(239, 68, 68, 0.12);
  border-color: rgba(239, 68, 68, 0.35);
  color: #f87171;
}

/* ─── Content ────────────────────────────────────────────── */
.content {
  flex: 1;
  padding: 28px;
  min-height: 0;
}

/* ─── Transitions ────────────────────────────────────────── */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* ─── Responsive ─────────────────────────────────────────── */
@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform var(--transition), width var(--transition);
  }

  .sidebar-mobile-open .sidebar {
    transform: translateX(0);
    width: var(--sidebar-w);
  }

  .sidebar-mobile-open .overlay {
    display: block;
  }

  .main {
    margin-left: 0 !important;
  }

  .hamburger {
    display: flex;
  }

  .content {
    padding: 16px;
  }

  .sidebar-collapsed .logo-text,
  .sidebar-collapsed .nav-label,
  .sidebar-collapsed .user-meta {
    opacity: 1;
    width: auto;
  }

  .sidebar-collapsed .nav-item {
    padding: 10px 12px;
    justify-content: flex-start;
  }
}
</style>
