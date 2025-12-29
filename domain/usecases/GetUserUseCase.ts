import type { User } from '../entities/User';
import type { IUserRepository } from '../repositories/IUserRepository';

/**
 * Get User Use Case
 * 
 * Use case chứa business logic cho việc lấy thông tin user.
 * Use case orchestrate các entities và repositories để thực hiện một business operation.
 */
export class GetUserUseCase {
    constructor(private userRepository: IUserRepository) { }

    /**
     * Lấy user theo ID
     */
    async execute(userId: string): Promise<User | null> {
        if (!userId || userId.trim().length === 0) {
            throw new Error('User ID is required');
        }

        const user = await this.userRepository.findById(userId);

        if (!user) {
            return null;
        }

        return user;
    }
}

/**
 * Get User By Email Use Case
 */
export class GetUserByEmailUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(email: string): Promise<User | null> {
        if (!email || email.trim().length === 0) {
            throw new Error('Email is required');
        }

        const user = await this.userRepository.findByEmail(email);

        return user;
    }
}

/**
 * Get All Users Use Case
 */
export class GetAllUsersUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(): Promise<User[]> {
        const users = await this.userRepository.findAll();

        // Business logic: Sort users by creation date
        return users.sort((a, b) =>
            b.createdAt.getTime() - a.createdAt.getTime()
        );
    }
}
