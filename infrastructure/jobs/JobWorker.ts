import type { IJobRepository } from '../../domain/repositories/IJobRepository';
import { JobRegistry } from './JobRegistry';

export class JobWorker {
    private isRunning = false;
    private timer: any = null;

    constructor(
        private repository: IJobRepository,
        private projectName: string,
        private pollIntervalMs: number = 2000
    ) { }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        console.log(`[JobWorker] Started worker for project: ${this.projectName}`);
        this.loop();
    }

    stop() {
        this.isRunning = false;
        if (this.timer) clearTimeout(this.timer);
        console.log(`[JobWorker] Stopped worker for project: ${this.projectName}`);
    }

    private async loop() {
        if (!this.isRunning) return;

        try {
            const job = await this.repository.getNextJob(this.projectName);

            if (job) {
                await this.processJob(job);
                // If we found a job, try to get another one immediately instead of waiting
                this.timer = setTimeout(() => this.loop(), 100);
            } else {
                // No job found, wait for interval
                this.timer = setTimeout(() => this.loop(), this.pollIntervalMs);
            }
        } catch (error) {
            console.error(`[JobWorker] Error in worker loop:`, error);
            this.timer = setTimeout(() => this.loop(), this.pollIntervalMs);
        }
    }

    private async processJob(job: any) {
        console.log(`[JobWorker] Processing job ${job.id} (${job.type})`);

        // Mark as Processing
        job.status = 'Processing';
        job.updatedAt = new Date();
        await this.repository.update(job);

        try {
            const handler = JobRegistry.getHandler(job.type);
            if (!handler) {
                throw new Error(`No handler registered for job type: ${job.type}`);
            }

            await handler(job.data);

            // Mark as Succeeded
            job.status = 'Succeeded';
            job.updatedAt = new Date();
            await this.repository.update(job);
            console.log(`[JobWorker] Job ${job.id} succeeded`);

        } catch (error: any) {
            console.error(`[JobWorker] Job ${job.id} failed:`, error);

            // Retry Logic
            if (job.retries < 3) {
                job.retries++;
                job.status = 'Queued'; // Re-queue for retry
                job.error = error.message;
                // Ideally add a delay for retry, but here we just re-queue immediately
            } else {
                job.status = 'Failed';
                job.error = error.message;
            }

            job.updatedAt = new Date();
            await this.repository.update(job);
        }
    }
}
