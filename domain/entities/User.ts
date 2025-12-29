/**
 * Domain Entity: User
 * 
 * Đại diện cho một User entity trong domain layer.
 * Entity này chứa business logic thuần túy, không phụ thuộc vào framework hay infrastructure.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User Factory - Tạo User entity với validation
 */
export class UserFactory {
  static create(data: Partial<User>): User {
    if (!data.email || !this.isValidEmail(data.email)) {
      throw new Error('Invalid email address');
    }

    if (!data.name || data.name.trim().length === 0) {
      throw new Error('Name is required');
    }

    return {
      id: data.id || this.generateId(),
      name: data.name,
      email: data.email,
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
  }

  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private static generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
