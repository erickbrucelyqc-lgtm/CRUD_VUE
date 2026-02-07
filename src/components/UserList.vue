<template>
  <div class="user-list-container">
    <div class="content-grid">
      <!-- Left Sidebar: Local Illustration -->
      <aside class="sidebar-image left-sidebar">
        <div class="image-card">
          <img :src="imgLeft" alt="Empleado Especialista" class="illustration">
        </div>
      </aside>

      <!-- Main Content: Table -->
      <div class="main-section">
        <div class="header-actions">
          <h2>Listado de Usuarios</h2>
          <button @click="$emit('add')" class="btn btn-primary">
            <span class="icon">+</span> Nuevo Usuario
          </button>
        </div>

        <!-- Loader -->
        <div v-if="loading" class="loader-container">
          <div class="spinner"></div>
          <p>Cargando datos...</p>
        </div>

        <!-- Mensaje de error -->
        <div v-else-if="error" class="error-message">
          {{ error }}
        </div>

        <!-- Tabla Responsive -->
        <div v-else class="table-responsive">
          <table class="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Usuario</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th class="actions-col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.id">
                <td data-label="ID">{{ user.id }}</td>
                <td data-label="Nombre" class="font-bold">{{ user.name }}</td>
                <td data-label="Usuario">{{ user.username }}</td>
                <td data-label="Email">{{ user.email }}</td>
                <td data-label="Teléfono">{{ user.phone }}</td>
                <td data-label="Acciones" class="actions-cell">
                  <button @click="$emit('edit', user)" class="btn btn-sm btn-outline-primary" aria-label="Editar usuario">
                    Editar
                  </button>
                  <button @click="$emit('delete', user.id)" class="btn btn-sm btn-outline-danger" aria-label="Eliminar usuario">
                    Eliminar
                  </button>
                </td>
              </tr>
              <tr v-if="users.length === 0">
                <td colspan="6" class="text-center">No hay usuarios registrados.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <aside class="sidebar-image right-sidebar">
        <div class="image-card">
          <img :src="imgRight" alt="Gestora Corporativa" class="illustration">
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useUsers } from '../composables/useUsers';
import imgLeft from '../assets/employee-left.png';
import imgRight from '../assets/employee-right.png';

// Extraemos estado y métodos del composable para uso en el template
const { users, loading, error, fetchUsers } = useUsers();

// Ciclo de vida: Al montar el componente, solicitamos la carga de usuarios.
// Si ya existen datos en el estado local (por navegación previa), no se refetchean.
onMounted(() => {
  fetchUsers();
});

// Emits definidos para comunicar acciones CRUD al componente padre (App.vue)
// manteniendo UserList como un componente de presentación (Dumb Component)
defineEmits(['add', 'edit', 'delete']);
</script>

<style scoped>
/* Layout Grid */
.user-list-container {
  margin: 0 auto;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.5fr) minmax(0, 1fr); 
  gap: 2rem;
  align-items: center; 
}

.main-section {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.04);
  padding: 2rem;
  transition: transform 0.2s ease;
}


.sidebar-image {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
}

.image-card {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.illustration {
  width: 100%;
  max-width: 100%;
  max-height: 850px; 
  height: auto;
  display: block;
  object-fit: contain;
}


.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #edf2f7;
}

h2 {
  color: #212529;
  font-weight: 700;
  font-size: 1.5rem;
  letter-spacing: -0.5px;
}

.table-responsive {
  width: 100%;
  border-radius: 8px;
}

.user-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-top: 1rem;
}

/* Solo aplicamos ancho mínimo en pantallas grandes para proteger las columnas */
@media (min-width: 769px) {
  .table-responsive {
    overflow-x: auto;
  }
  .user-table {
    min-width: 650px;
  }
}

.user-table th {
  background-color: #f8f9fa;
  color: #6c757d;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 1px;
  padding: 1.25rem 1rem;
  border-bottom: 2px solid #e9ecef;
}

.user-table td {
  padding: 1.25rem 1rem;
  border-bottom: 1px solid #f1f3f5;
  color: #495057;
  font-size: 0.95rem;
  transition: background-color 0.2s;
}

.user-table tr:hover td {
  background-color: #f8f9fa;
}

.user-table tr:last-child td {
  border-bottom: none;
}

.btn {
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary {
  background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%);
  border: none;
  box-shadow: 0 4px 10px rgba(13, 110, 253, 0.2);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 15px rgba(13, 110, 253, 0.3);
}

.btn-sm {
  padding: 0.4rem 0.8rem;
  font-size: 0.8rem;
  border-radius: 6px;
}

/* Responsividad */
@media (max-width: 992px) {
  .content-grid {
    grid-template-columns: 1fr; 
  }

  .sidebar-image {
    display: none; 
  }
}

@media (max-width: 768px) {
  .main-section {
    padding: 1.5rem;
  }


  .user-table, .user-table tbody, .user-table tr, .user-table td {
    display: block;
    width: 100%;
  }

  .user-table thead {
    display: none;
  }

  .user-table tr {
    background: white;
    margin-bottom: 1rem;
    border: 1px solid #e9ecef;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.03);
  }

  .user-table td {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 0.75rem 0;
    text-align: right;
  }

  .user-table td:last-child {
    justify-content: stretch;
    gap: 0.5rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #f1f3f5;
  }

  .user-table td::before {
    content: attr(data-label);
    font-weight: 600;
    color: #adb5bd;
    font-size: 0.8rem;
    text-transform: uppercase;
  }
}
</style>
