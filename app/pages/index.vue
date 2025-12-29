<template>
  <div class="home-page">
    <section class="hero">
      <h1 class="hero-title">
        Clean Architecture
        <span class="hero-subtitle">with Nuxt 4 & Vite</span>
      </h1>
      <p class="hero-description">
        A production-ready template following Clean Architecture principles
      </p>
    </section>

    <section class="demo-section">
      <h2 class="section-title">User Management Demo</h2>
      
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading users...</p>
      </div>

      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
        <button @click="fetchUsers" class="btn btn-secondary">Retry</button>
      </div>

      <div v-else class="content">
        <div class="actions">
          <button @click="showForm = !showForm" class="btn btn-primary">
            {{ showForm ? 'Cancel' : '+ Add User' }}
          </button>
        </div>

        <form v-if="showForm" @submit.prevent="handleCreateUser" class="user-form">
          <div class="form-group">
            <label for="name">Name</label>
            <input
              id="name"
              v-model="newUser.name"
              type="text"
              required
              placeholder="Enter name"
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              v-model="newUser.email"
              type="email"
              required
              placeholder="Enter email"
              class="form-input"
            />
          </div>
          <button type="submit" class="btn btn-primary" :disabled="loading">
            Create User
          </button>
        </form>

        <div class="users-grid">
          <UserCard
            v-for="user in users"
            :key="user.id"
            :user="user"
          />
        </div>

        <div v-if="users.length === 0" class="empty-state">
          <p>No users found. Create one to get started!</p>
        </div>
      </div>
    </section>

    <section class="architecture-section">
      <h2 class="section-title">Architecture Layers</h2>
      <div class="layers-grid">
        <div class="layer-card">
          <div class="layer-icon">🎯</div>
          <h3>Domain</h3>
          <p>Business logic, entities, use cases</p>
        </div>
        <div class="layer-card">
          <div class="layer-icon">⚙️</div>
          <h3>Application</h3>
          <p>Services, DTOs, orchestration</p>
        </div>
        <div class="layer-card">
          <div class="layer-icon">🔌</div>
          <h3>Infrastructure</h3>
          <p>API clients, repositories, external services</p>
        </div>
        <div class="layer-card">
          <div class="layer-icon">🎨</div>
          <h3>Presentation</h3>
          <p>Components, composables, pages</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useUsers } from '../composables/useUsers';


const { users, loading, error, fetchUsers, createUser } = useUsers();

const showForm = ref(false);
const newUser = ref({
  name: '',
  email: '',
});

onMounted(() => {
  fetchUsers();
});

const handleCreateUser = async () => {
  try {
    await createUser(newUser.value.name, newUser.value.email);
    newUser.value = { name: '', email: '' };
    showForm.value = false;
  } catch (e) {
    // Error is handled in composable
  }
};
</script>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.hero {
  text-align: center;
  padding: 3rem 0;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  color: white;
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.hero-subtitle {
  display: block;
  font-size: 2rem;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.demo-section,
.architecture-section {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  margin: 0 0 2rem 0;
}

.loading,
.error {
  text-align: center;
  padding: 3rem;
  color: white;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error {
  color: #ff6b6b;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.actions {
  display: flex;
  justify-content: flex-end;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1rem;
}

.btn-primary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(245, 87, 108, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
}

.user-form {
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  color: white;
  font-weight: 600;
}

.form-input {
  padding: 0.75rem 1rem;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #f5576c;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: rgba(255, 255, 255, 0.7);
}

.layers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.layer-card {
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  transition: transform 0.2s, background 0.2s;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.layer-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.1);
}

.layer-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.layer-card h3 {
  color: white;
  font-size: 1.5rem;
  margin: 0 0 0.5rem 0;
}

.layer-card p {
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.5rem;
  }

  .users-grid {
    grid-template-columns: 1fr;
  }
}
</style>
