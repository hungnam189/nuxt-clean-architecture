# API & Persistence Responsibility

Trong dự án này, trách nhiệm "Call API" được phân chia rõ ràng giữa `infrastructure/api` và `infrastructure/persistence`.

## 1. infrastructure/api (Cấu hình & Core Client)
Đây là nơi chứa **công cụ** và **cấu hình** để gọi API.

- **Vị trí**: `infrastructure/api`
- **Thành phần chính**: `ApiClient.ts` (hoặc tương đương).
- **Trách nhiệm**:
  - Cấu hình thư viện HTTP (Axios, $fetch, etc.).
  - Định nghĩa Base URL (ví dụ: `https://api.example.com`).
  - Xử lý Global Interceptors (Request/Response):
    - Tự động đính kèm Token (Authorization Header).
    - Xử lý lỗi chung (401 Unauthorized -> Logout).
    - Logging.
  - Cung cấp các method chuẩn (`get`, `post`, `put`, `delete`) cho toàn bộ ứng dụng.

## 2. infrastructure/persistence (Thực thi gọi API)
Đây là nơi **sử dụng công cụ** (`ApiClient`) để thực hiện các yêu cầu nghiệp vụ cụ thể.

- **Vị trí**: `infrastructure/persistence`
- **Thành phần chính**: Các file Repository Implementation (ví dụ: `ApiJobRepository.ts`, `AuthRepository.ts`).
- **Trách nhiệm**:
  - Implement các Interface được định nghĩa ở Domain Layer (`domain/repositories`).
  - Gọi các endpoint cụ thể (ví dụ: `/jobs`, `/auth/login`).
  - Mapping dữ liệu: Chuyển đổi dữ liệu thô (Raw JSON từ API) thành Domain Entities nếu cần thiết.

## Tóm tắt quy trình (Flow)

```mermaid
sequenceDiagram
    participant Domain as Domain Logic
    participant Repo as Persistence (Repository)
    participant Client as API Client (infrastructure/api)
    participant Server as Backend Server

    Domain->>Repo: Gọi Repository.getJobs()
    Repo->>Client: Gọi ApiClient.get('/jobs')
    Client->>Client: Add Headers (Auth)
    Client->>Server: HTTP GET /api/jobs
    Server-->>Client: JSON Response
    Client-->>Repo: Raw Data
    Repo-->>Domain: Domain Entities
```

## Khi nào sửa ở đâu?

| Nhu cầu thay đổi | Vị trí sửa đổi |
|------------------|----------------|
| Thay đổi URL của Server (Base URL) | `infrastructure/api` |
| Thêm Header chung cho mọi request | `infrastructure/api` |
| Sửa lỗi CORS / Refresh Token logic | `infrastructure/api` |
| Gọi thêm một API mới (ví dụ: Get Profiles) | `infrastructure/persistence` |
| Đổi cách lưu trữ (API -> LocalStorage) | `infrastructure/persistence` |
