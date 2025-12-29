# Components

## Mục đích

Vue components là **presentation layer** - nơi UI được render. Trong Clean Architecture, components nên:

1. **Display data**: Render UI based on props/state
2. **Handle user input**: Emit events, call composables
3. **No business logic**: Business logic thuộc domain layer

## Component Structure

```
components/
├── UserCard.vue       # Presentational component
├── UserList.vue       # Container component
└── README.md
```

## Types of Components

### Presentational Components
- Nhận data qua props
- Emit events
- Không call services directly
- Reusable và testable

### Container Components
- Use composables
- Manage state
- Pass data to presentational components

## Ví dụ

Xem [UserCard.vue](./UserCard.vue) để tham khảo presentational component.

## Best Practices

1. **Props down, events up**: One-way data flow
2. **TypeScript**: Type-safe props và emits
3. **Scoped styles**: Avoid style conflicts
4. **Composition API**: Use `<script setup>`
5. **Accessibility**: Semantic HTML và ARIA attributes
