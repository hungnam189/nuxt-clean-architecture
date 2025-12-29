# Domain Repositories (Interfaces)

## Mục đích

Repository interfaces định nghĩa **contract** cho việc truy xuất và lưu trữ entities. Đây là implementation của **Dependency Inversion Principle** trong Clean Architecture.

## Nguyên tắc

1. **Interface only**: Domain layer chỉ định nghĩa interface, không implement
2. **Implementation ở Infrastructure**: Concrete implementation nằm ở `infrastructure/repositories`
3. **Domain-centric**: Interface phản ánh nhu cầu của domain, không phải database schema

## Dependency Inversion Principle

```
┌─────────────────────────────────────┐
│         Domain Layer                │
│  ┌──────────────────────────────┐   │
│  │  IUserRepository (interface) │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
                ▲
                │ implements
                │
┌─────────────────────────────────────┐
│      Infrastructure Layer           │
│  ┌──────────────────────────────┐   │
│  │  UserRepository (concrete)   │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
```

Domain layer không phụ thuộc vào Infrastructure layer. Infrastructure layer phụ thuộc vào Domain layer.

## Ví dụ

Xem [IUserRepository.ts](./IUserRepository.ts) để tham khảo cách định nghĩa repository interface.
