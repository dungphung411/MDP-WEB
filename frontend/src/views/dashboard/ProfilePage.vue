<template>
  <div class="page">
    <!-- Page header -->
    <div class="page-header">
      <div class="page-header-icon">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
      </div>
      <div>
        <h1 class="page-title">Profile</h1>
        <p class="page-sub">Manage your personal information</p>
      </div>
    </div>

    <!-- Profile card -->
    <div class="card-grid">
      <!-- Avatar section -->
      <div class="card card-avatar">
        <div class="big-avatar">{{ avatarLetter }}</div>
        <div class="avatar-info">
          <div class="big-name">{{ auth.user?.name || '—' }}</div>
          <div class="big-role">
            <span class="role-badge" :class="auth.user?.role">{{ auth.user?.role }}</span>
          </div>
        </div>
        <p class="avatar-email">{{ auth.user?.email }}</p>
      </div>

      <!-- Details -->
      <div class="card card-details">
        <h3 class="section-title">Account Details</h3>
        <div class="detail-list">
          <div class="detail-row">
            <span class="detail-key">Full Name</span>
            <span class="detail-val">{{ auth.user?.name || '—' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-key">Email</span>
            <span class="detail-val">{{ auth.user?.email }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-key">Role</span>
            <span class="detail-val">
              <span class="role-badge" :class="auth.user?.role">{{ auth.user?.role }}</span>
            </span>
          </div>
          <div class="detail-row">
            <span class="detail-key">User ID</span>
            <span class="detail-val uid">{{ auth.user?._id }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats row -->
    <div class="stats-row">
      <div class="stat-card" v-for="s in stats" :key="s.label">
        <div class="stat-icon" :style="{ background: s.color }">
          <span v-html="s.icon" />
        </div>
        <div class="stat-body">
          <div class="stat-val">{{ s.value }}</div>
          <div class="stat-label">{{ s.label }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAuthStore } from '../../stores/auth';

const auth = useAuthStore();

const avatarLetter = computed(() => {
  const n = auth.user?.name || auth.user?.email || 'U';
  return n.charAt(0).toUpperCase();
});

const stats = [
  {
    label: 'Account Status',
    value: 'Active',
    color: 'rgba(52,211,153,0.15)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><polyline points="20,6 9,17 4,12"/></svg>'
  },
  {
    label: 'Sessions',
    value: '1',
    color: 'rgba(59,130,246,0.15)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
  },
  {
    label: 'Role',
    value: auth.user?.role ?? '—',
    color: 'rgba(139,92,246,0.15)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M12 2l9 4v6c0 5-3.5 9.7-9 11C6.5 21.7 3 17 3 12V6z"/></svg>'
  }
];
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }

.page-header {
  display: flex;
  align-items: center;
  gap: 14px;
}

.page-header-icon {
  width: 46px; height: 46px;
  border-radius: 13px;
  background: rgba(59,130,246,0.12);
  border: 1px solid rgba(59,130,246,0.25);
  display: flex; align-items: center; justify-content: center;
  color: #3b82f6;
}

.page-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #e2e8f0;
}

.page-sub {
  margin: 2px 0 0;
  font-size: 13px;
  color: #64748b;
}

/* ─── Cards ─────────────────── */
.card-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
}

@media (max-width: 640px) {
  .card-grid { grid-template-columns: 1fr; }
}

.card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 24px;
}

.card-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.big-avatar {
  width: 80px; height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  display: flex; align-items: center; justify-content: center;
  font-size: 32px; font-weight: 700; color: white;
  box-shadow: 0 8px 24px rgba(59,130,246,0.3);
}

.big-name { font-size: 17px; font-weight: 700; color: #e2e8f0; }
.avatar-email { font-size: 13px; color: #64748b; margin: 0; }

.role-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
}
.role-badge.admin {
  background: rgba(245,158,11,0.15);
  color: #fbbf24;
  border: 1px solid rgba(245,158,11,0.25);
}
.role-badge.user {
  background: rgba(59,130,246,0.15);
  color: #60a5fa;
  border: 1px solid rgba(59,130,246,0.25);
}

.section-title {
  margin: 0 0 16px;
  font-size: 15px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.detail-list { display: flex; flex-direction: column; gap: 14px; }

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.detail-row:last-child { border-bottom: none; }

.detail-key { font-size: 13px; color: #64748b; }
.detail-val { font-size: 14px; color: #e2e8f0; font-weight: 500; }
.detail-val.uid { font-family: monospace; font-size: 12px; color: #94a3b8; }

/* ─── Stats ─────────────────── */
.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.stat-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px;
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.stat-icon {
  width: 42px; height: 42px;
  border-radius: 11px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.stat-val {
  font-size: 18px;
  font-weight: 700;
  color: #e2e8f0;
  text-transform: capitalize;
}
.stat-label { font-size: 12px; color: #64748b; margin-top: 2px; }
</style>
