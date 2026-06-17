<template>
  <!-- ModalUsuario.vue: Modal reutilizable para crear y editar usuarios usando clases de Bootstrap 5 -->
  <div
    v-if="show"
    class="modal fade show"
    style="display: block; background: rgba(0, 0, 0, 0.75); backdrop-filter: blur(4px);"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    @click.self="handleClose"
  >
    <div class="modal-dialog modal-dialog-centered" role="document">
      <div class="modal-content bg-dark border-secondary text-light">
        <!-- Header del modal -->
        <div class="modal-header border-secondary">
          <h5 class="modal-title text-primary">
            <i :class="['bi me-2', type === 'create' ? 'bi-person-plus-fill' : 'bi-pencil-square']"></i>
            {{ type === 'create' ? 'Nuevo Usuario' : 'Editar Usuario' }}
          </h5>
          <button
            type="button"
            class="btn-close btn-close-white"
            aria-label="Close"
            @click="handleClose"
          ></button>
        </div>

        <!-- Body del modal -->
        <div class="modal-body">
          <form @submit.prevent="handleSave">
            <div class="row g-3">
              <!-- Nombre -->
              <div class="col-12">
                <div class="form-group">
                  <label for="modal-nombre" class="form-label text-light small fw-semibold">
                    <i class="bi bi-person me-1 text-primary"></i>Nombre completo
                    <span class="text-danger">*</span>
                  </label>
                  <input
                    id="modal-nombre"
                    v-model="form.nombre"
                    type="text"
                    class="form-control estanco-input"
                    placeholder="Ej: Jaider Ortega"
                    maxlength="80"
                    required
                  />
                </div>
              </div>

              <!-- Usuario -->
              <div class="col-12 col-md-6">
                <div class="form-group">
                  <label for="modal-usuario" class="form-label text-light small fw-semibold">
                    <i class="bi bi-at me-1 text-primary"></i>Usuario
                    <span class="text-danger">*</span>
                  </label>
                  <input
                    id="modal-usuario"
                    v-model="form.usuario"
                    type="text"
                    class="form-control estanco-input"
                    placeholder="Ej: jaider"
                    autocomplete="username"
                    maxlength="30"
                    required
                  />
                </div>
              </div>

              <!-- Rol -->
              <div class="col-12 col-md-6">
                <div class="form-group">
                  <label for="modal-rol" class="form-label text-light small fw-semibold">
                    <i class="bi bi-shield me-1 text-primary"></i>Rol
                    <span class="text-danger">*</span>
                  </label>
                  <select
                    id="modal-rol"
                    v-model="form.rol"
                    class="form-select estanco-input"
                    required
                  >
                    <option value="">Seleccionar rol</option>
                    <option value="admin">Administrador</option>
                    <option value="usuario">Usuario</option>
                  </select>
                </div>
              </div>

              <!-- Email -->
              <div class="col-12">
                <div class="form-group">
                  <label for="modal-email" class="form-label text-light small fw-semibold">
                    <i class="bi bi-envelope me-1 text-primary"></i>Email
                    <span class="text-danger">*</span>
                  </label>
                  <input
                    id="modal-email"
                    v-model="form.email"
                    type="email"
                    class="form-control estanco-input"
                    placeholder="correo@ejemplo.com"
                    autocomplete="email"
                    required
                  />
                </div>
              </div>

              <!-- Contraseña -->
              <div class="col-12">
                <div class="form-group">
                  <label for="modal-password" class="form-label text-light small fw-semibold">
                    <i class="bi bi-lock me-1 text-primary"></i>Contraseña
                    <span class="text-danger">*</span>
                  </label>
                  <div class="input-group">
                    <input
                      id="modal-password"
                      v-model="form.password"
                      :type="showPassword ? 'text' : 'password'"
                      class="form-control estanco-input"
                      placeholder="Mínimo 6 caracteres"
                      autocomplete="new-password"
                      required
                    />
                    <button
                      class="btn btn-outline-secondary toggle-pass"
                      type="button"
                      @click="showPassword = !showPassword"
                      tabindex="-1"
                    >
                      <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                    </button>
                  </div>
                </div>
              </div>

              <!-- URL Avatar (opcional) -->
              <div class="col-12">
                <div class="form-group">
                  <label for="modal-avatar" class="form-label text-light small fw-semibold">
                    <i class="bi bi-image me-1 text-primary"></i>URL de avatar
                    <span class="text-muted small fw-normal">(opcional)</span>
                  </label>
                  <input
                    id="modal-avatar"
                    v-model="form.avatar"
                    type="url"
                    class="form-control estanco-input"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>

            <!-- Alerta de Error dentro del Modal -->
            <div v-if="errorMsg" class="alert alert-danger py-2 mt-3 mb-0 small d-flex align-items-center gap-2" role="alert">
              <i class="bi bi-exclamation-triangle-fill"></i>
              <span>{{ errorMsg }}</span>
            </div>
          </form>
        </div>

        <!-- Footer del modal -->
        <div class="modal-footer border-secondary">
          <button type="button" class="btn btn-secondary" @click="handleClose">
            <i class="bi bi-x-lg me-1"></i>Cancelar
          </button>
          <button
            type="button"
            class="btn btn-primary text-dark fw-bold"
            @click="handleSave"
            :disabled="saving"
          >
            <span v-if="saving">
              <span class="spinner-border spinner-border-sm me-2"></span>Guardando...
            </span>
            <span v-else>
              <i :class="['bi me-2', type === 'create' ? 'bi-plus-circle-fill' : 'bi-floppy']"></i>
              {{ type === 'create' ? 'Crear Usuario' : 'Guardar Cambios' }}
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { crearUsuario, actualizarUsuario } from '../services/api'

const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  type: {
    type: String,
    default: 'create' // 'create' o 'edit'
  },
  user: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'saved'])

const form = ref({
  nombre: '',
  usuario: '',
  email: '',
  password: '',
  rol: '',
  avatar: ''
})

const errorMsg = ref('')
const saving = ref(false)
const showPassword = ref(false)

// Sincronizar el formulario con el usuario prop cuando se abre el modal
watch(() => props.show, (newVal) => {
  if (newVal) {
    errorMsg.value = ''
    showPassword.value = false
    if (props.type === 'edit' && props.user) {
      form.value = {
        nombre: props.user.nombre || '',
        usuario: props.user.usuario || '',
        email: props.user.email || '',
        password: props.user.password || '',
        rol: props.user.rol || '',
        avatar: props.user.avatar || ''
      }
    } else {
      form.value = {
        nombre: '',
        usuario: '',
        email: '',
        password: '',
        rol: '',
        avatar: ''
      }
    }
  }
})

function handleClose() {
  emit('close')
}

async function handleSave() {
  // Validaciones del lado del cliente
  if (!form.value.nombre.trim()) {
    errorMsg.value = 'El nombre completo es obligatorio.'
    return
  }
  if (!form.value.usuario.trim()) {
    errorMsg.value = 'El nombre de usuario es obligatorio.'
    return
  }
  if (!form.value.rol) {
    errorMsg.value = 'Selecciona un rol para el usuario.'
    return
  }
  if (!form.value.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errorMsg.value = 'Ingresa un email válido.'
    return
  }
  if (!form.value.password || form.value.password.length < 6) {
    errorMsg.value = 'La contraseña debe tener al menos 6 caracteres.'
    return
  }

  errorMsg.value = ''
  saving.value = true

  try {
    let result
    if (props.type === 'create') {
      result = await crearUsuario({ ...form.value })
    } else {
      result = await actualizarUsuario(props.user.id, { ...form.value })
    }
    emit('saved', { type: props.type, data: result })
  } catch (error) {
    errorMsg.value = `Error: ${error.message || 'No se pudo guardar el usuario'}`
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.estanco-input {
  background-color: #2a2a2a;
  border-color: #444;
  color: #f5f5f5;
}
.estanco-input:focus {
  background-color: #2a2a2a;
  border-color: #d4af37;
  box-shadow: 0 0 0 0.2rem rgba(212, 175, 55, 0.2);
  color: #f5f5f5;
}
.estanco-input::placeholder {
  color: #666;
}
.estanco-input option {
  background: #2a2a2a;
  color: #f5f5f5;
}
.toggle-pass {
  border-color: #444;
  color: #aaa;
  background: #2a2a2a;
}
.toggle-pass:hover {
  background: #333;
  color: #d4af37;
}
</style>
