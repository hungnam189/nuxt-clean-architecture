<template>
  <div class="jobs-page">
    <div class="page-header">
       <h1>Background Jobs System</h1>
       <p>Simulating Hangfire-like background tasks with support for Multiple Projects</p>
    </div>

    <div class="control-panel">
        <div class="panel">
            <h3>Enqueue Job (DemoProject)</h3>
            <div class="actions">
                <button @click="enqueueEmail" class="btn btn-primary">✉️ Send Email Job</button>
                <button @click="enqueueReport" class="btn btn-secondary">📊 Generate Report Job</button>
                 <button @click="enqueueHighVolume" class="btn btn-warning">🚀 Enqueue 10 Jobs</button>
            </div>
        </div>
        
        <div class="panel">
            <h3>Other Project (Isolation Test)</h3>
            <div class="actions">
                <button @click="enqueueOther" class="btn btn-info">Add to 'OtherProject'</button>
            </div>
        </div>
    </div>

    <div class="dashboards-grid">
        <JobDashboard projectName="DemoProject" />
        <JobDashboard projectName="OtherProject" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { container } from '../../../infrastructure/di/container';
import JobDashboard from '../../components/JobDashboard.vue';

const enqueueEmail = async () => {
    await container.jobService.enqueue('DemoProject', 'SendEmail', { 
        to: 'user@example.com', 
        subject: 'Welcome!' 
    });
};

const enqueueReport = async () => {
     await container.jobService.enqueue('DemoProject', 'GenerateReport', { 
        reportType: 'MonthlySales' 
    });
};

const enqueueHighVolume = async () => {
    for (let i = 0; i < 10; i++) {
         container.jobService.enqueue('DemoProject', 'SendEmail', { 
            to: `user${i}@example.com`, 
            subject: `Bulk Email ${i}` 
        });
    }
};

const enqueueOther = async () => {
     await container.jobService.enqueue('OtherProject', 'GenerateReport', { 
        reportType: 'IsolationTest' 
    });
};
</script>

<style scoped>
.jobs-page {
    padding: 2rem;
    max-width: 1400px;
    margin: 0 auto;
    color: white;
}

.page-header { text-align: center; margin-bottom: 3rem; }
.page-header h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }

.control-panel {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
    justify-content: center;
}

.panel {
    background: rgba(255, 255, 255, 0.1);
    padding: 1.5rem;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

.btn {
    padding: 0.75rem 1.25rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    color: white;
    transition: transform 0.1s;
}
.btn:active { transform: scale(0.95); }

.btn-primary { background: #f5576c; }
.btn-secondary { background: #89b4fa; color: #1e1e2e; }
.btn-warning { background: #f9e2af; color: #1e1e2e; }
.btn-info { background: #a6e3a1; color: #1e1e2e; }

.dashboards-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
}

@media (max-width: 1024px) {
    .dashboards-grid { grid-template-columns: 1fr; }
}
</style>
