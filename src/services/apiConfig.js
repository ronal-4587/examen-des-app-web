/**
 * apiConfig.js
 * Configuración centralizada de la URL base de MockAPI con fallback inteligente a LocalStorage.
 *
 * ⚙️ INSTRUCCIONES PARA CONFIGURAR MOCKAPI:
 * 1. Ve a https://mockapi.io y crea una cuenta gratuita.
 * 2. Crea un nuevo proyecto (ej: "EstancoOrtega").
 * 3. Dentro del proyecto, crea dos recursos:
 *    - "usuarios" con los campos: nombre, usuario, email, password, rol, avatar
 *    - "productos" con los campos: name, category, price, stock, description, image
 * 4. Copia la URL base del proyecto (ej: https://6849be72e9af8a6f2b77e697.mockapi.io/api/v1)
 * 5. Reemplaza el valor de BASE_URL a continuación con tu URL.
 */

// 🔴 REEMPLAZA ESTA URL CON LA DE TU PROYECTO EN MOCKAPI.IO
export const BASE_URL = 'https://6849be72e9af8a6f2b77e697.mockapi.io/api/v1'

// Datos de semilla embebidos para el fallback offline/sin MockAPI configurado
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
      id: 1,
      name: "Whisky Buchanan's Deluxe 12 Años x 750ml",
      price: 140000,
      category: "Whisky",
      stock: 12,
      description: "Un clásico escocés con notas suaves de cítricos y chocolate. Ideal para compartir.",
      image: "/imagenes/producto_1.png"
    },
    {
      id: 2,
      name: "Whisky Old Parr 12 Años x 750ml",
      price: 135000,
      category: "Whisky",
      stock: 8,
      description: "Suave, maduro y accesible. Sabor característico y aroma intenso.",
      image: "/imagenes/producto_2.png"
    },
    {
      id: 3,
      name: "Aguardiente Antioqueño Sin Azúcar x 750ml",
      price: 45000,
      category: "Aguardiente",
      stock: 30,
      description: "El preferido en Colombia, puro, con sabor anisado y refrescante.",
      image: "/imagenes/producto_3.png"
    },
    {
      id: 4,
      name: "Aguardiente Blanco del Valle Sin Azúcar x 750ml",
      price: 43000,
      category: "Aguardiente",
      stock: 25,
      description: "Tradición del Valle. Suave y sin azúcar para disfrutar helado.",
      image: "/imagenes/producto_4.png"
    },
    {
      id: 5,
      name: "Tequila Don Julio Reposado x 700ml",
      price: 280000,
      category: "Tequila",
      stock: 6,
      description: "Envejecido en roble americano para un acabado sedoso y cálido.",
      image: "/imagenes/producto_5.png"
    },
    {
      id: 6,
      name: "Tequila Jose Cuervo Especial Reposado x 750ml",
      price: 95000,
      category: "Tequila",
      stock: 15,
      description: "El tequila más vendido del mundo. Perfecto para margaritas tradicionales.",
      image: "/imagenes/producto_6.png"
    },
    {
      id: 7,
      name: "Ron Viejo de Caldas 3 Años x 750ml",
      price: 50000,
      category: "Ron",
      stock: 20,
      description: "Ron añejado a gran altura, otorgando un sabor excepcional y equilibrado.",
      image: "/imagenes/producto_7.png"
    },
    {
      id: 8,
      name: "Ron La Hechicera x 700ml",
      price: 195000,
      category: "Ron",
      stock: 7,
      description: "Ron premium colombiano extra añejo. Sin azúcar añadida, con notas a cacao.",
      image: "/imagenes/producto_8.png"
    },
    {
      id: 9,
      name: "Vodka Smirnoff No. 21 x 700ml",
      price: 58000,
      category: "Vodka",
      stock: 18,
      description: "Vodka clásico, triple destilación. Perfecto para mezclar.",
      image: "/imagenes/producto_9.png"
    },
    {
      id: 10,
      name: "Vino Tinto Gato Negro Cabernet x 750ml",
      price: 35000,
      category: "Vino",
      stock: 22,
      description: "Vino chileno con intenso color rubí, aromas a frutos rojos oscuros.",
      image: "/imagenes/producto_10.png"
    },
    {
      id: 11,
      name: "Cerveza Aguila Botella x 330ml",
      price: 3500,
      category: "Cerveza",
      stock: 120,
      description: "Cerveza tipo lager, la más consumida en Colombia. Refrescante y dorada.",
      image: "/imagenes/producto_11.png"
    },
    {
      id: 12,
      name: "Cerveza Poker Lata x 330ml",
      price: 3500,
      category: "Cerveza",
      stock: 100,
      description: "El amigo ideal para parchar. Sabor balanceado y muy refrescante.",
      image: "/imagenes/producto_12.png"
    },
    {
      id: 13,
      name: "Cerveza Club Colombia Dorada x 330ml",
      price: 4500,
      category: "Cerveza",
      stock: 80,
      description: "Cerveza premium colombiana. Malta suave y amargura equilibrada.",
      image: "/imagenes/producto_13.png"
    },
    {
      id: 14,
      name: "Cerveza Corona Extra x 355ml",
      price: 6500,
      category: "Cerveza",
      stock: 60,
      description: "Cerveza mexicana internacional. Símbolo de verano, perfecta con limón.",
      image: "/imagenes/producto_14.png"
    },
    {
      id: 15,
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

// Helper para simular retardo de red en el fallback
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * Realiza una petición HTTP a MockAPI.
 * Si falla o no está configurado, usa LocalStorage como fallback transparente.
 *
 * @param {string} resource - 'usuarios' o 'productos'
 * @param {string} path - Ruta adicional (ej: '', '/1', '?usuario=X')
 * @param {Object} options - Opciones de fetch (method, headers, body)
 */
export async function apiRequest(resource, path = '', options = {}) {
  initLocalStorage()
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  const url = `${BASE_URL}/${resource}${cleanPath}`

  let useFallback = false

  try {
    const response = await fetch(url, options)
    if (response.ok) {
      return await response.json()
    }
    // Si da 404 (recurso no creado en MockAPI) o similar, usamos fallback
    if (response.status === 404) {
      console.warn(`[MockAPI] Recurso '${resource}' no encontrado (404) en la URL ${url}. Usando fallback local.`);
      useFallback = true
    } else {
      throw new Error(`Status: ${response.status}`)
    }
  } catch (error) {
    console.warn(`[MockAPI] Error de red al conectar con MockAPI (${error.message}). Usando fallback local.`);
    useFallback = true
  }

  if (useFallback) {
    await delay(150)
    const storageKey = `estanco_${resource}`
    let data = JSON.parse(localStorage.getItem(storageKey) || '[]')

    const method = (options.method || 'GET').toUpperCase()

    // Parsear la ruta para ver si pide un ID
    // Path puede ser como '/1', o '?usuario=Jaider', etc.
    const idMatch = cleanPath.match(/^\/([^?]+)/)
    const id = idMatch ? idMatch[1] : null

    if (method === 'GET') {
      if (id) {
        const item = data.find(x => String(x.id) === String(id))
        if (!item) throw new Error(`Not Found: ${resource} #${id}`)
        return item
      }

      // Filtrado simple por query parameters (para login: ?usuario=X)
      if (cleanPath.includes('?')) {
        const queryParams = new URLSearchParams(cleanPath.split('?')[1])
        return data.filter(item => {
          for (const [key, val] of queryParams.entries()) {
            if (String(item[key]) !== String(val)) return false
          }
          return true
        })
      }

      return data
    }

    if (method === 'POST') {
      const body = JSON.parse(options.body || '{}')
      // Generar nuevo ID único
      const newId = String(data.reduce((max, x) => Math.max(max, parseInt(x.id) || 0), 0) + 1)
      const newItem = { ...body, id: newId }
      data.push(newItem)
      localStorage.setItem(storageKey, JSON.stringify(data))
      return newItem
    }

    if (method === 'PUT') {
      if (!id) throw new Error(`ID requerido para actualización`)
      const body = JSON.parse(options.body || '{}')
      const idx = data.findIndex(x => String(x.id) === String(id))
      if (idx === -1) throw new Error(`Not Found: ${resource} #${id}`)

      data[idx] = { ...data[idx], ...body }
      localStorage.setItem(storageKey, JSON.stringify(data))
      return data[idx]
    }

    if (method === 'DELETE') {
      if (!id) throw new Error(`ID requerido para eliminación`)
      const idx = data.findIndex(x => String(x.id) === String(id))
      if (idx === -1) throw new Error(`Not Found: ${resource} #${id}`)

      const deleted = data[idx]
      data.splice(idx, 1)
      localStorage.setItem(storageKey, JSON.stringify(data))
      return deleted
    }
  }
}
