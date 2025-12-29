import type { IJobRepository } from '../../domain/repositories/IJobRepository';
import type { BackgroundJobClient } from '../../infrastructure/jobs/BackgroundJobClient';

export class JobService {
    constructor(
        private repository: IJobRepository,
        private backgroundJobClient: BackgroundJobClient
    ) { }

    getAllJobs(projectName?: string) {
        return this.repository.getAll(projectName);
    }

    getStats(projectName?: string) {
        return this.repository.getStats(projectName);
    }

    enqueue(projectName: string, type: string, data: any) {
        return this.backgroundJobClient.enqueue(projectName, type, data);
    }
}
