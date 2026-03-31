<template>
  <div class="page">
    <div class="page-header">
      <div class="page-header-icon icon-blue">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      </div>
      <div>
        <h1 class="page-title">Facebook</h1>
        <p class="page-sub">Social media overview & quick links</p>
      </div>
    </div>

    <!-- Profile preview card -->
    <div class="fb-profile-card">
      <div class="fb-cover" />
      <div class="fb-card-body">
        <div class="fb-avatar-wrap">
          <div class="fb-avatar">{{ avatarInitial }}</div>
        </div>
        <div class="fb-info">
          <div class="fb-name">{{ auth.user?.name || 'Your Name' }}</div>
          <div class="fb-handle">@{{ slug }}</div>
          <div class="fb-bio">Developer · Ho Chi Minh City · Joined 2024</div>
        </div>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener"
          class="fb-open-btn"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15,3 21,3 21,9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Open Facebook
        </a>
      </div>
    </div>

    <!-- Stats row -->
    <div class="fb-stats">
      <div class="fb-stat" v-for="s in fbStats" :key="s.label">
        <div class="fb-stat-val">{{ s.value }}</div>
        <div class="fb-stat-label">{{ s.label }}</div>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="section-title">Quick Actions</div>
    <div class="actions-grid">
      <a
        v-for="a in actions"
        :key="a.label"
        :href="a.url"
        target="_blank"
        rel="noopener"
        class="action-card"
      >
        <div class="action-icon" :style="{ background: a.color }" v-html="a.icon" />
        <div class="action-body">
          <div class="action-label">{{ a.label }}</div>
          <div class="action-desc">{{ a.desc }}</div>
        </div>
        <svg class="action-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
    </div>

    <!-- Recent posts placeholder -->
    <div class="section-title">Recent Activity</div>
    <div class="posts-list">
      <div class="post-card" v-for="p in posts" :key="p.id">
        <div class="post-avatar">{{ p.initials }}</div>
        <div class="post-body">
          <div class="post-meta">
            <span class="post-name">{{ p.name }}</span>
            <span class="post-time">{{ p.time }}</span>
          </div>
          <div class="post-text">{{ p.text }}</div>
          <div class="post-actions">
            <button class="post-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
              </svg>
              {{ p.likes }}
            </button>
            <button class="post-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              {{ p.comments }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAuthStore } from '../../stores/auth';

const auth = useAuthStore();

const avatarInitial = computed(() => {
  return (auth.user?.name || auth.user?.email || 'U').charAt(0).toUpperCase();
});

const slug = computed(() => {
  return (auth.user?.name || 'yourname').toLowerCase().replace(/\s+/g, '.');
});

const fbStats = [
  { value: '248', label: 'Friends' },
  { value: '1.2K', label: 'Followers' },
  { value: '87', label: 'Posts' },
  { value: '4.8K', label: 'Reactions' }
];

const actions = [
  {
    label: 'View Profile',
    desc: 'Open your public Facebook profile',
    url: 'https://facebook.com',
    color: 'rgba(59,130,246,0.12)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>'
  },
  {
    label: 'Messenger',
    desc: 'Open Facebook Messenger',
    url: 'https://messenger.com',
    color: 'rgba(139,92,246,0.12)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  },
  {
    label: 'Marketplace',
    desc: 'Browse Facebook Marketplace',
    url: 'https://facebook.com/marketplace',
    color: 'rgba(52,211,153,0.12)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
  },
  {
    label: 'Groups',
    desc: 'View your Facebook groups',
    url: 'https://facebook.com/groups',
    color: 'rgba(245,158,11,0.12)',
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
  }
];

const posts = [
  { id: 1, name: 'Nguyen Van A', initials: 'NA', time: '2 hours ago', text: 'Just shipped a new feature! 🚀 The dashboard is looking amazing with dark mode.', likes: 24, comments: 5 },
  { id: 2, name: 'Tran Thi B', initials: 'TB', time: '5 hours ago', text: 'Anyone else using Vue 3 + Pinia? It\'s been such a great DX compared to Vuex.', likes: 47, comments: 12 },
  { id: 3, name: 'Le Van C', initials: 'LC', time: 'Yesterday', text: 'Vietnam tech community is growing fast! Excited to be part of this journey. 🇻🇳', likes: 103, comments: 18 }
];
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }

.page-header { display: flex; align-items: center; gap: 14px; }
.page-header-icon {
  width: 46px; height: 46px; border-radius: 13px;
  background: rgba(29,78,216,0.15); border: 1px solid rgba(59,130,246,0.3);
  display: flex; align-items: center; justify-content: center; color: #60a5fa;
}
.page-title { margin: 0; font-size: 22px; font-weight: 700; color: #e2e8f0; }
.page-sub { margin: 2px 0 0; font-size: 13px; color: #64748b; }

/* Profile card */
.fb-profile-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 18px;
  overflow: hidden;
}

.fb-cover {
  height: 100px;
  background: linear-gradient(135deg, #1d4ed8 0%, #4f46e5 40%, #7c3aed 100%);
  position: relative;
}

.fb-card-body {
  padding: 0 24px 24px;
  display: flex;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.fb-avatar-wrap {
  margin-top: -32px;
}

.fb-avatar {
  width: 72px; height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border: 3px solid #0f1623;
  display: flex; align-items: center; justify-content: center;
  font-size: 28px; font-weight: 700; color: white;
}

.fb-info { flex: 1; padding-top: 10px; }
.fb-name { font-size: 18px; font-weight: 700; color: #e2e8f0; }
.fb-handle { font-size: 13px; color: #3b82f6; margin-top: 2px; }
.fb-bio { font-size: 13px; color: #64748b; margin-top: 4px; }

.fb-open-btn {
  display: flex; align-items: center; gap: 8px;
  padding: 9px 18px;
  background: #1877f2;
  color: white; font-size: 13px; font-weight: 600;
  border-radius: 9px; text-decoration: none;
  margin-top: 12px; align-self: center;
  transition: opacity 0.15s, transform 0.1s;
}
.fb-open-btn:hover { opacity: 0.88; transform: translateY(-1px); }

/* Stats */
.fb-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.fb-stat {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
}
.fb-stat-val { font-size: 22px; font-weight: 700; color: #e2e8f0; }
.fb-stat-label { font-size: 12px; color: #64748b; margin-top: 4px; }

/* Section title */
.section-title {
  font-size: 13px; font-weight: 600;
  color: #64748b; text-transform: uppercase; letter-spacing: 0.07em;
}

/* Actions grid */
.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}
.action-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 13px;
  padding: 16px;
  display: flex; align-items: center; gap: 14px;
  text-decoration: none;
  transition: background 0.15s, border-color 0.15s, transform 0.1s;
}
.action-card:hover {
  background: rgba(255,255,255,0.06);
  border-color: rgba(59,130,246,0.25);
  transform: translateY(-2px);
}
.action-icon {
  width: 40px; height: 40px;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.action-body { flex: 1; }
.action-label { font-size: 14px; font-weight: 600; color: #e2e8f0; }
.action-desc { font-size: 12px; color: #64748b; margin-top: 2px; }
.action-arrow { color: #475569; flex-shrink: 0; }

/* Posts */
.posts-list { display: flex; flex-direction: column; gap: 12px; }
.post-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px;
  padding: 18px;
  display: flex; gap: 14px;
}
.post-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 14px; color: white;
  flex-shrink: 0;
}
.post-body { flex: 1; }
.post-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.post-name { font-size: 14px; font-weight: 600; color: #e2e8f0; }
.post-time { font-size: 12px; color: #475569; }
.post-text { font-size: 14px; color: #94a3b8; line-height: 1.6; }
.post-actions { display: flex; gap: 12px; margin-top: 12px; }
.post-btn {
  display: flex; align-items: center; gap: 5px;
  padding: 5px 12px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 7px;
  color: #64748b; font-size: 13px;
  cursor: pointer; transition: color 0.15s, border-color 0.15s;
}
.post-btn:hover { color: #3b82f6; border-color: rgba(59,130,246,0.3); }

@media (max-width: 600px) {
  .fb-stats { grid-template-columns: repeat(2, 1fr); }
  .fb-card-body { flex-direction: column; align-items: flex-start; }
}
</style>
