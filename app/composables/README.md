# Composables

## Mục đích

Composables là Vue 3 Composition API functions cung cấp **reusable reactive logic** cho components. Trong Clean Architecture, composables là **presentation layer** - nơi UI logic được encapsulated.

## Trách nhiệm

1. **State Management**: Quản lý reactive state
2. **Service Integration**: Call application services
3. **UI Logic**: Handle loading, errors, user interactions
4. **Reusability**: Share logic giữa multiple components

## Composables trong Clean Architecture

```
Vue Components
      ↓
Composables (useUsers)
      ↓
Application Services (UserService)
      ↓
Domain Use Cases
```

Composables là bridge giữa Vue components và application services.

## Ví dụ

Xem [useUsers.ts](./useUsers.ts) để tham khảo cách implement composable.

## Best Practices

1. **Prefix với `use`**: Naming convention cho composables
2. **Return readonly refs**: Prevent external mutations
3. **Handle errors**: Graceful error handling
4. **Loading states**: Provide feedback to users
5. **Reactive**: Leverage Vue's reactivity system

## Usage in Components

```vue
<script setup lang="ts">
const { users, loading, fetchUsers, createUser } = useUsers();

onMounted(() => {
  fetchUsers();
});
</script>
```
