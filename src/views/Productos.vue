<template>
  <!-- Productos.vue: Vista de gestión de productos usando ModalProducto.vue y api.js. Rúbrica: Productos.vue -->
  <div class="p-4">

    <!-- Encabezado -->
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <div>
        <h2 class="text-primary fw-bold mb-1">
          <i class="bi bi-box-seam-fill me-2"></i>Gestión de Productos
        </h2>
        <p class="text-light mb-0 small" style="opacity: 0.85;">
          CRUD en tiempo real contra MockAPI — {{ products.length }} productos registrados
        </p>
      </div>
      <button class="btn btn-primary fw-semibold text-dark" @click="openCreateModal" id="btn-nuevo-producto">
        <i class="bi bi-plus-lg me-2"></i>Nuevo Producto
      </button>
    </div>

    <!-- Barra de búsqueda y filtros -->
    <div class="row g-2 mb-4">
      <div class="col-12 col-md-6">
        <div class="input-group">
          <span class="input-group-text bg-dark border-secondary text-primary">
            <i class="bi bi-search"></i>
          </span>
          <input
            v-model="searchQuery"
            type="text"
            class="form-control estanco-input"
            placeholder="Buscar producto por nombre..."
            id="input-buscar-producto"
          />
        </div>
      </div>
      <div class="col-6 col-md-3">
        <select v-model="filterCategory" class="form-select estanco-input" id="select-categoria">
          <option value="">Todas las categorías</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>
      <div class="col-6 col-md-3">
        <div class="btn-group w-100">
          <button
            :class="['btn btn-sm', viewMode === 'table' ? 'btn-primary text-dark' : 'btn-outline-secondary']"
            @click="viewMode = 'table'"
            id="btn-vista-tabla"
          >
            <i class="bi bi-table me-1"></i>Tabla
          </button>
          <button
            :class="['btn btn-sm', viewMode === 'cards' ? 'btn-primary text-dark' : 'btn-outline-secondary']"
            @click="viewMode = 'cards'"
            id="btn-vista-tarjetas"
          >
            <i class="bi bi-grid me-1"></i>Tarjetas
          </button>
        </div>
      </div>
    </div>

    <!-- Alertas de operaciones (éxito / error) (Dismissible de Bootstrap) -->
    <div
      v-if="toast.show"
      :class="['alert', `alert-${toast.type}`, 'alert-dismissible', 'fade', 'show', 'd-flex', 'align-items-center', 'gap-2', 'py-2']"
      role="alert"
      id="alert-productos"
    >
      <i :class="['bi', toast.type === 'success' ? 'bi-check-circle-fill' : toast.type === 'warning' ? 'bi-exclamation-circle-fill' : 'bi-exclamation-triangle-fill']"></i>
      <span>{{ toast.message }}</span>
      <button type="button" class="btn-close" @click="toast.show = false" aria-label="Close"></button>
    </div>

    <!-- Spinner de carga inicial -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary mb-3" role="status" style="width:3rem;height:3rem;">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="text-light" style="opacity:0.75">Cargando productos desde MockAPI...</p>
    </div>

    <!-- Vista en TABLA -->
    <div v-else-if="viewMode === 'table'" class="dashboard-panel">
      <div class="table-responsive">
        <table class="table table-dark table-hover align-middle mb-0" id="tabla-productos">
          <thead>
            <tr>
              <th class="text-primary">#</th>
              <th class="text-primary">Imagen</th>
              <th class="text-primary">Nombre</th>
              <th class="text-primary d-none d-md-table-cell">Categoría</th>
              <th class="text-primary">Precio</th>
              <th class="text-primary d-none d-md-table-cell">Stock</th>
              <th class="text-primary text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="filteredProducts.length === 0">
              <td colspan="7" class="text-center text-light py-5" style="opacity: 0.85;">
                <i class="bi bi-inbox fs-1 d-block mb-2 text-primary"></i>
                No se encontraron productos
              </td>
            </tr>
            <tr v-for="product in filteredProducts" :key="product.id">
              <td class="text-light fw-semibold" style="opacity:0.7">{{ product.id }}</td>
              <td>
                <img
                  :src="product.image || '/imagenes/placeholder.png'"
                  :alt="product.name"
                  class="product-thumb"
                  @error="e => e.target.src = 'https://placehold.co/44x44/2a2a2a/d4af37?text=📦'"
                />
              </td>
              <td class="text-light fw-semibold" style="max-width:200px">
                <div class="text-truncate" :title="product.name">{{ product.name }}</div>
              </td>
              <td class="d-none d-md-table-cell">
                <span class="badge" style="background:rgba(212,175,55,0.2);color:#d4af37">
                  {{ product.category }}
                </span>
              </td>
              <td class="text-light fw-semibold">{{ formatPrice(product.price) }}</td>
              <td class="d-none d-md-table-cell">
                <span :class="['badge', Number(product.stock) > 10 ? 'bg-success' : Number(product.stock) > 0 ? 'bg-warning text-dark' : 'bg-danger']">
                  {{ product.stock }}
                </span>
              </td>
              <td class="text-center">
                <div class="d-flex gap-1 justify-content-center">
                  <button
                    class="btn btn-sm btn-outline-info"
                    @click="openDetailModal(product)"
                    title="Ver detalles"
                    :id="`btn-ver-${product.id}`"
                  >
                    <i class="bi bi-eye"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-outline-warning"
                    @click="openEditModal(product)"
                    title="Editar"
                    :id="`btn-editar-prod-${product.id}`"
                  >
                    <i class="bi bi-pencil-fill"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click="confirmDelete(product)"
                    title="Eliminar"
                    :id="`btn-eliminar-prod-${product.id}`"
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

    <!-- Vista en TARJETAS -->
    <div v-else class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-3">
      <div v-for="product in filteredProducts" :key="product.id" class="col">
        <ProductCardComponent
          :product="product"
          @ver-detalles="openDetailModal"
          @editar="openEditModal"
          @eliminar="confirmDelete({ id: $event })"
        />
      </div>
      <div v-if="filteredProducts.length === 0" class="col-12 text-center text-light py-5" style="opacity:0.85">
        <i class="bi bi-inbox fs-1 d-block mb-2"></i>No se encontraron productos
      </div>
    </div>

    <!-- Modal Reutilizable para Crear / Editar Producto (Bootstrap 5) -->
    <ModalProducto
      :show="modal.show"
      :type="modal.type"
      :product="selectedProduct"
      @close="closeModal"
      @saved="handleProductSaved"
    />

    <!-- ====== MODAL VER DETALLES (Bootstrap 5 Classes) ====== -->
    <div
      v-if="modal.showDetail"
      class="modal fade show"
      style="display: block; background: rgba(0, 0, 0, 0.75); backdrop-filter: blur(4px);"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      @click.self="closeModal"
      id="modal-detalle-producto"
    >
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content bg-dark border-secondary text-light">
          <div class="modal-header border-secondary">
            <h5 class="modal-title text-primary"><i class="bi bi-eye me-2"></i>Detalles del Producto</h5>
            <button type="button" class="btn-close btn-close-white" @click="closeModal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center" v-if="selectedProduct">
            <img
              :src="selectedProduct.image || 'https://placehold.co/150x150/2a2a2a/d4af37?text=📦'"
              :alt="selectedProduct.name"
              class="detail-img mb-3"
              @error="e => e.target.src = 'https://placehold.co/150x150/2a2a2a/d4af37?text=📦'"
            />
            <h5 class="text-primary">{{ selectedProduct.name }}</h5>
            <p class="text-light small mb-3" style="opacity:0.85">{{ selectedProduct.description }}</p>
            
            <div class="row g-2 text-start">
              <div class="col-6">
                <div class="detail-stat">
                  <div class="text-light small mb-1" style="opacity:0.7">Precio</div>
                  <div class="text-light fw-bold">{{ formatPrice(selectedProduct.price) }}</div>
                </div>
              </div>
              <div class="col-6">
                <div class="detail-stat">
                  <div class="text-light small mb-1" style="opacity:0.7">Stock</div>
                  <div class="text-light fw-bold">{{ selectedProduct.stock }} unidades</div>
                </div>
              </div>
              <div class="col-6">
                <div class="detail-stat">
                  <div class="text-light small mb-1" style="opacity:0.7">Categoría</div>
                  <div class="text-light fw-bold">{{ selectedProduct.category }}</div>
                </div>
              </div>
              <div class="col-6">
                <div class="detail-stat">
                  <div class="text-light small mb-1" style="opacity:0.7">ID en MockAPI</div>
                  <div class="text-light fw-bold">#{{ selectedProduct.id }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer border-secondary">
            <button type="button" class="btn btn-secondary btn-sm" @click="closeModal">Cerrar</button>
            <button type="button" class="btn btn-warning btn-sm text-dark fw-semibold" @click="openEditModal(selectedProduct)">
              <i class="bi bi-pencil me-1"></i>Editar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ====== MODAL CONFIRMAR ELIMINACIÓN (Bootstrap 5 Classes) ====== -->
    <div
      v-if="modal.showDelete"
      class="modal fade show"
      style="display: block; background: rgba(0, 0, 0, 0.75); backdrop-filter: blur(4px);"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      @click.self="closeModal"
      id="modal-confirmar-eliminar-prod"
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
            <p class="text-light mb-2">
              ¿Estás seguro de que deseas eliminar el producto
              <strong class="text-primary">{{ selectedProduct?.name }}</strong>?
            </p>
            <p class="text-light small mb-0" style="opacity:0.75">
              Esta acción no se puede deshacer y ejecutará un DELETE en MockAPI.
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
              :disabled="deletingProduct"
              id="btn-confirmar-eliminar-prod"
            >
              <span v-if="deletingProduct">
                <span class="spinner-border spinner-border-sm me-2"></span>Eliminando...
              </span>
              <span v-else>
                <i class="bi bi-trash me-2"></i>Sí, eliminar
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
import ProductCardComponent from '../components/ProductCardComponent.vue'
import ModalProducto from '../components/ModalProducto.vue'
import {
  getProductos, eliminarProducto
} from '../services/api'
import { formatPrice } from '../services/productService'

// ─── Estado reactivo ──────────────────────────────────────────────────────────
const products = ref([])
const loading = ref(true)
const deletingProduct = ref(false)
const searchQuery = ref('')
const filterCategory = ref('')
const viewMode = ref('table')
const selectedProduct = ref(null)

// Control de modales
const modal = ref({ show: false, type: 'create', showDetail: false, showDelete: false })

// Estado de notificaciones (toast/alert)
const toast = ref({ show: false, message: '', type: 'success' })

// ─── Computados ───────────────────────────────────────────────────────────────

const filteredProducts = computed(() =>
  products.value.filter(p => {
    const matchSearch = (p.name || '').toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchCat = !filterCategory.value || p.category === filterCategory.value
    return matchSearch && matchCat
  })
)

const categories = computed(() => [...new Set(products.value.map(p => p.category).filter(Boolean))])

// Carga inicial al montar
onMounted(async () => {
  await loadProducts()
})

async function loadProducts() {
  loading.value = true
  try {
    products.value = await getProductos()
  } catch (e) {
    showToast(`Error al cargar productos: ${e.message}`, 'danger')
  } finally {
    loading.value = false
  }
}

function showToast(message, type = 'success') {
  toast.value = { show: true, message, type }
  setTimeout(() => { toast.value.show = false }, 4000)
}

function closeModal() {
  modal.value.show = false
  modal.value.showDetail = false
  modal.value.showDelete = false
  selectedProduct.value = null
}

function openCreateModal() {
  selectedProduct.value = null
  modal.value.type = 'create'
  modal.value.show = true
}

function openEditModal(product) {
  selectedProduct.value = product
  modal.value.type = 'edit'
  modal.value.showDetail = false
  modal.value.show = true
}

function openDetailModal(product) {
  selectedProduct.value = product
  modal.value.showDetail = true
}

function confirmDelete(product) {
  selectedProduct.value = products.value.find(p => p.id === (product.id || product)) || product
  modal.value.showDelete = true
}

// Recibe la confirmación del modal hijo para refrescar la tabla y avisar al usuario
function handleProductSaved({ type, data }) {
  if (type === 'create') {
    products.value.push(data)
    showToast(`Producto "${data.name}" creado correctamente con éxito.`, 'success')
  } else {
    const idx = products.value.findIndex(p => p.id === data.id)
    if (idx !== -1) {
      products.value[idx] = data
    }
    showToast(`Producto "${data.name}" actualizado correctamente.`, 'success')
  }
  closeModal()
}

async function deleteConfirmed() {
  if (!selectedProduct.value) return
  deletingProduct.value = true
  try {
    await eliminarProducto(selectedProduct.value.id)
    products.value = products.value.filter(p => p.id !== selectedProduct.value.id)
    showToast(`Producto "${selectedProduct.value.name}" eliminado correctamente.`, 'warning')
    closeModal()
  } catch (e) {
    showToast(`Error al eliminar: ${e.message}`, 'danger')
    closeModal()
  } finally {
    deletingProduct.value = false
  }
}
</script>

<style scoped>
.dashboard-panel {
  background-color: #1e1e1e;
  border: 1px solid #333;
  border-radius: 12px;
  overflow: hidden;
}
.table-dark { background-color: transparent; }
.table-dark td, .table-dark th { border-color: #2a2a2a; }

.product-thumb {
  width: 44px;
  height: 44px;
  object-fit: contain;
  border-radius: 6px;
  background: #fff;
}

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
.estanco-input::placeholder { color: #666; }
.estanco-input option { background: #2a2a2a; color: #f5f5f5; }
.input-group-text { color: #d4af37; background: #2a2a2a; border-color: #444; }

.detail-img {
  width: 150px;
  height: 150px;
  object-fit: contain;
  background: #fff;
  border-radius: 12px;
}
.detail-stat {
  background: #2a2a2a;
  border-radius: 8px;
  padding: 0.6rem 0.8rem;
}
</style>
