# Dependency Injection

## Mục đích

DI Container quản lý việc tạo và wire up các dependencies trong application. Đây là nơi tất cả các layers được kết nối với nhau.

## Container Pattern

[container.ts](./container.ts) tạo và export các service instances:

```typescript
// Create implementations
const userRepository = new InMemoryUserRepository();

// Wire up dependencies
const userService = new UserService(userRepository);

// Export for use in app
export const container = { userService };
```

## Benefits

1. **Single Source of Truth**: Tất cả dependencies được tạo ở một nơi
2. **Easy Testing**: Dễ dàng swap implementations cho testing
3. **Loose Coupling**: Components không biết về concrete implementations
4. **Configuration**: Dễ dàng configure cho different environments

## Usage in Nuxt

```typescript
// In composables or components
import { container } from '~/infrastructure/di/container';

const users = await container.userService.getAllUsers();
```

## Advanced: Multiple Environments

```typescript
// Development
const userRepo = new InMemoryUserRepository();

// Production
const userRepo = new ApiUserRepository(process.env.API_URL);

export const container = {
  userService: new UserService(userRepo)
};
```
