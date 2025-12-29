// import { v4 as uuidv4 } from 'uuid'; // Removed dependency
import type { IJobRepository } from '../../domain/repositories/IJobRepository';
import type { BackgroundJob } from '../../domain/entities/BackgroundJob';

// Polyfill for uuid if not available (since we might not have the package installed in this specific env)
function generateId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export class BackgroundJobClient {
    constructor(private repository: IJobRepository) { }

    /**
     * Enqueue a job to be processed in the background
     * @param projectName The project context for this job
     * @param info Object containing .type (string) and .data (any)
     */
    async enqueue(projectName: string, type: string, data: any): Promise<string> {
        const job: BackgroundJob = {
            id: generateId(),
            type,
            data,
            status: 'Queued',
            projectName,
            retries: 0,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        await this.repository.add(job);
        console.log(`[BackgroundJobClient] Enqueued job ${job.id} of type ${type} for project ${projectName}`);
        return job.id;
    }
}
