<template>
  <div class="job-dashboard">
    <div class="header">
      <h2>Processing Dashboard: {{ projectName }}</h2>
      <div class="stats-row">
        <div class="stat-card" :class="{ active: filter === 'Queued' }" @click="filter = 'Queued'">
          <h3>Queued</h3>
          <span class="count">{{ stats.queued }}</span>
        </div>
        <div class="stat-card processing" :class="{ active: filter === 'Processing' }" @click="filter = 'Processing'">
          <h3>Processing</h3>
          <span class="count">{{ stats.processing }}</span>
        </div>
        <div class="stat-card succeeded" :class="{ active: filter === 'Succeeded' }" @click="filter = 'Succeeded'">
          <h3>Succeeded</h3>
          <span class="count">{{ stats.succeeded }}</span>
        </div>
        <div class="stat-card failed" :class="{ active: filter === 'Failed' }" @click="filter = 'Failed'">
          <h3>Failed</h3>
          <span class="count">{{ stats.failed }}</span>
        </div>
      </div>
    </div>

    <div class="jobs-list">
      <div v-for="job in filteredJobs" :key="job.id" class="job-item" :class="job.status.toLowerCase()">
        <div class="job-main">
          <div class="job-id">#{{ job.id.substring(0, 8) }}</div>
          <div class="job-type">{{ job.type }}</div>
        </div>
        <div class="job-details">
            <span class="job-data">{{ JSON.stringify(job.data) }}</span>
        </div>
        <div class="job-meta">
          <span class="status-badge" :class="job.status.toLowerCase()">{{ job.status }}</span>
          <span class="time">{{ new Date(job.createdAt).toLocaleTimeString() }}</span>
          <span v-if="job.retries > 0" class="retries">Retry: {{ job.retries }}</span>
        </div>
        <div v-if="job.error" class="error-msg">{{ job.error }}</div>
      </div>
       <div v-if="filteredJobs.length === 0" class="empty-list">
        No jobs found
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { container } from '../../infrastructure/di/container';
import type { BackgroundJob } from '../../domain/entities/BackgroundJob';

const props = defineProps<{
  projectName: string;
}>();

const jobs = ref<BackgroundJob[]>([]);
const stats = ref({ queued: 0, processing: 0, succeeded: 0, failed: 0 });
const filter = ref<string | null>(null);
let pollInterval: any = null;

const filteredJobs = computed(() => {
    if (!filter.value) return jobs.value;
    return jobs.value.filter(j => j.status === filter.value);
});

const fetchData = async () => {
    jobs.value = await container.jobService.getAllJobs(props.projectName);
    stats.value = await container.jobService.getStats(props.projectName);
};

onMounted(() => {
    fetchData();
    pollInterval = setInterval(fetchData, 1000); // Real-time update
});

onUnmounted(() => {
    if (pollInterval) clearInterval(pollInterval);
});
</script>

<style scoped>
.job-dashboard {
    background: #1e1e2e;
    border-radius: 12px;
    padding: 1.5rem;
    color: #cdd6f4;
}

.stat-card {
    background: #313244;
    padding: 1rem;
    border-radius: 8px;
    cursor: pointer;
    flex: 1;
    text-align: center;
    transition: all 0.2s;
    border: 1px solid transparent;
}

.stat-card:hover { transform: translateY(-2px); }
.stat-card.active { border-color: #89b4fa; background: #45475a; }

.stats-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
}

.job-item {
    background: #313244;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    border-left: 4px solid transparent;
}

.job-item.queued { border-left-color: #f9e2af; }
.job-item.processing { border-left-color: #89b4fa; }
.job-item.succeeded { border-left-color: #a6e3a1; }
.job-item.failed { border-left-color: #f38ba8; }

.job-main { display: flex; justify-content: space-between; font-weight: bold; }
.job-meta { display: flex; gap: 1rem; font-size: 0.85rem; color: #a6adc8; align-items: center; }

.status-badge {
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 0.75rem;
    text-transform: uppercase;
    font-weight: bold;
}
.status-badge.queued { background: #f9e2af; color: #1e1e2e; }
.status-badge.processing { background: #89b4fa; color: #1e1e2e; }
.status-badge.succeeded { background: #a6e3a1; color: #1e1e2e; }
.status-badge.failed { background: #f38ba8; color: #1e1e2e; }

.error-msg { color: #f38ba8; font-size: 0.85rem; margin-top: 0.5rem; }
</style>
