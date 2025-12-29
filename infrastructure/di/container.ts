import { UserService } from '../../application/services/UserService';
import { InMemoryUserRepository } from '../../infrastructure/repositories/InMemoryUserRepository';
import { UserFactory } from '../../domain/entities/User';
import { InMemoryJobRepository } from '../persistence/InMemoryJobRepository';
import { BackgroundJobClient } from '../jobs/BackgroundJobClient';
import { JobService } from '../../application/services/JobService';
import { JobRegistry } from '../jobs/JobRegistry';
import { JobWorker } from '../jobs/JobWorker';

/**
 * Dependency Injection Container
 */

// User System
const userRepository = new InMemoryUserRepository();
userRepository.seed([
    UserFactory.create({
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
    }),
    UserFactory.create({
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        createdAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02'),
    }),
]);
export const userService = new UserService(userRepository);

// Job System
const jobRepository = new InMemoryJobRepository();
const backgroundJobClient = new BackgroundJobClient(jobRepository);
export const jobService = new JobService(jobRepository, backgroundJobClient);

// Register Sample Job Handlers
JobRegistry.register('SendEmail', async (data) => {
    console.log(`📧 Sending email to ${data.to}: ${data.subject}`);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate work
    if (Math.random() > 0.7) throw new Error("Random SMTP Failure!");
    console.log(`✅ Email sent to ${data.to}`);
});

JobRegistry.register('GenerateReport', async (data) => {
    console.log(`📊 Generating report: ${data.reportType}`);
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log(`✅ Report generated`);
});

// Start Workers (Simulating 2 projects on shared DB)
const mainWorker = new JobWorker(jobRepository, 'DemoProject');
mainWorker.start();

const otherWorker = new JobWorker(jobRepository, 'OtherProject');
otherWorker.start();


/**
 * Export container
 */
export const container = {
    userService,
    userRepository,
    jobService,
    jobRepository
};
