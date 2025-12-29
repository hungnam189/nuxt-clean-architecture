import type { User } from '../entities/User';
import { UserFactory } from '../entities/User';
import type { IUserRepository } from '../repositories/IUserRepository';

/**
 * Create User Use Case
 * 
 * Use case cho việc tạo user mới với business validation.
 */
export class CreateUserUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(data: { name: string; email: string }): Promise<User> {
        // Business rule: Check if email already exists
        const existingUser = await this.userRepository.findByEmail(data.email);

        if (existingUser) {
            throw new Error('Email already exists');
        }

        // Create user entity using factory (includes validation)
        const user = UserFactory.create({
            name: data.name,
            email: data.email,
        });

        // Persist user
        const createdUser = await this.userRepository.create(user);

        return createdUser;
    }
}
