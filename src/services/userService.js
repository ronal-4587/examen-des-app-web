/**
 * services/userService.js
 * Servicio de usuarios que actúa como adaptador sobre api.js para compatibilidad de vistas.
 * Comentarios en español.
 */

import {
  getUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} from './api'

/**
 * Obtiene todos los usuarios desde MockAPI usando Axios.
 * @returns {Promise<Array>}
 */
export async function getUsers() {
  return getUsuarios()
}

/**
 * Crea un nuevo usuario en MockAPI usando Axios.
 * @param {Object} userData - { nombre, usuario, email, password, rol, avatar }
 * @returns {Promise<Object>} Usuario creado
 */
export async function createUser(userData) {
  return crearUsuario(userData)
}

/**
 * Actualiza un usuario existente usando Axios.
 * @param {string|number} id
 * @param {Object} userData - Campos a actualizar
 * @returns {Promise<Object>} Usuario actualizado
 */
export async function updateUser(id, userData) {
  return actualizarUsuario(id, userData)
}

/**
 * Elimina un usuario por su ID usando Axios.
 * @param {string|number} id
 * @returns {Promise<Object>} Confirmación de eliminación
 */
export async function deleteUser(id) {
  return eliminarUsuario(id)
}
