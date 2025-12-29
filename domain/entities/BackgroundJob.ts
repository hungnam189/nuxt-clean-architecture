export type JobStatus = 'Queued' | 'Processing' | 'Succeeded' | 'Failed';

export interface BackgroundJob {
    id: string;
    type: string;
    data: any;
    status: JobStatus;
    projectName: string;
    retries: number;
    createdAt: Date;
    updatedAt: Date;
    error?: string;
    nextExecution?: Date;
}
