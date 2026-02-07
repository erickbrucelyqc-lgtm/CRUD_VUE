<template>
  <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEditing ? 'Editar Usuario' : 'Nuevo Usuario' }}</h3>
        <button @click="$emit('close')" class="btn-close" aria-label="Cerrar">&times;</button>
      </div>
      
      <form @submit.prevent="handleSubmit" class="modal-body">
        <div class="form-group">
          <label for="name">Nombre Completo *</label>
          <input 
            type="text" 
            id="name" 
            v-model="form.name" 
            :class="{ 'is-invalid': errors.name }"
            placeholder="Ej. Juan Pérez"
          >
          <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label for="username">Nombre de Usuario *</label>
          <input 
            type="text" 
            id="username" 
            v-model="form.username" 
            :class="{ 'is-invalid': errors.username }"
            placeholder="Ej. jperez"
          >
          <span v-if="errors.username" class="error-text">{{ errors.username }}</span>
        </div>

        <div class="form-group">
          <label for="email">Correo Electrónico *</label>
          <input 
            type="email" 
            id="email" 
            v-model="form.email" 
            :class="{ 'is-invalid': errors.email }"
            placeholder="Ej. juan@empresa.com"
          >
          <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
        </div>

        <div class="form-group">
          <label for="phone">Teléfono</label>
          <input 
            type="tel" 
            id="phone" 
            v-model="form.phone" 
            placeholder="Ej. 555-1234"
          >
        </div>

        <div class="modal-footer">
          <button type="button" @click="$emit('close')" class="btn btn-secondary">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            {{ isEditing ? 'Guardar Cambios' : 'Crear Usuario' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, computed } from 'vue';

const props = defineProps({
  show: Boolean,
  user: Object
});

const emit = defineEmits(['close', 'save']);

// Estado reactivo del formulario. Se usa reactive para agrupar campos.
const form = reactive({
  id: null,
  name: '',
  username: '',
  email: '',
  phone: ''
});

// Estado para gestión de errores de validación.
const errors = reactive({});

// Computed para determinar el título y texto de botón.
const isEditing = computed(() => !!props.user);

// Watcher: Observa cambios en la prop 'user'.
// Si llega un usuario, rellenamos el formulario (Edición).
// Si es null o undefined, reseteamos el formulario (Creación).
watch(() => props.user, (newUser) => {
  if (newUser) {
    Object.assign(form, newUser);
  } else {
    // Resetear form para nuevo usuario
    form.id = null;
    form.name = '';
    form.username = '';
    form.email = '';
    form.phone = '';
  }
  // Limpiar errores previos al abrir/cambiar
  Object.keys(errors).forEach(key => errors[key] = null);
}, { immediate: true });

// Lógica de Validación Manual
// Verifica campos requeridos y formato de email.
const validate = () => {
  let isValid = true;
  // Reiniciar errores
  Object.keys(errors).forEach(key => errors[key] = null);

  if (!form.name.trim()) {
    errors.name = 'El nombre es obligatorio.';
    isValid = false;
  }

  if (!form.username.trim()) {
    errors.username = 'El usuario es obligatorio.';
    isValid = false;
  }

  // Validación de formato básico de email con Regex
  if (!form.email.trim()) {
    errors.email = 'El correo es obligatorio.';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'El formato del correo no es válido.';
    isValid = false;
  }

  return isValid;
};

// Envío del formulario
const handleSubmit = () => {
  // Solo emitimos si pasa las validaciones locales
  if (validate()) {
    // Enviamos una COPIA del form para romper referencia reactiva inmediata
    emit('save', { ...form });
    emit('close');
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  overflow: hidden;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from { transform: translateY(-20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-header {
  background: #f8f9fa;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 1.25rem;
}

.btn-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6c757d;
}

.modal-body {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #495057;
}

.form-group input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #86b7fe;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

.is-invalid {
  border-color: #dc3545 !important;
}

.error-text {
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}

.modal-footer {
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-top: 1px solid #dee2e6;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 500;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5c636a;
}

.btn-primary {
  background: #0d6efd;
  color: white;
}

@media (max-width: 576px) {
  .modal-content {
    width: 95%;
    margin: 1rem;
  }

  .modal-header {
    padding: 1rem;
  }

  .modal-body {
    padding: 1rem;
  }

  .modal-footer {
    padding: 1rem;
    flex-direction: column-reverse;
  }

  .btn {
    width: 100%;
    margin-left: 0 !important;
    margin-bottom: 0.5rem;
  }
  
  .btn:last-child {
    margin-bottom: 0;
  }
}
</style>
