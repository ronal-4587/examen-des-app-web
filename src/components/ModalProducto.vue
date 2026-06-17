<template>
  <!-- ModalProducto.vue: Modal reutilizable para crear y editar productos usando clases de Bootstrap 5 -->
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
            <i :class="['bi me-2', type === 'create' ? 'bi-plus-circle-fill' : 'bi-pencil-square']"></i>
            {{ type === 'create' ? 'Nuevo Producto' : 'Editar Producto' }}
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
                  <label for="prod-modal-nombre" class="form-label text-light small fw-semibold">
                    Nombre del producto <span class="text-danger">*</span>
                  </label>
                  <input
                    id="prod-modal-nombre"
                    v-model="form.name"
                    type="text"
                    class="form-control estanco-input"
                    placeholder="Ej: Whisky Buchanan's 12 Años"
                    required
                  />
                </div>
              </div>

              <!-- Precio -->
              <div class="col-6">
                <div class="form-group">
                  <label for="prod-modal-precio" class="form-label text-light small fw-semibold">
                    Precio (COP) <span class="text-danger">*</span>
                  </label>
                  <input
                    id="prod-modal-precio"
                    v-model.number="form.price"
                    type="number"
                    class="form-control estanco-input"
                    placeholder="Ej: 140000"
                    min="1"
                    required
                  />
                </div>
              </div>

              <!-- Stock -->
              <div class="col-6">
                <div class="form-group">
                  <label for="prod-modal-stock" class="form-label text-light small fw-semibold">
                    Stock <span class="text-danger">*</span>
                  </label>
                  <input
                    id="prod-modal-stock"
                    v-model.number="form.stock"
                    type="number"
                    class="form-control estanco-input"
                    placeholder="Ej: 12"
                    min="0"
                    required
                  />
                </div>
              </div>

              <!-- Categoría -->
              <div class="col-12">
                <div class="form-group">
                  <label for="prod-modal-categoria" class="form-label text-light small fw-semibold">
                    Categoría <span class="text-danger">*</span>
                  </label>
                  <select
                    id="prod-modal-categoria"
                    v-model="form.category"
                    class="form-select estanco-input"
                    required
                  >
                    <option value="">Seleccionar categoría</option>
                    <option value="Whisky">Whisky</option>
                    <option value="Ron">Ron</option>
                    <option value="Vodka">Vodka</option>
                    <option value="Tequila">Tequila</option>
                    <option value="Aguardiente">Aguardiente</option>
                    <option value="Vino">Vino</option>
                    <option value="Cerveza">Cerveza</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
              </div>

              <!-- URL Imagen -->
              <div class="col-12">
                <div class="form-group">
                  <label for="prod-modal-imagen" class="form-label text-light small fw-semibold">URL de la imagen</label>
                  <input
                    id="prod-modal-imagen"
                    v-model="form.image"
                    type="url"
                    class="form-control estanco-input"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <!-- Descripción -->
              <div class="col-12">
                <div class="form-group">
                  <label for="prod-modal-descripcion" class="form-label text-light small fw-semibold">Descripción</label>
                  <textarea
                    id="prod-modal-descripcion"
                    v-model="form.description"
                    class="form-control estanco-input"
                    rows="3"
                    placeholder="Notas de cata, tamaño, presentación..."
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Alerta de Error -->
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
              {{ type === 'create' ? 'Crear Producto' : 'Guardar Cambios' }}
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { crearProducto, actualizarProducto } from '../services/api'

const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  type: {
    type: String,
    default: 'create' // 'create' o 'edit'
  },
  product: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'saved'])

const form = ref({
  name: '',
  price: 0,
  stock: 0,
  category: '',
  image: '',
  description: ''
})

const errorMsg = ref('')
const saving = ref(false)

// Sincronizar el formulario con el producto prop cuando se abre el modal
watch(() => props.show, (newVal) => {
  if (newVal) {
    errorMsg.value = ''
    if (props.type === 'edit' && props.product) {
      form.value = {
        name: props.product.name || '',
        price: Number(props.product.price) || 0,
        stock: Number(props.product.stock) || 0,
        category: props.product.category || '',
        image: props.product.image || '',
        description: props.product.description || ''
      }
    } else {
      form.value = {
        name: '',
        price: 0,
        stock: 0,
        category: '',
        image: '',
        description: ''
      }
    }
  }
})

function handleClose() {
  emit('close')
}

async function handleSave() {
  // Validaciones del lado del cliente
  if (!form.value.name.trim()) {
    errorMsg.value = 'El nombre del producto es obligatorio.'
    return
  }
  if (!form.value.price || form.value.price <= 0) {
    errorMsg.value = 'El precio debe ser mayor a cero.'
    return
  }
  if (!form.value.category) {
    errorMsg.value = 'La categoría es obligatoria.'
    return
  }
  if (form.value.stock < 0) {
    errorMsg.value = 'El stock no puede ser un número negativo.'
    return
  }

  errorMsg.value = ''
  saving.value = true

  try {
    let result
    if (props.type === 'create') {
      result = await crearProducto({ ...form.value })
    } else {
      result = await actualizarProducto(props.product.id, { ...form.value })
    }
    emit('saved', { type: props.type, data: result })
  } catch (error) {
    errorMsg.value = `Error: ${error.message || 'No se pudo guardar el producto'}`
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
</style>
