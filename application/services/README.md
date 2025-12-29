# Application Services

## Mục đích

Application Services orchestrate use cases và handle việc convert giữa domain entities và DTOs. Chúng là **bridge** giữa presentation layer và domain layer.

## Trách nhiệm

1. **Orchestration**: Gọi các use cases phù hợp
2. **Data Transformation**: Convert entities ↔ DTOs
3. **Error Handling**: Handle và transform errors cho presentation layer
4. **Transaction Management**: Coordinate multiple use cases nếu cần

## Services vs Use Cases

| Aspect | Use Case | Service |
|--------|----------|---------|
| **Layer** | Domain | Application |
| **Purpose** | Business logic | Orchestration |
| **Input/Output** | Entities | DTOs |
| **Dependencies** | Repositories | Use Cases |

## Flow

```
Presentation Layer (Vue Components)
         ↓
Application Service (UserService)
         ↓
Domain Use Case (CreateUserUseCase)
         ↓
Domain Repository Interface (IUserRepository)
         ↓
Infrastructure Repository (UserRepository)
```

## Ví dụ

Xem [UserService.ts](./UserService.ts) để tham khảo cách implement service.

## Best Practices

- Services không chứa business logic (business logic thuộc use cases)
- Services chỉ orchestrate và transform data
- Mỗi service tương ứng với một aggregate root
- Services nhận dependencies qua constructor
