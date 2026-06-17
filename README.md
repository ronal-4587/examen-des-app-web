# 🥃 Estanco Ortega — Examen Final Desarrollo de Aplicaciones Web

Sistema de gestión de inventario para una licorería, construido con **Vue 3**, **Vue Router 4**, **Bootstrap 5** y **MockAPI**.

[![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?logo=vuedotjs)](https://vuejs.org/)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap)](https://getbootstrap.com/)
[![MockAPI](https://img.shields.io/badge/API-MockAPI.io-FF6B6B)](https://mockapi.io/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?logo=vite)](https://vitejs.dev/)

---

## 👨‍💻 Integrantes

| Nombre | Programa |
|--------|----------|
| Jaider Ortega | Tecnología en Desarrollo de Software — UFPSO / SENA CIES (Ficha 3170067) |

---

## 🏪 Descripción del Negocio

**Estanco Ortega** es una licorería premium ubicada en Norte de Santander, Colombia.  
Esta aplicación es un panel de administración para gestionar el inventario de productos (licores, cervezas, vinos) y los usuarios del sistema.

---

## ⚙️ Configuración de MockAPI (REQUERIDO antes de ejecutar)

> ⚠️ La aplicación consume datos de MockAPI. Debes crear tu propio proyecto.

### Pasos para crear el proyecto en MockAPI:

1. Ve a [https://mockapi.io](https://mockapi.io) y crea una cuenta gratuita.
2. Crea un nuevo proyecto con el nombre **"EstancoOrtega"**.
3. Dentro del proyecto, crea **dos recursos**:

**Recurso 1: `usuarios`**
| Campo | Tipo |
|-------|------|
| `nombre` | String |
| `usuario` | String |
| `email` | String |
| `password` | String |
| `rol` | String |
| `avatar` | String |

**Recurso 2: `productos`**
| Campo | Tipo |
|-------|------|
| `name` | String |
| `category` | String |
| `price` | Number |
| `stock` | Number |
| `description` | String |
| `image` | String |

4. Copia la URL base del proyecto (ej: `https://6849be72e9af8a6f2b77e697.mockapi.io/api/v1`)
5. Pégala en `src/services/apiConfig.js`:

```js
export const BASE_URL = 'https://TU-ID.mockapi.io/api/v1'
```

6. Pobla los recursos con los datos de ejemplo en `public/data/mockapi_seed.json`.

---

## 🚀 Instalación y Ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. Compilar para producción
npm run build
```

---

## 🗂 Estructura del Proyecto

```
segundo-parcial-des-app-web/
├── public/
│   └── data/
│       ├── mockapi_seed.json    # Datos de ejemplo para poblar MockAPI
│       └── products.json        # Referencia de productos (legacy)
├── src/
│   ├── components/              # Componentes reutilizables
│   │   ├── NavbarComponent.vue  # Barra superior + botón logout
│   │   ├── SidebarComponent.vue # Menú lateral con íconos
│   │   ├── FooterComponent.vue  # Pie de página
│   │   └── ProductCardComponent.vue # Tarjeta de producto
│   ├── views/                   # Vistas del sistema
│   │   ├── LoginView.vue        # Formulario de inicio de sesión
│   │   ├── HomeView.vue         # Dashboard con estadísticas
│   │   ├── ProductView.vue      # CRUD de Productos → MockAPI
│   │   └── UsuariosView.vue     # CRUD de Usuarios → MockAPI
│   ├── layouts/                 # Layouts persistentes
│   │   ├── DashboardLayout.vue  # Layout admin (Navbar + Sidebar)
│   │   └── CustomerLayout.vue   # Layout catálogo público
│   ├── router/
│   │   └── index.js             # Rutas + Navigation Guards
│   ├── services/                # Lógica de negocio y API
│   │   ├── apiConfig.js         # URL base de MockAPI (editar aquí)
│   │   ├── authService.js       # Login / Logout / Sesión
│   │   ├── userService.js       # CRUD Usuarios → MockAPI
│   │   ├── productService.js    # CRUD Productos → MockAPI
│   │   └── cartService.js       # Carrito de compras (localStorage)
│   ├── App.vue                  # Punto de entrada + variables CSS
│   └── main.js                  # Bootstrap + Vue Router
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔐 Autenticación (Requerimiento 5.1)

> ⚠️ **Aviso educativo:** Esta validación es únicamente con fines académicos y **no representa un sistema de autenticación seguro**. Las contraseñas se almacenan en texto plano en MockAPI.

**Flujo de autenticación:**
1. El formulario de login envía `GET /usuarios?usuario=X` a MockAPI
2. Se compara la contraseña localmente
3. Si es correcta → se guarda `sessionData` en `localStorage` (sin contraseña)
4. Navigation Guard protege `/dashboard` y rutas hijas
5. Logout limpia `localStorage` y redirige a `/login`

**Credenciales de prueba** (deben existir en MockAPI):
- `Jaider` / `ortega123` → rol: admin
- `admin` / `admin123` → rol: admin

---

## 🛡️ Rutas Protegidas (Requerimiento 5.2)

```js
// Navigation Guard en router/index.js
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next('/login')           // 🔒 Sin sesión → login
  } else if (to.meta.requiresGuest && isAuthenticated()) {
    next('/dashboard')       // ✅ Ya autenticado → dashboard
  } else {
    next()                   // ✔️ Acceso permitido
  }
})
```

| Ruta | Protección |
|------|-----------|
| `/` | Pública (catálogo) |
| `/login` | Solo sin sesión (`requiresGuest`) |
| `/dashboard` | Requiere sesión (`requiresAuth`) |
| `/dashboard/productos` | Requiere sesión |
| `/dashboard/usuarios` | Requiere sesión |

---

## 👥 CRUD de Usuarios (Requerimiento 5.3)

Vista: `UsuariosView.vue` → Endpoint: `GET/POST/PUT/DELETE /usuarios`

| Operación | Método HTTP | Descripción |
|-----------|-------------|-------------|
| Listar | `GET /usuarios` | Tabla con todos los usuarios |
| Crear | `POST /usuarios` | Modal con validaciones |
| Editar | `PUT /usuarios/:id` | Modal pre-rellenado |
| Eliminar | `DELETE /usuarios/:id` | Modal de confirmación |

---

## 📦 CRUD de Productos (Requerimiento 5.4)

Vista: `ProductView.vue` → Endpoint: `GET/POST/PUT/DELETE /productos`

| Operación | Método HTTP | Descripción |
|-----------|-------------|-------------|
| Listar | `GET /productos` | Tabla o tarjetas con búsqueda/filtros |
| Crear | `POST /productos` | Modal con validaciones |
| Editar | `PUT /productos/:id` | Modal pre-rellenado |
| Eliminar | `DELETE /productos/:id` | Modal de confirmación |

---

## 🎨 Diseño Bootstrap 5 (Requerimiento 5.5)

- **Grid responsive**: `col-12 col-md-6 col-lg-3` para todo el layout
- **Tema oscuro**: fondo `#121212` con paneles `#1e1e1e`
- **Paleta dorada**: `#d4af37` como color primario (sobrescribe Bootstrap)
- **Íconos**: Bootstrap Icons en todos los botones y títulos
- **Modales**: custom con animación `modalIn` y backdrop blur
- **Alertas**: `alert-success`, `alert-warning`, `alert-danger` con auto-dismiss
- **Spinners**: `spinner-border` durante operaciones async

---

## 🧩 Componentes Reutilizables

| Componente | Props | Eventos |
|-----------|-------|---------|
| `NavbarComponent` | `session`, `isAdmin` | `toggle-sidebar` |
| `SidebarComponent` | `isOpen` | `close` |
| `FooterComponent` | — | — |
| `ProductCardComponent` | `product` | `ver-detalles`, `editar`, `eliminar` |

---

## 📡 Servicios (Capa de datos)

```js
// authService.js — Autenticación
await login(usuario, password)   // → sesión o null
logout()                          // → limpia localStorage
isAuthenticated()                 // → boolean
getSession()                      // → datos de sesión

// userService.js — CRUD Usuarios
await getUsers()
await createUser(data)
await updateUser(id, data)
await deleteUser(id)

// productService.js — CRUD Productos
await getProducts()
await createProduct(data)
await updateProduct(id, data)
await deleteProduct(id)
formatPrice(price)               // → "$ 45.000"
```

---

## 🤝 Repositorio GitHub

- **Repositorio:** [https://github.com/JaiderOrtega1/examen-des-app-web](https://github.com/JaiderOrtega1/examen-des-app-web)

---

## 📋 Checklist de Requisitos

- [x] **5.1** Login con validación contra MockAPI + token en localStorage + logout
- [x] **5.2** Navigation Guards en Vue Router (requiresAuth / requiresGuest)
- [x] **5.3** CRUD completo de Usuarios contra MockAPI (crear, leer, editar, eliminar)
- [x] **5.4** CRUD completo de Productos contra MockAPI (crear, leer, editar, eliminar)
- [x] **5.5** Bootstrap 5: grid responsive, modales, alertas, íconos, navbar
- [x] **6** Estructura de carpetas organizada (components, views, router, services)
- [x] Alertas Bootstrap para éxito/error en cada operación
- [x] Validaciones en formularios
- [x] Componentes reutilizables
- [x] Código modular con comentarios JSDoc
- [x] Manejo de errores en todas las operaciones async
