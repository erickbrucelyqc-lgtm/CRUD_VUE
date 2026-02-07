import { ref, computed } from 'vue';

const users = ref([]);
const loading = ref(false);
const error = ref(null);

export function useUsers() {
    /**
     * Obtiene la lista de usuarios desde la API.
     * Solo realiza la petición si la lista está vacía, para mantener el estado local.
     */
    const fetchUsers = async () => {
        if (users.value.length > 0) return; // Evitar reconsumir si ya hay datos

        loading.value = true;
        error.value = null;
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) throw new Error('Error al cargar usuarios');
            users.value = await response.json();
        } catch (e) {
            error.value = e.message;
            console.error(e);
        } finally {
            loading.value = false;
        }
    };

    /**
     * Genera un nuevo ID basado en el máximo actual + 1.
     * Lógica crítica: max(id) + 1
     */
    const generateId = () => {
        if (users.value.length === 0) return 1;
        const maxId = Math.max(...users.value.map(u => u.id));
        return maxId + 1;
    };

    /**
     * Agrega un nuevo usuario al estado local.
     * @param {Object} userData - Datos del usuario a agregar
     */
    const addUser = (userData) => {
        const newUser = {
            ...userData,
            id: generateId(),
            // Datos mock por defecto para campos no requeridos en el form simple
            address: { city: 'N/A', street: 'N/A' },
            company: { name: 'N/A' }
        };
        users.value.push(newUser);
    };

    /**
     * Actualiza un usuario existente en el estado local.
     * @param {Object} updatedUser - Usuario con los datos actualizados
     */
    const updateUser = (updatedUser) => {
        const index = users.value.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            // Mantenemos la estructura original, solo actualizamos campos editados
            users.value[index] = { ...users.value[index], ...updatedUser };
        }
    };

    /**
     * Elimina un usuario del estado local por su ID.
     * @param {number} id - ID del usuario a eliminar
     */
    const deleteUser = (id) => {
        users.value = users.value.filter(u => u.id !== id);
    };

    return {
        users,
        loading,
        error,
        fetchUsers,
        addUser,
        updateUser,
        deleteUser
    };
}
