<template>
  <div class="page">
    <div class="page-header">
      <div class="page-header-icon icon-green">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="2" y="3" width="20" height="14" rx="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
          <polyline points="7,12 10,9 13,11 16,8"/>
        </svg>
      </div>
      <div>
        <h1 class="page-title">System Monitor</h1>
        <p class="page-sub">Real-time system health overview</p>
      </div>
    </div>

    <!-- KPI row -->
    <div class="kpi-grid">
      <div class="kpi-card" v-for="k in kpis" :key="k.label">
        <div class="kpi-top">
          <span class="kpi-label">{{ k.label }}</span>
          <span class="kpi-badge" :class="k.status">{{ k.statusLabel }}</span>
        </div>
        <div class="kpi-val">{{ k.value }}</div>
        <div class="kpi-bar-wrap">
          <div class="kpi-bar-track">
            <div class="kpi-bar-fill" :style="{ width: k.pct + '%' }" :class="k.status" />
          </div>
          <span class="kpi-pct">{{ k.pct }}%</span>
        </div>
      </div>
    </div>

    <!-- Charts section -->
    <div class="charts-grid">
      <!-- CPU sparkline-style -->
      <div class="chart-card">
        <div class="chart-header">
          <div class="chart-title">CPU Usage (24h)</div>
          <div class="chart-live">
            <span class="live-dot" />LIVE
          </div>
        </div>
        <div class="sparkline">
          <svg width="100%" height="80" viewBox="0 0 400 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path :d="cpuAreaPath" fill="url(#cpuGrad)"/>
            <path :d="cpuLinePath" fill="none" stroke="#3b82f6" stroke-width="2"/>
          </svg>
        </div>
        <div class="chart-labels">
          <span>24h ago</span><span>12h ago</span><span>Now</span>
        </div>
      </div>

      <!-- Memory -->
      <div class="chart-card">
        <div class="chart-header">
          <div class="chart-title">Memory Usage (24h)</div>
        </div>
        <div class="sparkline">
          <svg width="100%" height="80" viewBox="0 0 400 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path :d="memAreaPath" fill="url(#memGrad)"/>
            <path :d="memLinePath" fill="none" stroke="#8b5cf6" stroke-width="2"/>
          </svg>
        </div>
        <div class="chart-labels">
          <span>24h ago</span><span>12h ago</span><span>Now</span>
        </div>
      </div>
    </div>

    <!-- Process table -->
    <div class="proc-card">
      <div class="proc-header">
        <div class="chart-title">Top Processes</div>
        <span class="proc-count">{{ processes.length }} running</span>
      </div>
      <table class="proc-table">
        <thead>
          <tr>
            <th>Process</th>
            <th>PID</th>
            <th>CPU</th>
            <th>Memory</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in processes" :key="p.pid">
            <td class="proc-name">
              <span class="proc-dot" :class="p.status" />
              {{ p.name }}
            </td>
            <td class="mono">{{ p.pid }}</td>
            <td>
              <div class="inline-bar">
                <div class="inline-fill cpu" :style="{ width: p.cpu + '%' }" />
                <span>{{ p.cpu }}%</span>
              </div>
            </td>
            <td>{{ p.mem }}</td>
            <td><span class="badge" :class="p.status">{{ p.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const kpis = [
  { label: 'CPU', value: '42%', pct: 42, status: 'ok', statusLabel: 'Normal' },
  { label: 'Memory', value: '6.1 / 16 GB', pct: 38, status: 'ok', statusLabel: 'Normal' },
  { label: 'Disk', value: '312 / 512 GB', pct: 61, status: 'warn', statusLabel: 'Moderate' },
  { label: 'Network', value: '124 Mbps', pct: 22, status: 'ok', statusLabel: 'Normal' }
];

const processes = [
  { name: 'node', pid: 4821, cpu: 14, mem: '210 MB', status: 'running' },
  { name: 'mongodb', pid: 1034, cpu: 8, mem: '512 MB', status: 'running' },
  { name: 'nginx', pid: 882, cpu: 2, mem: '48 MB', status: 'running' },
  { name: 'redis-server', pid: 1105, cpu: 1, mem: '32 MB', status: 'running' },
  { name: 'build-worker', pid: 7712, cpu: 22, mem: '380 MB', status: 'running' }
];

// Generate SVG paths from sample data
function makePaths(pts: number[]) {
  const W = 400, H = 80, pad = 4;
  const min = Math.min(...pts), max = Math.max(...pts) + 5;
  const xs = pts.map((_, i) => (i / (pts.length - 1)) * W);
  const ys = pts.map(v => H - pad - ((v - min) / (max - min)) * (H - pad * 2));
  const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ');
  const area = line + ` L${W},${H} L0,${H} Z`;
  return { line, area };
}

const cpuData = [30, 42, 38, 55, 48, 36, 44, 50, 42, 38, 46, 52, 48, 42, 44];
const memData = [34, 35, 37, 38, 36, 38, 40, 39, 38, 39, 38, 40, 39, 38, 38];

const cpuLinePath = computed(() => makePaths(cpuData).line);
const cpuAreaPath = computed(() => makePaths(cpuData).area);
const memLinePath = computed(() => makePaths(memData).line);
const memAreaPath = computed(() => makePaths(memData).area);
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }
.page-header { display: flex; align-items: center; gap: 14px; }
.page-header-icon {
  width: 46px; height: 46px; border-radius: 13px;
  background: rgba(52,211,153,0.12); border: 1px solid rgba(52,211,153,0.25);
  display: flex; align-items: center; justify-content: center; color: #34d399;
}
.page-title { margin: 0; font-size: 22px; font-weight: 700; color: #e2e8f0; }
.page-sub { margin: 2px 0 0; font-size: 13px; color: #64748b; }

/* KPI */
.kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.kpi-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: 18px;
  display: flex; flex-direction: column; gap: 10px;
}
.kpi-top { display: flex; justify-content: space-between; align-items: center; }
.kpi-label { font-size: 13px; color: #64748b; font-weight: 600; }
.kpi-badge { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 99px; }
.kpi-badge.ok { background: rgba(52,211,153,0.12); color: #34d399; }
.kpi-badge.warn { background: rgba(245,158,11,0.12); color: #fbbf24; }
.kpi-badge.crit { background: rgba(239,68,68,0.12); color: #f87171; }

.kpi-val { font-size: 22px; font-weight: 700; color: #e2e8f0; }
.kpi-bar-wrap { display: flex; align-items: center; gap: 8px; }
.kpi-bar-track { flex: 1; height: 6px; background: rgba(255,255,255,0.06); border-radius: 99px; overflow: hidden; }
.kpi-bar-fill { height: 100%; border-radius: 99px; transition: width 0.6s; }
.kpi-bar-fill.ok { background: #34d399; }
.kpi-bar-fill.warn { background: #fbbf24; }
.kpi-bar-fill.crit { background: #f87171; }
.kpi-pct { font-size: 12px; color: #64748b; min-width: 32px; text-align: right; }

/* Charts */
.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 640px) { .charts-grid { grid-template-columns: 1fr; } }

.chart-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: 18px;
}
.chart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.chart-title { font-size: 14px; font-weight: 600; color: #e2e8f0; }
.chart-live { display: flex; align-items: center; gap: 6px; font-size: 11px; color: #34d399; font-weight: 600; }
.live-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #34d399; animation: pulse 2s infinite;
}
@keyframes pulse {
  0%,100% { opacity:1 } 50% { opacity:0.4 }
}
.sparkline { width: 100%; }
.chart-labels {
  display: flex; justify-content: space-between;
  font-size: 11px; color: #475569; margin-top: 6px;
}

/* Processes */
.proc-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: 20px;
}
.proc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.proc-count { font-size: 12px; color: #64748b; }

.proc-table { width: 100%; border-collapse: collapse; }
.proc-table th {
  text-align: left; font-size: 11px; font-weight: 600;
  color: #475569; text-transform: uppercase; letter-spacing: 0.06em;
  padding: 0 10px 10px; border-bottom: 1px solid rgba(255,255,255,0.06);
}
.proc-table td {
  font-size: 13px; color: #94a3b8;
  padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.04);
}
.proc-table tr:last-child td { border-bottom: none; }

.proc-name { display: flex; align-items: center; gap: 8px; color: #e2e8f0 !important; font-weight: 500; }
.proc-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
.proc-dot.running { background: #34d399; }
.proc-dot.idle { background: #64748b; }

.mono { font-family: monospace; font-size: 12px; }

.inline-bar { display: flex; align-items: center; gap: 8px; }
.inline-fill {
  height: 4px; border-radius: 99px; min-width: 4px;
  transition: width 0.5s;
}
.inline-fill.cpu { background: #3b82f6; }

.badge { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 99px; }
.badge.running { background: rgba(52,211,153,0.12); color: #34d399; }
.badge.idle { background: rgba(100,116,139,0.12); color: #64748b; }
</style>
