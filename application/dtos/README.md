# Application DTOs

## Mục đích

DTOs (Data Transfer Objects) được sử dụng để transfer data giữa các layers, đặc biệt là giữa domain layer và presentation layer.

## DTOs vs Entities

| Aspect | Entity | DTO |
|--------|--------|-----|
| **Purpose** | Business logic | Data transfer |
| **Location** | Domain layer | Application layer |
| **Logic** | Contains business rules | No business logic |
| **Structure** | Domain-centric | API/UI-centric |
| **Serialization** | May not be serializable | Always serializable |

## Khi nào dùng DTOs?

1. **API Responses**: Khi trả data cho client
2. **API Requests**: Khi nhận data từ client
3. **Layer Boundaries**: Khi transfer data giữa các layers
4. **Serialization**: Khi cần convert sang JSON

## Ví dụ

Xem [UserDTO.ts](./UserDTO.ts) để tham khảo cách định nghĩa DTOs.

## Best Practices

- DTOs nên simple và flat
- Sử dụng primitive types khi có thể
- Tránh nested objects phức tạp
- Document các fields rõ ràng
