import type { User } from '../../domain/entities/User';
import type { IUserRepository } from '../../domain/repositories/IUserRepository';

/**
 * In-Memory User Repository
 * 
 * Implementation của IUserRepository sử dụng in-memory storage.
 * Trong production, đây sẽ được thay thế bằng implementation thực tế
 * (API client, database, etc.)
 * 
 * Đây là concrete implementation của repository interface từ domain layer.
 */
export class InMemoryUserRepository implements IUserRepository {
    private users: Map<string, User> = new Map();

    async findById(id: string): Promise<User | null> {
        const user = this.users.get(id);
        return user || null;
    }

    async findByEmail(email: string): Promise<User | null> {
        const users = Array.from(this.users.values());
        const user = users.find(u => u.email === email);
        return user || null;
    }

    async findAll(): Promise<User[]> {
        return Array.from(this.users.values());
    }

    async create(user: User): Promise<User> {
        this.users.set(user.id, user);
        return user;
    }

    async update(id: string, userData: Partial<User>): Promise<User> {
        const existingUser = this.users.get(id);

        if (!existingUser) {
            throw new Error('User not found');
        }

        const updatedUser: User = {
            ...existingUser,
            ...userData,
            id: existingUser.id, // Ensure ID doesn't change
            updatedAt: new Date(),
        };

        this.users.set(id, updatedUser);
        return updatedUser;
    }

    async delete(id: string): Promise<boolean> {
        return this.users.delete(id);
    }

    /**
     * Helper method để seed initial data (for demo purposes)
     */
    seed(users: User[]): void {
        users.forEach(user => {
            this.users.set(user.id, user);
        });
    }
}
