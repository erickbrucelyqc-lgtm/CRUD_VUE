<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
      <div class="header-left"></div> 
      <div class="header-center">
        <h1>Portal de Gestión de Usuarios</h1>
        <p class="subtitle">Sistema de Administración de Recursos</p>
      </div>
      <div class="header-right"></div> 
    </div>
    </header>

    <main class="main-content">
      <UserList 
        @add="openAddModal"
        @edit="openEditModal"
        @delete="confirmDelete"
      />
    </main>

    <footer class="app-footer">
      <p>&copy; {{ new Date().getFullYear() }} Sistema de Gestión. Todos los derechos reservados.</p>
    </footer>

    <!-- Modales -->
    <UserModal 
      :show="showModal" 
      :user="editingUser"
      @close="closeModal"
      @save="handleSaveUser"
    />

    <ConfirmDialog 
      :show="showConfirm"
      @cancel="closeConfirm"
      @confirm="handleDeleteUser"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import UserList from './components/UserList.vue';
import UserModal from './components/UserModal.vue';
import ConfirmDialog from './components/ConfirmDialog.vue';
import { useUsers } from './composables/useUsers';

// Estado de la UI
const showModal = ref(false);
const showConfirm = ref(false);
const editingUser = ref(null);
const deletingUserId = ref(null);

// Lógica de negocio CRUD
const { addUser, updateUser, deleteUser } = useUsers();

// Manejadores de eventos de UI
const openAddModal = () => {
  editingUser.value = null;
  showModal.value = true;
};

const openEditModal = (user) => {
  // Clonamos el usuario para evitar mutaciones directas antes de guardar
  editingUser.value = { ...user };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editingUser.value = null;
};

const confirmDelete = (id) => {
  deletingUserId.value = id;
  showConfirm.value = true;
};

const closeConfirm = () => {
  showConfirm.value = false;
  deletingUserId.value = null;
};

// Acciones CRUD
const handleSaveUser = (userData) => {
  if (userData.id) {
    // Si tiene ID, es una edición
    updateUser(userData);
  } else {
    // Si no tiene ID, es una creación
    addUser(userData);
  }
  closeModal();
};

const handleDeleteUser = () => {
  if (deletingUserId.value) {
    deleteUser(deletingUserId.value);
    closeConfirm();
  }
};
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f4f6f9;
  overflow-x: hidden; 
}

.app-header {
  background-color: #ffffff;
  color: #003366;
  padding: 1.5rem 0;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  border-bottom: 1px solid #edf2f7;
  position: relative;
  z-index: 10;
}

.header-content {
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.5fr) minmax(0, 1fr); 
  align-items: center;
}

.header-center {
  display: flex;
  flex-direction: column;
}

h1 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  background: linear-gradient(90deg, #003366 0%, #0d6efd 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.subtitle {
  margin: 0.25rem 0 0;
  font-size: 0.95rem;
  color: #64748b;
  font-weight: 400;
}

.main-content {
  flex: 1;
  max-width: 1600px;
  margin: 0 auto;
  width: 100%;
  padding: 2rem;
}

@media (max-width: 768px) {
  .header-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .header-left, .header-right {
    display: none;
  }
  .main-content {
    padding: 1.5rem 1rem;
  }
  
  h1 {
    font-size: 1.25rem;
    text-align: center;
  }
  
  .subtitle {
    text-align: center;
  }
}

.app-footer {
  background-color: #2c3e50;
  color: #adb5bd;
  text-align: center;
  padding: 1rem;
  font-size: 0.85rem;
  margin-top: auto;
  width: 100%;
  box-sizing: border-box;
}
</style>
