# Domain Use Cases

## Mục đích

Use Cases chứa **application-specific business logic**. Chúng orchestrate các entities và repositories để thực hiện các business operations.

## Đặc điểm

1. **Single Responsibility**: Mỗi use case thực hiện một business operation cụ thể
2. **Orchestration**: Kết hợp entities và repositories để hoàn thành task
3. **Business Rules**: Enforce business rules và validation
4. **Framework Independent**: Không phụ thuộc vào UI hay framework

## Cấu trúc

```typescript
export class SomeUseCase {
  constructor(
    private repository: IRepository,
    // ... other dependencies
  ) {}

  async execute(input: InputType): Promise<OutputType> {
    // 1. Validate input
    // 2. Apply business rules
    // 3. Use repositories to fetch/save data
    // 4. Return result
  }
}
```

## Ví dụ

- [GetUserUseCase.ts](./GetUserUseCase.ts) - Lấy thông tin user
- [CreateUserUseCase.ts](./CreateUserUseCase.ts) - Tạo user mới với validation

## Dependency Injection

Use cases nhận dependencies qua constructor (Dependency Injection). Điều này giúp:
- Dễ dàng test với mock repositories
- Loose coupling giữa các layers
- Tuân thủ SOLID principles
