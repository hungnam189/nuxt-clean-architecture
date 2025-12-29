# So sánh Clean Architecture vs Standard Nuxt 4 Architecture

Tài liệu này so sánh cấu trúc **Clean Architecture** (đang áp dụng trong dự án này) với cấu trúc **Standard Nuxt 4** (dựa trên Convention).

## 1. Tổng quan khác biệt

| Đặc điểm | Clean Architecture (Hiện tại) | Standard Nuxt 4 (Chuẩn) |
| :--- | :--- | :--- |
| **Triết lý** | Tách biệt logic nghiệp vụ khỏi Framework (Nuxt/Vue). | Tận dụng tối đa tính năng của Framework (Auto-imports, Server routes). |
| **Trọng tâm** | Domain (Nghiệp vụ) là trung tâm. | Developer Experience (Tốc độ code) là trung tâm. |
| **Độ phức tạp** | Cao (nhiều folder, boilerplate). | Thấp (ít folder, file gọn nhẹ). |
| **Khả năng test** | Rất dễ (Unit test logic thuần TypeScript). | Khó hơn (Cần Nuxt Test Utils, Mocking composables). |
| **Bảo trì** | Tốt cho dự án lớn, team đông người. | Tốt cho dự án vừa & nhỏ, MVP. |

## 2. So sánh cấu trúc thư mục

Đây là bảng ánh xạ (mapping) vị trí các thành phần giữa hai cấu trúc:

| Component | Vị trí trong dự án này (Clean Arch) | Vị trí trong Standard Nuxt 4 |
| :--- | :--- | :--- |
| **Giao diện (UI)** | `app/pages`, `app/components` | `app/pages`, `app/components` (hoặc root) |
| **Logic nghiệp vụ** | `application/usecases` | `composables/*` hoặc viết thẳng trong `.vue` |
| **Định nghĩa dữ liệu** | `domain/entities` | `types/*` hoặc interface trong cùng file |
| **Gọi API (Client)** | `infrastructure/persistence` | `composables/*` (dùng `useFetch` trực tiếp) |
| **Backend API** | (Không có, thường gọi API bên ngoài) | `server/api/*` (Nitro server routes) |

## 3. Chi tiết từng phương pháp

### A. Standard Nuxt 4 Approach
Nuxt 4 khuyến khích cấu trúc **"Feature-first"** hoặc **"Convention-over-Configuration"**.

**Cấu trúc thư mục:**
```bash
root/
├── app/                  # (Mới trong Nuxt 4) Gom code ứng dụng vào đây
│   ├── pages/            # Logic UI + Data fetching (useFetch)
│   ├── components/
│   ├── composables/      # Logic reuse, state management (useState)
├── server/               # API routes (Backend logic nằm tại đây)
│   ├── api/
├── nuxt.config.ts
```

*   **Ưu điểm:**
    *   Cực nhanh để bắt đầu dự án mới.
    *   Code ngắn gọn nhờ cơ chế auto-imports của Nuxt.
    *   Tận dụng được `server/api` để làm Backend for Frontend (BFF).
*   **Nhược điểm:**
    *   Logic nghiệp vụ dính chặt vào Framework (Vendor Lock-in).
    *   Khó chuyển đổi sang nền tảng khác (ví dụ: React Native) nếu cần tái sử dụng logic.
    *   Code trong `composables` dễ bị phình to và thiếu kiểm soát nếu không có kỷ luật tốt.

### B. Clean Architecture Approach (Dự án này)
Dự án tuân thủ nghiêm ngặt **Quy tắc phụ thuộc (Dependency Rule)**: *Trong cùng không phụ thuộc Ngoài*.

**Cấu trúc thư mục:**
```bash
root/
├── domain/               # Core logic, Entities, Interfaces. (KHÔNG phụ thuộc Vue/Nuxt)
├── application/          # Use Cases (VD: Login, GetJobs). Điều phối data flow.
├── infrastructure/       # Implement chi tiết (API call, Storage). Phụ thuộc Domain.
├── app/                  # Chỉ làm nhiệm vụ hiển thị (Presentation Layer).
│   ├── pages/            # Gọi UseCases, không gọi trực tiếp API.
```

*   **Ưu điểm:**
    *   **Độc lập:** Domain logic là thuần TypeScript. Dễ dàng thay đổi Framework UI (Vue -> React) mà không sửa core logic.
    *   **Linh hoạt:** Dễ dàng thay đổi Implementation (ví dụ: đổi từ `Axios` sang `Fetch`, từ `REST` sang `GraphQL`, từ `LocalStorage` sang `IndexedDB`) bằng cách thay đổi lớp Infrastructure.
    *   **Testability:** Viết Unit Test cho `Application` và `Domain` rất nhanh và dễ dàng vì không phụ thuộc vào môi trường Browser hay Vue instance.
*   **Nhược điểm:**
    *   Nhiều boilerplate code (nhiều file hơn cho cùng một tính năng).
    *   Learning curve (đường cong học tập) cao hơn cho người mới.

## 4. Khi nào nên dùng loại nào?

### Chọn Clean Architecture khi:
1.  Dự án **Quy mô lớn (Enterprise)**, vòng đời dài (duy trì > 2 năm).
2.  Logic nghiệp vụ phức tạp, quy trình nghiệp vụ thay đổi thường xuyên nhưng UI ít đổi.
3.  Yêu cầu Unit Test độ phủ cao (Testable code).
4.  Team Backend và Frontend phát triển độc lập, Interface rõ ràng.

### Chọn Standard Nuxt 4 khi:
1.  Dự án **Startup, MVP, Freelance**, Website nội dung.
2.  Cần tốc độ phát triển cực nhanh (Time-to-market).
3.  Ứng dụng thiên về hiển thị (Content-heavy), ít logic nghiệp vụ phức tạp.
4.  Muốn tận dụng tối đa Server Routes (`server/api`) của Nuxt.

---
**Kết luận:** Cấu trúc Clean Architecture trong dự án này là phiên bản **nâng cao và bền vững**, chấp nhận sự phức tạp ban đầu để đổi lấy khả năng bảo trì và mở rộng về sau.
