# Persistence Layer (Cơ sở hạ tầng lưu trữ)

Thư mục `infrastructure/persistence` chịu trách nhiệm hiện thực hóa (implement) các **Repository interfaces** đã được định nghĩa trong lớp Domain (`domain/repositories`). Đây là nơi lưu trữ logic truy xuất dữ liệu thực tế, tách biệt hoàn toàn khỏi logic nghiệp vụ.

## 1. Ý nghĩa
- **Implementation Detail:** Domain layer chỉ quy định "Cần lấy dữ liệu gì" (Interface), còn Persistence layer quy định "Lấy như thế nào" (Implementation).
- **Decoupling (Giảm sự phụ thuộc):** Giúp ứng dụng dễ dàng chuyển đổi nguồn dữ liệu (ví dụ: từ Mock Data sang Real API) mà không ảnh hưởng đến code xử lý logic ở các tầng trên.

## 2. Cách sử dụng

Khi bạn có một Interface trong Domain, ví dụ `IJobRepository`, bạn sẽ tạo một class thực thi interface đó tại đây.

### Bước 1: Định nghĩa Interface (trong Domain)
*File: `domain/repositories/IJobRepository.ts`*
```typescript
export interface IJobRepository {
  getJobs(): Promise<Job[]>;
}
```

### Bước 2: Tạo Implementation (trong Persistence)
*File: `infrastructure/persistence/ApiJobRepository.ts`*
```typescript
import type { IJobRepository } from "~/domain/repositories/IJobRepository";

export class ApiJobRepository implements IJobRepository {
  async getJobs(): Promise<Job[]> {
    // Gọi API thực tế thông qua $fetch, axios, sdk...
    return await $fetch('/api/jobs');
  }
}
```

## 3. Các Use Case thường gặp

### A. InMemory Implementation (Dữ liệu giả lập)
- **Mục đích:** Dùng cho phát triển (Development), chạy thử (Prototyping) hoặc viết Unit Test.
- **Ví dụ:** `InMemoryJobRepository.ts`
- **Đặc điểm:** Dữ liệu lưu trong biến/mảng, mất đi khi reload trang.

### B. API Implementation (Dữ liệu thực từ Server)
- **Mục đích:** Kết nối với Backend qua REST API hoặc GraphQL.
- **Ví dụ:** `ApiJobRepository.ts`, `AxiosUserRepository.ts`
- **Đặc điểm:** Sử dụng `fetch` hoặc `axios` để lấy dữ liệu từ server.

### C. Browser Storage Implementation (Lưu trữ phía Client)
- **Mục đích:** Lưu các cài đặt, token hoặc dữ liệu offline.
- **Ví dụ:** `LocalStorageAuthRepository.ts`, `CookieSettingsRepository.ts`
- **Đặc điểm:** Sử dụng `localStorage`, `sessionStorage`, `Cookies` hoặc `IndexedDB`.

### D. SDK Integration (Dịch vụ bên thứ 3)
- **Mục đích:** Sử dụng các dịch vụ như Firebase, Supabase trực tiếp.
- **Ví dụ:** `FirebaseJobRepository.ts`
