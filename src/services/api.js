/**
 * services/api.js
 * Servicio de peticiones HTTP con Axios y fallback a LocalStorage.
 * Comentarios en español.
 */

import axios from 'axios'

export const BASE_URL = 'https://6849be72e9af8a6f2b77e697.mockapi.io/api/v1'

// Datos de semilla para fallback offline
const SEED_DATA = {
  usuarios: [
    {
      id: "1",
      nombre: "Jaider Ortega",
      usuario: "Jaider",
      email: "jaider@estancortega.co",
      password: "ortega123",
      rol: "admin",
      avatar: "https://ui-avatars.com/api/?name=Jaider+Ortega&background=d4af37&color=121212&bold=true"
    },
    {
      id: "2",
      nombre: "Administrador",
      usuario: "admin",
      email: "admin@estancortega.co",
      password: "admin123",
      rol: "admin",
      avatar: "https://ui-avatars.com/api/?name=Admin&background=d4af37&color=121212&bold=true"
    },
    {
      id: "3",
      nombre: "María López",
      usuario: "mlopez",
      email: "maria@estancortega.co",
      password: "maria456",
      rol: "usuario",
      avatar: "https://ui-avatars.com/api/?name=Maria+Lopez&background=6c757d&color=fff&bold=true"
    }
  ],
  productos: [
    {
      id: "1",
      name: "Whisky Buchanan's Deluxe 12 Años x 750ml",
      price: 140000,
      category: "Whisky",
      stock: 12,
      description: "Un clásico escocés con notas suaves de cítricos y chocolate. Ideal para compartir.",
      image: "/imagenes/producto_1.png"
    },
    {
      id: "2",
      name: "Whisky Old Parr 12 Años x 750ml",
      price: 135000,
      category: "Whisky",
      stock: 8,
      description: "Suave, maduro y accesible. Sabor característico y aroma intenso.",
      image: "/imagenes/producto_2.png"
    },
    {
      id: "3",
      name: "Aguardiente Antioqueño Sin Azúcar x 750ml",
      price: 45000,
      category: "Aguardiente",
      stock: 30,
      description: "El preferido en Colombia, puro, con sabor anisado y refrescante.",
      image: "/imagenes/producto_3.png"
    },
    {
      id: "4",
      name: "Aguardiente Blanco del Valle Sin Azúcar x 750ml",
      price: 43000,
      category: "Aguardiente",
      stock: 25,
      description: "Tradición del Valle. Suave y sin azúcar para disfrutar helado.",
      image: "/imagenes/producto_4.png"
    },
    {
      id: "5",
      name: "Tequila Don Julio Reposado x 700ml",
      price: 280000,
      category: "Tequila",
      stock: 6,
      description: "Envejecido en roble americano para un acabado sedoso y cálido.",
      image: "/imagenes/producto_5.png"
    },
    {
      id: "6",
      name: "Tequila Jose Cuervo Especial Reposado x 750ml",
      price: 95000,
      category: "Tequila",
      stock: 15,
      description: "El tequila más vendido del mundo. Perfecto para margaritas tradicionales.",
      image: "/imagenes/producto_6.png"
    },
    {
      id: "7",
      name: "Ron Viejo de Caldas 3 Años x 750ml",
      price: 50000,
      category: "Ron",
      stock: 20,
      description: "Ron añejado a gran altura, otorgando un sabor excepcional y equilibrado.",
      image: "/imagenes/producto_7.png"
    },
    {
      id: "8",
      name: "Ron La Hechicera x 700ml",
      price: 195000,
      category: "Ron",
      stock: 7,
      description: "Ron premium colombiano extra añejo. Sin azúcar añadida, con notas a cacao.",
      image: "/imagenes/producto_8.png"
    },
    {
      id: "9",
      name: "Vodka Smirnoff No. 21 x 700ml",
      price: 58000,
      category: "Vodka",
      stock: 18,
      description: "Vodka clásico, triple destilación. Perfecto para mezclar.",
      image: "/imagenes/producto_9.png"
    },
    {
      id: "10",
      name: "Vino Tinto Gato Negro Cabernet x 750ml",
      price: 35000,
      category: "Vino",
      stock: 22,
      description: "Vino chileno con intenso color rubí, aromas a frutos rojos oscuros.",
      image: "/imagenes/producto_10.png"
    },
    {
      id: "11",
      name: "Cerveza Aguila Botella x 330ml",
      price: 3500,
      category: "Cerveza",
      stock: 120,
      description: "Cerveza tipo lager, la más consumida en Colombia. Refrescante y dorada.",
      image: "/imagenes/producto_11.png"
    },
    {
      id: "12",
      name: "Cerveza Poker Lata x 330ml",
      price: 3500,
      category: "Cerveza",
      stock: 100,
      description: "El amigo ideal para parchar. Sabor balanceado y muy refrescante.",
      image: "/imagenes/producto_12.png"
    },
    {
      id: "13",
      name: "Cerveza Club Colombia Dorada x 330ml",
      price: 4500,
      category: "Cerveza",
      stock: 80,
      description: "Cerveza premium colombiana. Malta suave y amargura equilibrada.",
      image: "/imagenes/producto_13.png"
    },
    {
      id: "14",
      name: "Cerveza Corona Extra x 355ml",
      price: 6500,
      category: "Cerveza",
      stock: 60,
      description: "Cerveza mexicana internacional. Símbolo de verano, perfecta con limón.",
      image: "/imagenes/producto_14.png"
    },
    {
      id: "15",
      name: "Cerveza Stella Artois Botella x 330ml",
      price: 6000,
      category: "Cerveza",
      stock: 70,
      description: "Pilsner belga de renombre. Sabor sofisticado e ingredientes selectos.",
      image: "/imagenes/producto_15.png"
    }
  ]
}

// Inicializa LocalStorage si no existe
function initLocalStorage() {
  if (!localStorage.getItem('estanco_usuarios')) {
    localStorage.setItem('estanco_usuarios', JSON.stringify(SEED_DATA.usuarios))
  }
  if (!localStorage.getItem('estanco_productos')) {
    localStorage.setItem('estanco_productos', JSON.stringify(SEED_DATA.productos))
  }
}

// Helper para retraso simulado
const delay = (ms = 150) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * Petición HTTP usando axios con fallback transparente a localStorage
 */
async function axiosRequest(resource, method = 'get', id = null, data = null, params = null) {
  initLocalStorage()
  const storageKey = `estanco_${resource}`
  const url = id ? `${BASE_URL}/${resource}/${id}` : `${BASE_URL}/${resource}`

  try {
    const response = await axios({
      method,
      url,
      data,
      params
    })
    return response.data
  } catch (error) {
    console.warn(`[Axios Fallback] Falló la petición a ${url} (${error.message}). Usando LocalStorage.`);
    await delay()

    let items = JSON.parse(localStorage.getItem(storageKey) || '[]')
    const normalizedMethod = method.toLowerCase()

    if (normalizedMethod === 'get') {
      if (id) {
        const found = items.find(item => String(item.id) === String(id))
        if (!found) throw new Error(`Recurso no encontrado: ${resource} con ID ${id}`)
        return found
      }

      // Filtrado simple por params
      if (params) {
        return items.filter(item => {
          for (const key in params) {
            if (String(item[key]) !== String(params[key])) return false
          }
          return true
        })
      }
      return items
    }

    if (normalizedMethod === 'post') {
      // Obtener nuevo ID
      const newId = String(items.reduce((max, x) => Math.max(max, parseInt(x.id) || 0), 0) + 1)
      const newItem = { ...data, id: newId }
      items.push(newItem)
      localStorage.setItem(storageKey, JSON.stringify(items))
      return newItem
    }

    if (normalizedMethod === 'put') {
      if (!id) throw new Error('ID requerido para actualización')
      const idx = items.findIndex(item => String(item.id) === String(id))
      if (idx === -1) throw new Error(`Recurso no encontrado: ${resource} con ID ${id}`)
      items[idx] = { ...items[idx], ...data }
      localStorage.setItem(storageKey, JSON.stringify(items))
      return items[idx]
    }

    if (normalizedMethod === 'delete') {
      if (!id) throw new Error('ID requerido para eliminación')
      const idx = items.findIndex(item => String(item.id) === String(id))
      if (idx === -1) throw new Error(`Recurso no encontrado: ${resource} con ID ${id}`)
      const deletedItem = items[idx]
      items.splice(idx, 1)
      localStorage.setItem(storageKey, JSON.stringify(items))
      return deletedItem
    }

    throw error
  }
}

// ─── CRUD USUARIOS ───

export async function getUsuarios() {
  try {
    return await axiosRequest('usuarios', 'get')
  } catch (error) {
    console.error('Error en getUsuarios:', error)
    throw error
  }
}

export async function crearUsuario(userData) {
  try {
    return await axiosRequest('usuarios', 'post', null, userData)
  } catch (error) {
    console.error('Error en crearUsuario:', error)
    throw error
  }
}

export async function actualizarUsuario(id, userData) {
  try {
    return await axiosRequest('usuarios', 'put', id, userData)
  } catch (error) {
    console.error('Error en actualizarUsuario:', error)
    throw error
  }
}

export async function eliminarUsuario(id) {
  try {
    return await axiosRequest('usuarios', 'delete', id)
  } catch (error) {
    console.error('Error en eliminarUsuario:', error)
    throw error
  }
}

// ─── CRUD PRODUCTOS ───

export async function getProductos() {
  try {
    return await axiosRequest('productos', 'get')
  } catch (error) {
    console.error('Error en getProductos:', error)
    throw error
  }
}

export async function crearProducto(productData) {
  try {
    return await axiosRequest('productos', 'post', null, productData)
  } catch (error) {
    console.error('Error en crearProducto:', error)
    throw error
  }
}

export async function actualizarProducto(id, productData) {
  try {
    return await axiosRequest('productos', 'put', id, productData)
  } catch (error) {
    console.error('Error en actualizarProducto:', error)
    throw error
  }
}

export async function eliminarProducto(id) {
  try {
    return await axiosRequest('productos', 'delete', id)
  } catch (error) {
    console.error('Error en eliminarProducto:', error)
    throw error
  }
}

// ─── VALIDAR CREDENCIALES ───

export async function validarCredenciales(usuario, password) {
  try {
    // Intentar buscar los usuarios que coincidan con el nombre
    const usuarios = await axiosRequest('usuarios', 'get', null, null, { usuario })
    const found = usuarios.find(
      u => u.usuario === usuario && u.password === password
    )
    return found || null
  } catch (error) {
    console.error('Error en validarCredenciales:', error)
    // Fallback a localStorage directo en caso de fallo crítico
    initLocalStorage()
    const localUsers = JSON.parse(localStorage.getItem('estanco_usuarios') || '[]')
    const found = localUsers.find(
      u => u.usuario === usuario && u.password === password
    )
    return found || null
  }
}
