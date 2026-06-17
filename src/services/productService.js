/**
 * services/productService.js
 * Servicio de productos que actúa como adaptador sobre api.js para compatibilidad de vistas.
 * Comentarios en español.
 */

import {
  getProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from './api'

/**
 * Obtiene todos los productos desde MockAPI usando Axios.
 * @returns {Promise<Array>}
 */
export async function getProducts() {
  return getProductos()
}

/**
 * Crea un nuevo producto usando Axios.
 * @param {Object} productData - { name, category, price, stock, description, image }
 * @returns {Promise<Object>} Producto creado
 */
export async function createProduct(productData) {
  return crearProducto(productData)
}

/**
 * Actualiza un producto existente usando Axios.
 * @param {string|number} id
 * @param {Object} productData - Campos a actualizar
 * @returns {Promise<Object>} Producto actualizado
 */
export async function updateProduct(id, productData) {
  return actualizarProducto(id, productData)
}

/**
 * Elimina un producto por su ID usando Axios.
 * @param {string|number} id
 * @returns {Promise<Object>} Confirmación de eliminación
 */
export async function deleteProduct(id) {
  return eliminarProducto(id)
}

/**
 * Formatea un precio en pesos colombianos (COP).
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price)
}

/**
 * Descuenta el stock de un producto usando Axios.
 * @param {string|number} id - ID del producto
 * @param {number} quantityPurchased - Cantidad comprada a descontar
 * @returns {Promise<Object>} Producto actualizado
 */
export async function updateProductStock(id, quantityPurchased) {
  // Obtener todos los productos y buscar el correspondiente
  const prods = await getProductos()
  const product = prods.find(p => String(p.id) === String(id))
  if (!product) throw new Error(`Producto #${id} no encontrado`)
  const newStock = Math.max(0, product.stock - quantityPurchased)
  return actualizarProducto(id, { stock: newStock })
}
