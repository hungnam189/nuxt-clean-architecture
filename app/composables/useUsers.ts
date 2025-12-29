import { ref, readonly } from 'vue';
import type { UserDTO } from '../../application/dtos/UserDTO';
import { container } from '../../infrastructure/di/container';

/**
 * User Composable
 * 
 * Composable này cung cấp reactive state và methods để work với users.
 * Đây là presentation layer - nơi Vue components interact với application.
 */
export const useUsers = () => {
    const users = ref<UserDTO[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    /**
     * Fetch all users
     */
    const fetchUsers = async () => {
        loading.value = true;
        error.value = null;

        try {
            users.value = await container.userService.getAllUsers();
        } catch (e: any) {
            error.value = e.message || 'Failed to fetch users';
            console.error('Error fetching users:', e);
        } finally {
            loading.value = false;
        }
    };

    /**
     * Create new user
     */
    const createUser = async (name: string, email: string) => {
        loading.value = true;
        error.value = null;

        try {
            const newUser = await container.userService.createUser({ name, email });
            users.value = [...users.value, newUser];
            return newUser;
        } catch (e: any) {
            error.value = e.message || 'Failed to create user';
            console.error('Error creating user:', e);
            throw e;
        } finally {
            loading.value = false;
        }
    };

    return {
        users: readonly(users),
        loading: readonly(loading),
        error: readonly(error),
        fetchUsers,
        createUser,
    };
};
