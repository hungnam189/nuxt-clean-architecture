import type { BackgroundJob, JobStatus } from '../entities/BackgroundJob';

export interface IJobRepository {
    add(job: BackgroundJob): Promise<BackgroundJob>;
    getById(id: string): Promise<BackgroundJob | null>;
    update(job: BackgroundJob): Promise<void>;

    // Worker Methods
    getNextJob(projectName: string): Promise<BackgroundJob | null>;

    // Dashboard Methods
    getAll(projectName?: string): Promise<BackgroundJob[]>;
    getStats(projectName?: string): Promise<{
        queued: number;
        processing: number;
        succeeded: number;
        failed: number;
    }>;
}
