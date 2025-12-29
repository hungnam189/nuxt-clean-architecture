# Infrastructure API Clients

## Mục đích

API Clients handle việc giao tiếp với external APIs và services. Chúng encapsulate HTTP requests và response handling.

## Cấu trúc

```
infrastructure/api/
├── ApiClient.ts          # Base API client
├── UserApiClient.ts      # User-specific API client
└── README.md
```

## Base API Client

[ApiClient.ts](./ApiClient.ts) cung cấp:
- Common HTTP methods (GET, POST, PUT, DELETE)
- Error handling
- Request/Response interceptors
- Type-safe responses

## Specific API Clients

Tạo specific clients cho từng domain:

```typescript
export class UserApiClient extends ApiClient {
  async getUsers() {
    return this.get<User[]>('/users');
  }
  
  async createUser(data: CreateUserDTO) {
    return this.post<User>('/users', data);
  }
}
```

## Best Practices

1. **Separation of Concerns**: Mỗi API client cho một domain
2. **Type Safety**: Sử dụng TypeScript generics
3. **Error Handling**: Consistent error handling
4. **Configuration**: Externalize base URLs và configs
