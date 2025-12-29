import type { User } from '../../domain/entities/User';
import type { UserDTO, CreateUserDTO } from '../dtos/UserDTO';
import type { IUserRepository } from '../../domain/repositories/IUserRepository';
import { GetUserUseCase, GetAllUsersUseCase } from '../../domain/usecases/GetUserUseCase';
import { CreateUserUseCase } from '../../domain/usecases/CreateUserUseCase';

/**
 * User Service
 * 
 * Application service orchestrate use cases và convert giữa entities và DTOs.
 * Service layer này là bridge giữa presentation layer và domain layer.
 */
export class UserService {
    private getUserUseCase: GetUserUseCase;
    private getAllUsersUseCase: GetAllUsersUseCase;
    private createUserUseCase: CreateUserUseCase;

    constructor(userRepository: IUserRepository) {
        this.getUserUseCase = new GetUserUseCase(userRepository);
        this.getAllUsersUseCase = new GetAllUsersUseCase(userRepository);
        this.createUserUseCase = new CreateUserUseCase(userRepository);
    }

    /**
     * Lấy user theo ID và convert sang DTO
     */
    async getUserById(id: string): Promise<UserDTO | null> {
        const user = await this.getUserUseCase.execute(id);

        if (!user) {
            return null;
        }

        return this.toDTO(user);
    }

    /**
     * Lấy tất cả users và convert sang DTOs
     */
    async getAllUsers(): Promise<UserDTO[]> {
        const users = await this.getAllUsersUseCase.execute();
        return users.map((user: User) => this.toDTO(user));
    }

    /**
     * Tạo user mới
     */
    async createUser(dto: CreateUserDTO): Promise<UserDTO> {
        const user = await this.createUserUseCase.execute({
            name: dto.name,
            email: dto.email,
        });

        return this.toDTO(user);
    }

    /**
     * Convert Entity sang DTO
     */
    private toDTO(user: User): UserDTO {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt.toISOString(),
            updatedAt: user.updatedAt.toISOString(),
        };
    }
}
