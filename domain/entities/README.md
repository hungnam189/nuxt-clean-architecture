# Domain Entities

## Mục đích

Domain Entities là các đối tượng nghiệp vụ cốt lõi của ứng dụng. Chúng chứa:
- **Business logic thuần túy**: Không phụ thuộc vào framework, database, hay UI
- **Validation rules**: Đảm bảo tính toàn vẹn của dữ liệu
- **Business rules**: Logic nghiệp vụ quan trọng

## Nguyên tắc

1. **Framework Independent**: Không import bất kỳ framework nào (Nuxt, Vue, etc.)
2. **Pure TypeScript**: Chỉ sử dụng TypeScript/JavaScript thuần
3. **Self-contained**: Entity phải tự validate và maintain state của mình
4. **Immutable when possible**: Ưu tiên immutability để tránh side effects

## Ví dụ

Xem [User.ts](./User.ts) để tham khảo cách implement một entity với factory pattern.

## Cấu trúc

```typescript
// Entity Interface
export interface EntityName {
  id: string;
  // ... properties
}

// Entity Factory (optional but recommended)
export class EntityNameFactory {
  static create(data: Partial<EntityName>): EntityName {
    // Validation logic
    // Business rules
    return entity;
  }
}
```
