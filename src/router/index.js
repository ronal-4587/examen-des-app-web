/**
 * router/index.js
 * Configuración de vue-router con rutas hijas para el Dashboard.
 *
 * Navigation Guards:
 * - requiresAuth: redirige a /login si no hay token en localStorage ("authToken")
 * - requiresGuest: redirige a /dashboard si ya hay sesión activa
 * - redirección en /: si el usuario está autenticado, redirige a /dashboard
 *
 * Comentarios en español.
 */

import { createRouter, createWebHashHistory } from 'vue-router'
import { isAuthenticated } from '../services/authService'

// ─── Vistas del Dashboard (Administrador) ─────────────────────────────────────
import Login from '../views/Login.vue'
import DashboardLayout from '../layouts/DashboardLayout.vue'
import HomeView from '../views/HomeView.vue'
import Productos from '../views/Productos.vue'
import Usuarios from '../views/Usuarios.vue'

// ─── Vistas del Cliente (Catálogo público) ────────────────────────────────────
import CustomerLayout from '../layouts/CustomerLayout.vue'
import CustomerCatalogView from '../views/CustomerCatalogView.vue'
import CartView from '../views/CartView.vue'

const routes = [
  // ── Ruta raíz: catálogo público (no requiere autenticación) ──
  {
    path: '/',
    component: CustomerLayout,
    children: [
      {
        path: '',
        name: 'Catalog',
        component: CustomerCatalogView,
      },
      {
        path: 'cart',
        name: 'Cart',
        component: CartView,
      },
    ],
  },

  // ── Login: público, solo accesible si NO hay sesión ──
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresGuest: true },
  },

  // ── Dashboard: rutas protegidas con autenticación ──
  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: HomeView,
      },
      {
        // CRUD de Productos (protegido con alias /productos)
        path: 'productos',
        alias: '/productos',
        name: 'Productos',
        component: Productos,
        meta: { requiresAuth: true },
      },
      {
        // CRUD de Usuarios (protegido con alias /usuarios)
        path: 'usuarios',
        alias: '/usuarios',
        name: 'Usuarios',
        component: Usuarios,
        meta: { requiresAuth: true },
      },
    ],
  },

  // ── Redirección comodín para rutas desconocidas ──
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

/**
 * Navigation Guard Global (beforeEach).
 * Lógica:
 * 1. Si la ruta requiere autenticación y el usuario no está logueado → redirige a /login.
 * 2. Si la ruta requiere ser invitado y el usuario está logueado → redirige a /dashboard.
 * 3. Si se accede a la raíz '/' y el usuario está logueado → redirige a /dashboard.
 * 4. De lo contrario, permite el acceso normal.
 */
router.beforeEach((to, from, next) => {
  const authenticated = isAuthenticated()

  if (to.meta.requiresAuth && !authenticated) {
    // 🔒 Ruta protegida y no autenticado
    next('/login')
  } else if (to.meta.requiresGuest && authenticated) {
    // ✅ Ya autenticado, evitar volver a login
    next('/dashboard')
  } else if (to.path === '/' && authenticated) {
    // ✅ Redirección correcta según autenticación en la raíz
    next('/dashboard')
  } else {
    next()
  }
})

export default router
