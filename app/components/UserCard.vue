<template>
  <div class="user-card">
    <div class="user-avatar">
      {{ initials }}
    </div>
    <div class="user-info">
      <h3 class="user-name">{{ user.name }}</h3>
      <p class="user-email">{{ user.email }}</p>
      <p class="user-date">Joined: {{ formattedDate }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { UserDTO } from '../application/dtos/UserDTO';

interface Props {
  user: UserDTO;
}

const props = defineProps<Props>();

const initials = computed(() => {
  const names = props.user.name.split(' ');
  return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
});

const formattedDate = computed(() => {
  const date = new Date(props.user.createdAt);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
});
</script>

<style scoped>
.user-card {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.user-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.user-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  color: white;
}

.user-name {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.user-email {
  margin: 0 0 0.25rem 0;
  opacity: 0.9;
  font-size: 0.95rem;
}

.user-date {
  margin: 0;
  opacity: 0.7;
  font-size: 0.85rem;
}
</style>
