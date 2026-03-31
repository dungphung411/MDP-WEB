<template>
  <div class="page">
    <div class="page-header">
      <div class="page-header-icon icon-cyan">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>
        </svg>
      </div>
      <div>
        <h1 class="page-title">Weather</h1>
        <p class="page-sub">Real-time weather overview for Vietnam cities</p>
      </div>
    </div>

    <!-- City Selector Tabs -->
    <div class="city-tabs">
      <button 
        v-for="city in cities" 
        :key="city.key"
        class="city-tab"
        :class="{ active: selectedCity === city.key }"
        @click="selectedCity = city.key"
      >
        {{ city.label }}
      </button>
    </div>

    <!-- Loading / Error states -->
    <div v-if="loading" class="state-container">
      <div class="loader"></div>
      <p>Fetching real-time weather data...</p>
    </div>

    <div v-else-if="error" class="state-container error">
      <p>{{ error }}</p>
      <button @click="fetchWeather" class="retry-btn">Retry</button>
    </div>

    <template v-else>
      <!-- Main weather card -->
      <div class="weather-hero">
        <div class="weather-bg-glow" />
        <div class="weather-left">
          <div class="weather-icon-big">{{ currentWeather.icon }}</div>
          <div class="weather-temp">{{ currentWeather.temp }}<span class="deg">°C</span></div>
          <div class="weather-desc">{{ currentWeather.desc }}</div>
          <div class="weather-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {{ currentWeather.location }}
          </div>
        </div>
        <div class="weather-right">
          <div class="weather-detail-row" v-for="d in details" :key="d.label">
            <span class="wd-icon" v-html="d.icon" />
            <div>
              <div class="wd-label">{{ d.label }}</div>
              <div class="wd-val">{{ d.value }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 5-day forecast -->
      <div class="section-title">5-Day Forecast</div>
      <div class="forecast-row">
        <div class="forecast-card" v-for="day in forecast" :key="day.day" :class="{ today: day.today }">
          <div class="fc-day">{{ day.day }}</div>
          <div class="fc-icon">{{ day.icon }}</div>
          <div class="fc-range">
            <span class="fc-high">{{ day.high }}°</span>
            <span class="fc-low">{{ day.low }}°</span>
          </div>
        </div>
      </div>

      <!-- Hourly -->
      <div class="section-title">Hourly</div>
      <div class="hourly-row">
        <div class="hourly-card" v-for="h in hourly" :key="h.time">
          <div class="h-time">{{ h.time }}</div>
          <div class="h-icon">{{ h.icon }}</div>
          <div class="h-temp">{{ h.temp }}°</div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import axios from 'axios';

const cities = [
  { key: 'hanoi', label: 'Hà Nội' },
  { key: 'hcmc', label: 'TP. HCM' },
  { key: 'danang', label: 'Đà Nẵng' },
  { key: 'haiphong', label: 'Hải Phòng' },
  { key: 'nhatrang', label: 'Nha Trang' },
];

const selectedCity = ref('hanoi');
const loading = ref(true);
const error = ref<string | null>(null);

const currentWeather = ref({
  temp: 0,
  desc: '',
  location: '',
  icon: '☁️'
});

const details = ref<any[]>([]);
const forecast = ref<any[]>([]);
const hourly = ref<any[]>([]);

async function fetchWeather() {
  loading.value = true;
  error.value = null;
  try {
    const response = await axios.get(`http://localhost:4000/api/weather?city=${selectedCity.value}`);
    const data = response.data;

    currentWeather.value = {
      temp: data.current.temp,
      desc: data.current.description,
      location: data.location,
      icon: data.current.icon
    };

    details.value = [
      {
        label: 'Humidity',
        value: `${data.current.humidity}%`,
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'
      },
      {
        label: 'Wind',
        value: `${data.current.windSpeed} km/h`,
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>'
      }
    ];

    forecast.value = data.daily;
    hourly.value = data.hourly;
  } catch (e: any) {
    error.value = 'Failed to load weather data. Please ensure backend is running.';
    console.error(e);
  } finally {
    loading.value = false;
  }
}

onMounted(fetchWeather);
watch(selectedCity, fetchWeather);
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }

.page-header { display: flex; align-items: center; gap: 14px; }
.page-header-icon {
  width: 46px; height: 46px; border-radius: 13px;
  background: rgba(6,182,212,0.12); border: 1px solid rgba(6,182,212,0.25);
  display: flex; align-items: center; justify-content: center; color: #22d3ee;
}
.page-title { margin: 0; font-size: 22px; font-weight: 700; color: #e2e8f0; }
.page-sub { margin: 2px 0 0; font-size: 13px; color: #64748b; }

/* City Tabs */
.city-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.city-tab {
  padding: 8px 16px;
  border-radius: 99px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}
.city-tab:hover {
  background: rgba(255,255,255,0.08);
  border-color: rgba(255,255,255,0.15);
}
.city-tab.active {
  background: rgba(6,182,212,0.15);
  border-color: rgba(6,182,212,0.4);
  color: #22d3ee;
}

/* Loading / Error */
.state-container {
  padding: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background: rgba(255,255,255,0.02);
  border-radius: 20px;
  color: #64748b;
  text-align: center;
}
.loader {
  width: 40px; height: 40px;
  border: 3px solid rgba(6,182,212,0.1);
  border-top-color: #22d3ee;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.retry-btn {
  padding: 8px 20px;
  background: #22d3ee;
  color: #0f172a;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

/* Hero card */
.weather-hero {
  background: linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(59,130,246,0.08) 100%);
  border: 1px solid rgba(6,182,212,0.2);
  border-radius: 20px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  position: relative;
  overflow: hidden;
}

.weather-bg-glow {
  position: absolute;
  width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%);
  top: -80px; left: -60px;
  pointer-events: none;
}

.weather-left {
  display: flex; flex-direction: column; gap: 4px;
}
.weather-icon-big { font-size: 52px; line-height: 1; }
.weather-temp { font-size: 56px; font-weight: 800; color: #e2e8f0; line-height: 1.1; }
.deg { font-size: 28px; font-weight: 400; color: #94a3b8; }
.weather-desc { font-size: 18px; color: #94a3b8; margin-top: 4px; }
.weather-location {
  display: flex; align-items: center; gap: 5px;
  font-size: 13px; color: #64748b; margin-top: 6px;
}

.weather-right {
  display: flex; flex-direction: column; gap: 18px;
  min-width: 180px;
}
.weather-detail-row { display: flex; align-items: center; gap: 12px; }
.wd-icon { display: flex; align-items: center; }
.wd-label { font-size: 11px; color: #64748b; }
.wd-val { font-size: 14px; font-weight: 600; color: #e2e8f0; }

/* Section title */
.section-title {
  margin-top: 12px;
  font-size: 13px; font-weight: 600;
  color: #64748b; text-transform: uppercase; letter-spacing: 0.07em;
}

/* Forecast */
.forecast-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}
.forecast-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px;
  padding: 16px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  transition: border-color 0.15s;
}
.forecast-card.today {
  background: rgba(6,182,212,0.08);
  border-color: rgba(6,182,212,0.25);
}
.fc-day { font-size: 12px; color: #64748b; font-weight: 600; }
.fc-icon { font-size: 28px; }
.fc-range { display: flex; gap: 8px; }
.fc-high { font-size: 14px; font-weight: 700; color: #e2e8f0; }
.fc-low { font-size: 14px; color: #64748b; }

/* Hourly */
.hourly-row {
  display: flex; gap: 10px; overflow-x: auto; padding-bottom: 4px;
}
.hourly-row::-webkit-scrollbar { height: 4px; }
.hourly-row::-webkit-scrollbar-track { background: transparent; }
.hourly-row::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }

.hourly-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  padding: 14px;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  flex-shrink: 0; min-width: 70px;
}
.h-time { font-size: 11px; color: #64748b; }
.h-icon { font-size: 22px; }
.h-temp { font-size: 14px; font-weight: 600; color: #e2e8f0; }

@media (max-width: 640px) {
  .weather-hero { flex-direction: column; }
  .forecast-row { grid-template-columns: repeat(3, 1fr); }
}
</style>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }

.page-header { display: flex; align-items: center; gap: 14px; }
.page-header-icon {
  width: 46px; height: 46px; border-radius: 13px;
  background: rgba(6,182,212,0.12); border: 1px solid rgba(6,182,212,0.25);
  display: flex; align-items: center; justify-content: center; color: #22d3ee;
}
.page-title { margin: 0; font-size: 22px; font-weight: 700; color: #e2e8f0; }
.page-sub { margin: 2px 0 0; font-size: 13px; color: #64748b; }

/* Hero card */
.weather-hero {
  background: linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(59,130,246,0.08) 100%);
  border: 1px solid rgba(6,182,212,0.2);
  border-radius: 20px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  position: relative;
  overflow: hidden;
}

.weather-bg-glow {
  position: absolute;
  width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%);
  top: -80px; left: -60px;
  pointer-events: none;
}

.weather-left {
  display: flex; flex-direction: column; gap: 4px;
}
.weather-icon-big { font-size: 52px; line-height: 1; }
.weather-temp { font-size: 56px; font-weight: 800; color: #e2e8f0; line-height: 1.1; }
.deg { font-size: 28px; font-weight: 400; color: #94a3b8; }
.weather-desc { font-size: 18px; color: #94a3b8; margin-top: 4px; }
.weather-location {
  display: flex; align-items: center; gap: 5px;
  font-size: 13px; color: #64748b; margin-top: 6px;
}

.weather-right {
  display: flex; flex-direction: column; gap: 18px;
  min-width: 180px;
}
.weather-detail-row { display: flex; align-items: center; gap: 12px; }
.wd-icon { display: flex; align-items: center; }
.wd-label { font-size: 11px; color: #64748b; }
.wd-val { font-size: 14px; font-weight: 600; color: #e2e8f0; }

/* Section title */
.section-title {
  font-size: 13px; font-weight: 600;
  color: #64748b; text-transform: uppercase; letter-spacing: 0.07em;
}

/* Forecast */
.forecast-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}
.forecast-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px;
  padding: 16px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  transition: border-color 0.15s;
}
.forecast-card.today {
  background: rgba(6,182,212,0.08);
  border-color: rgba(6,182,212,0.25);
}
.fc-day { font-size: 12px; color: #64748b; font-weight: 600; }
.fc-icon { font-size: 28px; }
.fc-range { display: flex; gap: 8px; }
.fc-high { font-size: 14px; font-weight: 700; color: #e2e8f0; }
.fc-low { font-size: 14px; color: #64748b; }

/* Hourly */
.hourly-row {
  display: flex; gap: 10px; overflow-x: auto; padding-bottom: 4px;
}
.hourly-row::-webkit-scrollbar { height: 4px; }
.hourly-row::-webkit-scrollbar-track { background: transparent; }
.hourly-row::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }

.hourly-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  padding: 14px;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  flex-shrink: 0; min-width: 70px;
}
.h-time { font-size: 11px; color: #64748b; }
.h-icon { font-size: 22px; }
.h-temp { font-size: 14px; font-weight: 600; color: #e2e8f0; }

@media (max-width: 640px) {
  .weather-hero { flex-direction: column; }
  .forecast-row { grid-template-columns: repeat(3, 1fr); }
}
</style>
