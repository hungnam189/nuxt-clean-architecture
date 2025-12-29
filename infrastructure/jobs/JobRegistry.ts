type JobHandler = (data: any) => Promise<void>;

export class JobRegistry {
    private static handlers: Map<string, JobHandler> = new Map();

    static register(type: string, handler: JobHandler) {
        this.handlers.set(type, handler);
        console.log(`[JobRegistry] Registered job type: ${type}`);
    }

    static getHandler(type: string): JobHandler | undefined {
        return this.handlers.get(type);
    }
}
