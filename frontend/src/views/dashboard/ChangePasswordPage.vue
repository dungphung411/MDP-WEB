<template>
  <div class="page">
    <div class="page-header">
      <div class="page-header-icon icon-purple">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="11" width="18" height="11" rx="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>
      <div>
        <h1 class="page-title">Change Password</h1>
        <p class="page-sub">Update your account security credentials</p>
      </div>
    </div>

    <div class="form-card">
      <form class="form" @submit.prevent="onSubmit">

        <!-- Current password -->
        <div class="field">
          <label class="label">Current Password</label>
          <div class="input-group">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input
              v-model="current"
              :type="showCurrent ? 'text' : 'password'"
              class="input"
              placeholder="Enter current password"
              required
            />
            <button type="button" class="eye-btn" @click="showCurrent = !showCurrent">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <g v-if="!showCurrent">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </g>
                <g v-else>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </g>
              </svg>
            </button>
          </div>
        </div>

        <!-- New password -->
        <div class="field">
          <label class="label">New Password</label>
          <div class="input-group">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <input
              v-model="newPass"
              :type="showNew ? 'text' : 'password'"
              class="input"
              placeholder="Enter new password"
              required
            />
            <button type="button" class="eye-btn" @click="showNew = !showNew">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <g v-if="!showNew">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </g>
                <g v-else>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </g>
              </svg>
            </button>
          </div>

          <!-- Strength meter -->
          <div v-if="newPass" class="strength-area">
            <div class="strength-bars">
              <div
                v-for="i in 4"
                :key="i"
                class="strength-bar"
                :class="{ active: strength.score >= i, [`lvl-${strength.score}`]: strength.score >= i }"
              />
            </div>
            <span class="strength-label" :class="`lvl-${strength.score}`">{{ strength.label }}</span>
          </div>

          <!-- Requirements -->
          <ul class="reqs" v-if="newPass">
            <li v-for="r in reqs" :key="r.text" :class="{ met: r.met }">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline v-if="r.met" points="20,6 9,17 4,12"/>
                <circle v-else cx="12" cy="12" r="8"/>
              </svg>
              {{ r.text }}
            </li>
          </ul>
        </div>

        <!-- Confirm password -->
        <div class="field">
          <label class="label">Confirm New Password</label>
          <div class="input-group" :class="{ error: confirmMismatch }">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
            <input
              v-model="confirm"
              :type="showConfirm ? 'text' : 'password'"
              class="input"
              placeholder="Re-enter new password"
              required
            />
            <button type="button" class="eye-btn" @click="showConfirm = !showConfirm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <g v-if="!showConfirm">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </g>
                <g v-else>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </g>
              </svg>
            </button>
          </div>
          <p v-if="confirmMismatch" class="err-msg">Passwords do not match</p>
        </div>

        <p v-if="successMsg" class="success-msg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20,6 9,17 4,12"/>
          </svg>
          {{ successMsg }}
        </p>

        <button class="submit-btn" type="submit" :disabled="!canSubmit">
          Update Password
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const current = ref('');
const newPass = ref('');
const confirm = ref('');
const showCurrent = ref(false);
const showNew = ref(false);
const showConfirm = ref(false);
const successMsg = ref('');

const reqs = computed(() => [
  { text: 'At least 8 characters', met: newPass.value.length >= 8 },
  { text: 'One uppercase letter', met: /[A-Z]/.test(newPass.value) },
  { text: 'One number', met: /\d/.test(newPass.value) },
  { text: 'One special character', met: /[^A-Za-z0-9]/.test(newPass.value) }
]);

const strength = computed(() => {
  const s = reqs.value.filter(r => r.met).length;
  if (s <= 1) return { score: 1, label: 'Weak' };
  if (s === 2) return { score: 2, label: 'Fair' };
  if (s === 3) return { score: 3, label: 'Good' };
  return { score: 4, label: 'Strong' };
});

const confirmMismatch = computed(() => confirm.value !== '' && newPass.value !== confirm.value);
const canSubmit = computed(() =>
  current.value !== '' && newPass.value !== '' && confirm.value !== '' &&
  !confirmMismatch.value && strength.value.score >= 2
);

function onSubmit() {
  successMsg.value = 'Password updated successfully! (UI demo)';
  current.value = '';
  newPass.value = '';
  confirm.value = '';
  setTimeout(() => (successMsg.value = ''), 4000);
}
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; max-width: 560px; }

.page-header { display: flex; align-items: center; gap: 14px; }
.page-header-icon {
  width: 46px; height: 46px; border-radius: 13px;
  background: rgba(139,92,246,0.12); border: 1px solid rgba(139,92,246,0.25);
  display: flex; align-items: center; justify-content: center; color: #a78bfa;
}

.page-title { margin: 0; font-size: 22px; font-weight: 700; color: #e2e8f0; }
.page-sub { margin: 2px 0 0; font-size: 13px; color: #64748b; }

.form-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 28px;
}

.form { display: flex; flex-direction: column; gap: 22px; }
.field { display: flex; flex-direction: column; gap: 8px; }
.label { font-size: 13px; font-weight: 600; color: #94a3b8; }

.input-group {
  display: flex; align-items: center;
  background: rgba(0,0,0,0.2);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 11px;
  overflow: hidden;
  transition: border-color 0.15s;
}
.input-group:focus-within { border-color: rgba(139,92,246,0.5); }
.input-group.error { border-color: rgba(239,68,68,0.5); }

.input-icon { padding: 0 10px 0 14px; color: #64748b; flex-shrink: 0; }

.input {
  flex: 1; padding: 12px 8px;
  background: transparent; border: none; outline: none;
  color: #e2e8f0; font-size: 14px;
}
.input::placeholder { color: #475569; }

.eye-btn {
  padding: 0 12px; background: transparent; border: none;
  cursor: pointer; color: #64748b;
  display: flex; align-items: center;
  transition: color 0.15s;
}
.eye-btn:hover { color: #94a3b8; }

/* Strength */
.strength-area { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
.strength-bars { display: flex; gap: 4px; flex: 1; }
.strength-bar {
  height: 4px; flex: 1; border-radius: 99px;
  background: rgba(255,255,255,0.08);
  transition: background 0.3s;
}
.strength-bar.active.lvl-1 { background: #ef4444; }
.strength-bar.active.lvl-2 { background: #f59e0b; }
.strength-bar.active.lvl-3 { background: #3b82f6; }
.strength-bar.active.lvl-4 { background: #34d399; }

.strength-label { font-size: 12px; font-weight: 600; min-width: 48px; text-align: right; }
.strength-label.lvl-1 { color: #ef4444; }
.strength-label.lvl-2 { color: #f59e0b; }
.strength-label.lvl-3 { color: #3b82f6; }
.strength-label.lvl-4 { color: #34d399; }

.reqs {
  margin: 6px 0 0; padding: 0; list-style: none;
  display: flex; flex-direction: column; gap: 5px;
}
.reqs li {
  display: flex; align-items: center; gap: 7px;
  font-size: 12px; color: #64748b; transition: color 0.2s;
}
.reqs li.met { color: #34d399; }

.err-msg { margin: 4px 0 0; font-size: 12px; color: #f87171; }

.success-msg {
  display: flex; align-items: center; gap: 8px;
  padding: 12px 16px; border-radius: 10px;
  background: rgba(52,211,153,0.1); border: 1px solid rgba(52,211,153,0.25);
  color: #34d399; font-size: 14px; font-weight: 500;
}

.submit-btn {
  padding: 12px 24px; border: none; border-radius: 11px;
  background: linear-gradient(135deg, #7c3aed, #3b82f6);
  color: white; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: opacity 0.15s, transform 0.1s;
  align-self: flex-start;
}
.submit-btn:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
.submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }
</style>
