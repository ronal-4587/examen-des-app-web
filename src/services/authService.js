/**
 * services/authService.js
 * Servicio de autenticación adaptado para usar api.js y token de sesión.
 * Comentarios en español.
 */

import { validarCredenciales } from './api'

const SESSION_KEY = 'estanco_session'
const TOKEN_KEY = 'authToken'

/**
 * Valida credenciales contra el endpoint de usuarios usando Axios en api.js.
 * Guarda el token de sesión en localStorage con la clave "authToken".
 *
 * @param {string} usuario - Nombre de usuario
 * @param {string} password - Contraseña en texto plano
 * @returns {Promise<Object|null>} Datos de sesión o null
 */
export async function login(usuario, password) {
  const found = await validarCredenciales(usuario, password)

  if (found) {
    // Generar un token simulado
    const token = `mock-jwt-token-for-${found.id}`
    localStorage.setItem(TOKEN_KEY, token)

    // Guardar los datos de sesión para la interfaz
    const sessionData = {
      id: found.id,
      usuario: found.usuario,
      nombre: found.nombre,
      email: found.email,
      rol: found.rol,
      avatar: found.avatar || null,
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
    return sessionData
  }

  return null
}

/**
 * Cierra la sesión eliminando el token y la sesión de localStorage.
 */
export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(SESSION_KEY)
}

/**
 * Retorna los datos de sesión del usuario autenticado, o null si no hay sesión.
 * @returns {Object|null}
 */
export function getSession() {
  const data = localStorage.getItem(SESSION_KEY)
  return data ? JSON.parse(data) : null
}

/**
 * Retorna true si hay un token de sesión activo ("authToken") en localStorage.
 * @returns {boolean}
 */
export function isAuthenticated() {
  return !!localStorage.getItem(TOKEN_KEY)
}
