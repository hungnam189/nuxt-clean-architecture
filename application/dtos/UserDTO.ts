/**
 * User DTO (Data Transfer Object)
 * 
 * DTOs được sử dụng để transfer data giữa các layers.
 * Chúng khác với entities ở chỗ:
 * - DTOs không chứa business logic
 * - DTOs có thể có structure khác với entities
 * - DTOs phục vụ cho presentation layer
 */

export interface UserDTO {
    id: string;
    name: string;
    email: string;
    createdAt: string; // ISO string for JSON serialization
    updatedAt: string;
}

export interface CreateUserDTO {
    name: string;
    email: string;
}

export interface UpdateUserDTO {
    name?: string;
    email?: string;
}
