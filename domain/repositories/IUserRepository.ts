import type { User } from '../entities/User';

/**
 * User Repository Interface
 * 
 * Định nghĩa contract cho việc truy xuất và lưu trữ User entities.
 * Interface này thuộc domain layer nhưng sẽ được implement ở infrastructure layer.
 * 
 * Đây là ví dụ của Dependency Inversion Principle:
 * - Domain layer định nghĩa interface (abstraction)
 * - Infrastructure layer implement interface (concrete implementation)
 */
export interface IUserRepository {
    /**
     * Lấy user theo ID
     */
    findById(id: string): Promise<User | null>;

    /**
     * Lấy user theo email
     */
    findByEmail(email: string): Promise<User | null>;

    /**
     * Lấy tất cả users
     */
    findAll(): Promise<User[]>;

    /**
     * Tạo user mới
     */
    create(user: User): Promise<User>;

    /**
     * Cập nhật user
     */
    update(id: string, user: Partial<User>): Promise<User>;

    /**
     * Xóa user
     */
    delete(id: string): Promise<boolean>;
}
