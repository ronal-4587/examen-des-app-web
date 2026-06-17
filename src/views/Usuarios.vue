<template>
  <!-- Usuarios.vue: Vista de gestión de usuarios usando ModalUsuario.vue y api.js. Rúbrica: Usuarios.vue -->
  <div class="p-4">

    <!-- Encabezado de sección -->
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <div>
        <h2 class="text-primary fw-bold mb-1">
          <i class="bi bi-people-fill me-2"></i>Gestión de Usuarios
        </h2>
        <p class="text-light mb-0 small" style="opacity: 0.85;">
          CRUD en tiempo real contra MockAPI — {{ users.length }} usuarios registrados
        </p>
      </div>
      <button class="btn btn-primary fw-semibold text-dark" @click="openCreateModal" id="btn-nuevo-usuario">
        <i class="bi bi-person-plus-fill me-2"></i>Nuevo Usuario
      </button>
    </div>

    <!-- Alertas de éxito / error (Dismissible de Bootstrap) -->
    <div
      v-if="alert.show"
      :class="['alert', `alert-${alert.type}`, 'alert-dismissible', 'fade', 'show', 'd-flex', 'align-items-center', 'gap-2', 'py-2']"
      role="alert"
      id="alert-usuarios"
    >
      <i :class="['bi', alertIcon]"></i>
      <span>{{ alert.message }}</span>
      <button type="button" class="btn-close" @click="alert.show = false" aria-label="Close"></button>
    </div>

    <!-- Spinner de carga inicial -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary mb-3" role="status" style="width:3rem;height:3rem;">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="text-light" style="opacity:0.75">Cargando usuarios desde MockAPI...</p>
    </div>

    <!-- Tabla de usuarios -->
    <div v-else class="dashboard-panel">
      <div class="table-responsive">
        <table class="table table-dark table-hover align-middle mb-0" id="tabla-usuarios">
          <thead>
            <tr>
              <th class="text-primary">#</th>
              <th class="text-primary">Avatar</th>
              <th class="text-primary">Nombre</th>
              <th class="text-primary d-none d-md-table-cell">Usuario</th>
              <th class="text-primary d-none d-lg-table-cell">Email</th>
              <th class="text-primary">Rol</th>
              <th class="text-primary text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <!-- Estado vacío -->
            <tr v-if="users.length === 0">
              <td colspan="7" class="text-center text-light py-5" style="opacity: 0.85;">
                <i class="bi bi-person-x fs-1 d-block mb-2 text-primary"></i>
                No hay usuarios registrados. ¡Agrega el primero!
              </td>
            </tr>
            <!-- Fila por usuario -->
            <tr v-for="user in users" :key="user.id">
              <td class="text-light fw-semibold" style="opacity: 0.7;">{{ user.id }}</td>
              <td>
                <div class="user-avatar">
                  <img v-if="user.avatar" :src="user.avatar" :alt="user.nombre" class="avatar-img" />
                  <i v-else class="bi bi-person-circle fs-4 text-primary"></i>
                </div>
              </td>
              <td class="text-light fw-semibold">{{ user.nombre }}</td>
              <td class="d-none d-md-table-cell">
                <code class="text-primary">{{ user.usuario }}</code>
              </td>
              <td class="text-light d-none d-lg-table-cell" style="opacity:0.85">{{ user.email }}</td>
              <td>
                <span
                  :class="['badge', user.rol === 'admin' ? 'badge-admin' : 'badge-user']"
                >
                  <i :class="['bi me-1', user.rol === 'admin' ? 'bi-shield-fill' : 'bi-person-fill']"></i>
                  {{ user.rol }}
                </span>
              </td>
              <td class="text-center">
                <div class="d-flex gap-1 justify-content-center">
                  <!-- Editar -->
                  <button
                    class="btn btn-sm btn-outline-warning"
                    @click="openEditModal(user)"
                    :disabled="!canEdit(user)"
                    :title="canEdit(user) ? `Editar ${user.nombre}` : 'No tienes permisos para editar este usuario'"
                    :id="`btn-editar-${user.id}`"
                  >
                    <i class="bi bi-pencil-fill"></i>
                  </button>
                  <!-- Eliminar -->
                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click="confirmDelete(user)"
                    :disabled="!canDelete(user)"
                    :title="!canDelete(user) ? (isSelf(user) ? 'No puedes eliminar tu propia cuenta' : 'Solo los administradores pueden eliminar usuarios') : `Eliminar ${user.nombre}`"
                    :id="`btn-eliminar-${user.id}`"
                  >
                    <i class="bi bi-trash-fill"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Reutilizable para Crear / Editar (Bootstrap 5) -->
    <ModalUsuario
      :show="modal.show"
      :type="modal.type"
      :user="selectedUser"
      @close="closeModal"
      @saved="handleUserSaved"
    />

    <!-- ====== MODAL CONFIRMAR ELIMINACIÓN (Bootstrap 5 Classes) ====== -->
    <div
      v-if="modal.showDelete"
      class="modal fade show"
      style="display: block; background: rgba(0, 0, 0, 0.75); backdrop-filter: blur(4px);"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      @click.self="closeModal"
      id="modal-confirmar-eliminar"
    >
      <div class="modal-dialog modal-dialog-centered modal-sm" role="document">
        <div class="modal-content bg-dark border-danger text-light">
          <div class="modal-header border-danger">
            <h5 class="modal-title text-danger">
              <i class="bi bi-exclamation-triangle-fill me-2"></i>Confirmar
            </h5>
            <button type="button" class="btn-close btn-close-white" @click="closeModal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center">
            <div class="delete-icon mx-auto mb-3">
              <i class="bi bi-person-x-fill fs-2 text-danger"></i>
            </div>
            <p class="text-light mb-2">
              ¿Estás seguro de que deseas eliminar al usuario
              <strong class="text-primary">{{ selectedUser?.nombre }}</strong>?
            </p>
            <p class="text-light small mb-0" style="opacity: 0.75;">
              Esta acción no se puede deshacer y ejecutará un DELETE a MockAPI.
            </p>
          </div>
          <div class="modal-footer border-danger">
            <button type="button" class="btn btn-secondary btn-sm" @click="closeModal">
              Cancelar
            </button>
            <button
              type="button"
              class="btn btn-danger btn-sm fw-semibold"
              @click="deleteConfirmed"
              :disabled="deletingUser"
              id="btn-confirmar-eliminar"
            >
              <span v-if="deletingUser">
                <span class="spinner-border spinner-border-sm me-2"></span>Eliminando...
              </span>
              <span v-else>
                <i class="bi bi-trash-fill me-1"></i>Sí, eliminar
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getUsuarios, eliminarUsuario } from '../services/api'
import { getSession } from '../services/authService'
import ModalUsuario from '../components/ModalUsuario.vue'

// ─── Estado reactivo ──────────────────────────────────────────────────────────
const currentUser = ref(getSession())
const users = ref([])
const loading = ref(true)
const deletingUser = ref(false)
const selectedUser = ref(null)

// Control de modales
const modal = ref({ show: false, type: 'create', showDelete: false })

// Estado de alertas
const alert = ref({ show: false, message: '', type: 'success' })

// Ícono dinámico para la alerta
const alertIcon = computed(() => {
  const icons = {
    success: 'bi-check-circle-fill',
    danger: 'bi-exclamation-triangle-fill',
    warning: 'bi-exclamation-circle-fill'
  }
  return icons[alert.value.type] || 'bi-info-circle-fill'
})

// Cargar usuarios al montar
onMounted(async () => {
  await loadUsers()
})

const isSelf = (targetUser) => {
  return currentUser.value && String(targetUser.id) === String(currentUser.value.id)
}

function canEdit(targetUser) {
  if (!currentUser.value) return false
  if (currentUser.value.rol === 'admin') return true
  return isSelf(targetUser)
}

function canDelete(targetUser) {
  if (!currentUser.value) return false
  if (isSelf(targetUser)) return false
  return currentUser.value.rol === 'admin'
}

async function loadUsers() {
  loading.value = true
  try {
    users.value = await getUsuarios()
  } catch (e) {
    showAlert(`Error al cargar usuarios: ${e.message}`, 'danger')
  } finally {
    loading.value = false
  }
}

function showAlert(message, type = 'success') {
  alert.value = { show: true, message, type }
  setTimeout(() => { alert.value.show = false }, 4000)
}

function resetForm() {
  selectedUser.value = null
}

function closeModal() {
  modal.value.show = false
  modal.value.showDelete = false
  resetForm()
}

function openCreateModal() {
  selectedUser.value = null
  modal.value.type = 'create'
  modal.value.show = true
}

function openEditModal(user) {
  selectedUser.value = user
  modal.value.type = 'edit'
  modal.value.show = true
}

function confirmDelete(user) {
  selectedUser.value = user
  modal.value.showDelete = true
}

// Recibe la confirmación del modal hijo para refrescar la tabla y avisar al usuario
function handleUserSaved({ type, data }) {
  if (type === 'create') {
    users.value.push(data)
    showAlert(`Usuario "${data.nombre}" creado correctamente con éxito.`, 'success')
  } else {
    const idx = users.value.findIndex(u => u.id === data.id)
    if (idx !== -1) {
      users.value[idx] = data
    }
    showAlert(`Usuario "${data.nombre}" actualizado correctamente.`, 'success')
  }
  closeModal()
}

async function deleteConfirmed() {
  if (!selectedUser.value) return
  deletingUser.value = true
  try {
    await eliminarUsuario(selectedUser.value.id)
    users.value = users.value.filter(u => u.id !== selectedUser.value.id)
    showAlert(`Usuario "${selectedUser.value.nombre}" eliminado correctamente.`, 'warning')
    closeModal()
  } catch (e) {
    showAlert(`Error al eliminar: ${e.message}`, 'danger')
    closeModal()
  } finally {
    deletingUser.value = false
  }
}
</script>

<style scoped>
/* Panel principal */
.dashboard-panel {
  background-color: #1e1e1e;
  border: 1px solid #333;
  border-radius: 12px;
  overflow: hidden;
}

/* Tabla */
.table-dark { background-color: transparent; }
.table-dark td, .table-dark th { border-color: #2a2a2a; }

/* Avatar */
.user-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.3);
}
.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Badges */
.badge-admin {
  background: rgba(212, 175, 55, 0.2);
  color: #d4af37;
  border: 1px solid rgba(212, 175, 55, 0.4);
  font-size: 0.78rem;
  padding: 0.35em 0.7em;
  border-radius: 20px;
}
.badge-user {
  background: rgba(108, 117, 125, 0.2);
  color: #adb5bd;
  border: 1px solid rgba(108, 117, 125, 0.3);
  font-size: 0.78rem;
  padding: 0.35em 0.7em;
  border-radius: 20px;
}

.delete-icon {
  width: 54px;
  height: 54px;
  background: rgba(220, 53, 69, 0.1);
  border: 1px solid rgba(220, 53, 69, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
