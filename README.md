# Nuxt 4 Clean Architecture

A production-ready Nuxt 4 project template following **Clean Architecture** principles, built with Vite and TypeScript.

## 🏗️ Architecture Overview

This project implements Clean Architecture with 4 distinct layers:

```
┌─────────────────────────────────────────────┐
│         Presentation Layer                  │
│  (Components, Composables, Pages, Layouts)  │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│         Application Layer                   │
│        (Services, DTOs)                     │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│           Domain Layer                      │
│  (Entities, Use Cases, Repository Interfaces)│
└─────────────────────────────────────────────┘
                    ↑
┌─────────────────────────────────────────────┐
│        Infrastructure Layer                 │
│  (API Clients, Repositories, External Services)│
└─────────────────────────────────────────────┘
```

## 📁 Folder Structure

```
.
├── domain/                    # Domain Layer (Business Logic)
│   ├── entities/             # Business entities
│   ├── usecases/             # Use cases (business operations)
│   └── repositories/         # Repository interfaces
│
├── application/              # Application Layer (Orchestration)
│   ├── services/            # Application services
│   └── dtos/                # Data Transfer Objects
│
├── infrastructure/          # Infrastructure Layer (External)
│   ├── api/                # API clients
│   ├── repositories/       # Repository implementations
│   └── di/                 # Dependency injection container
│
├── components/             # Presentation Layer - Vue Components
├── composables/           # Presentation Layer - Composables
├── pages/                # Presentation Layer - Pages
├── layouts/              # Presentation Layer - Layouts
│
├── nuxt.config.ts       # Nuxt configuration
└── tsconfig.json        # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Key Concepts

### Domain Layer
- **Framework Independent**: Pure TypeScript, no framework dependencies
- **Business Logic**: Contains core business rules and entities
- **Interfaces**: Defines contracts for repositories (Dependency Inversion)

### Application Layer
- **Orchestration**: Coordinates use cases and transforms data
- **DTOs**: Data Transfer Objects for API/UI communication
- **Services**: Bridge between presentation and domain layers

### Infrastructure Layer
- **Implementations**: Concrete implementations of domain interfaces
- **External Services**: API clients, database access, etc.
- **Dependency Injection**: Wire up dependencies

### Presentation Layer
- **Vue Components**: UI components
- **Composables**: Reactive state management
- **Pages & Layouts**: Nuxt routing and layouts

## 📚 Example Implementation

The project includes a complete **User Management** example demonstrating:

- ✅ Entity with factory pattern (`domain/entities/User.ts`)
- ✅ Repository interface (`domain/repositories/IUserRepository.ts`)
- ✅ Use cases (`domain/usecases/GetUserUseCase.ts`, `CreateUserUseCase.ts`)
- ✅ Application service (`application/services/UserService.ts`)
- ✅ DTOs (`application/dtos/UserDTO.ts`)
- ✅ Repository implementation (`infrastructure/repositories/InMemoryUserRepository.ts`)
- ✅ Dependency injection (`infrastructure/di/container.ts`)
- ✅ Composable (`composables/useUsers.ts`)
- ✅ Component (`components/UserCard.vue`)
- ✅ Page (`pages/index.vue`)

## 🔧 Configuration

### Path Aliases

The following path aliases are configured in `nuxt.config.ts`:

- `~/domain` → `./domain`
- `~/application` → `./application`
- `~/infrastructure` → `./infrastructure`

### TypeScript

TypeScript strict mode is enabled for maximum type safety.

## 🎨 Design Principles

This project follows SOLID principles:

- **S**ingle Responsibility Principle
- **O**pen/Closed Principle
- **L**iskov Substitution Principle
- **I**nterface Segregation Principle
- **D**ependency Inversion Principle

## 📖 Learn More

- [Nuxt 4 Documentation](https://nuxt.com)
- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Vue 3 Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)

## 📝 License

MIT
