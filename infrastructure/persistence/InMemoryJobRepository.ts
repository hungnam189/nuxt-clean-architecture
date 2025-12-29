import type { IJobRepository } from '../../domain/repositories/IJobRepository';
import type { BackgroundJob } from '../../domain/entities/BackgroundJob';

export class InMemoryJobRepository implements IJobRepository {
    private jobs: BackgroundJob[] = [];

    async add(job: BackgroundJob): Promise<BackgroundJob> {
        this.jobs.push(job);
        return job;
    }

    async getById(id: string): Promise<BackgroundJob | null> {
        return this.jobs.find(j => j.id === id) || null;
    }

    async update(job: BackgroundJob): Promise<void> {
        const index = this.jobs.findIndex(j => j.id === job.id);
        if (index !== -1) {
            this.jobs[index] = job;
        }
    }

    async getNextJob(projectName: string): Promise<BackgroundJob | null> {
        // Find oldest 'Queued' job for this project
        // Or 'Processing' that timed out (not implementing timeout for simplicity yet)
        // Or 'Failed' that needs retry? (Usually retry logic puts it back to Queued)

        return this.jobs
            .filter(j => j.status === 'Queued' && j.projectName === projectName)
            .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())[0] || null;
    }

    async getAll(projectName?: string): Promise<BackgroundJob[]> {
        if (projectName) {
            return this.jobs.filter(j => j.projectName === projectName).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        }
        return this.jobs.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    async getStats(projectName?: string): Promise<{ queued: number; processing: number; succeeded: number; failed: number }> {
        const targetJobs = projectName ? this.jobs.filter(j => j.projectName === projectName) : this.jobs;

        return {
            queued: targetJobs.filter(j => j.status === 'Queued').length,
            processing: targetJobs.filter(j => j.status === 'Processing').length,
            succeeded: targetJobs.filter(j => j.status === 'Succeeded').length,
            failed: targetJobs.filter(j => j.status === 'Failed').length,
        };
    }
}
