# Infrastructure Repositories

## Mục đích

Repository implementations cung cấp **concrete implementation** cho repository interfaces được định nghĩa trong domain layer.

## Dependency Inversion

```
Domain Layer (Interface)  ←  Infrastructure Layer (Implementation)
     IUserRepository      ←      InMemoryUserRepository
                          ←      ApiUserRepository
                          ←      DatabaseUserRepository
```

Domain layer định nghĩa "what" (interface), Infrastructure layer implement "how" (concrete implementation).

## Multiple Implementations

Bạn có thể có nhiều implementations cho cùng một interface:

- **InMemoryUserRepository**: For testing/demo
- **ApiUserRepository**: Fetch data từ REST API
- **DatabaseUserRepository**: Direct database access
- **CachedUserRepository**: Với caching layer

## Ví dụ

Xem [InMemoryUserRepository.ts](./InMemoryUserRepository.ts) để tham khảo implementation.

## Switching Implementations

Nhờ Dependency Inversion, bạn có thể dễ dàng switch giữa các implementations mà không cần thay đổi domain logic:

```typescript
// Development
const userRepo = new InMemoryUserRepository();

// Production
const userRepo = new ApiUserRepository();

// Both work the same way!
const userService = new UserService(userRepo);
```
