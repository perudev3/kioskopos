import { createRouter, createWebHistory } from 'vue-router';

import Login from '../views/Login.vue';
import DashboardLayout from '../layouts/DashboardLayout.vue';

const routes = [
  {
    path: '/landing',
    name: 'landing',
    component: () => import('../views/Landing.vue'),
    meta: { title: 'KioPOS | Gestiona tu tienda de forma simple' },
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/catalogo-kiopos/:storeId',
    component: () => import('../views/CatalogoKioPos.vue'),
    meta: { title: 'catalogo' },
  },
  {
    path: '/',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: 'Inicio', requiresAuth: true },
      },
      {
        path: 'sales',
        component: () => import('../views/Sales.vue'),
        meta: { title: 'Ventas', requiresAuth: true },
      },
      {
        path: 'assistant',
        component: () => import('../views/StoreAssistant.vue'),
        meta: { title: 'Asistente KioPOS', requiresAuth: true },
      },
      {
        path: 'advanced',
        component: () => import('../views/AdvancedHub.vue'),
        meta: { title: 'Administración avanzada', requiresAuth: true },
      },
      {
        path: 'business',
        component: () => import('../views/BusinessHub.vue'),
        meta: { title: 'Gestión del negocio', requiresAuth: true },
      },
      {
        path: 'products',
        component: () => import('../views/Products.vue'),
        meta: { title: 'Productos', requiresAuth: true },
      },
      {
        path: 'pos',
        component: () => import('../views/Salepos.vue'),
        meta: { title: 'Punto de Venta', requiresAuth: true },
      },
      {
        path: 'billing', component: () => import('../views/Billing.vue'), meta: { title: 'Facturación electrónica', requiresAuth: true },
      },
      {
        path: 'admin-billing', component: () => import('../views/AdminBilling.vue'), meta: { title: 'Planes y facturación', requiresAuth: true, requiresAdmin: true },
      },
      {
        path: 'users',
        component: () => import('../views/AdminUsers.vue'),
        meta: { title: 'Usuarios', requiresAuth: true },
      },
      {
        path: 'egresos',
        component: () => import('../views/Egresos.vue'),
        meta: { title: 'Egresos', requiresAuth: true },
      },
      {
        path: 'capital',
        component: () => import('../views/Capital.vue'),
        meta: { title: 'Capital', requiresAuth: true },
      },
      {
        path: 'pending-payments',
        alias: '/paymend-pending',
        component: () => import('../views/PendingPayments.vue'),
        meta: { title: 'Pagos pendientes', requiresAuth: true },
      },    
      {
        path: 'product-statistics',
        name: 'product-statistics',
        component: () => import('../views/TopProducts.vue'),
        meta: { title: 'Productos más vendidos', requiresAuth: true },
      },
      {
        path: 'settings',
        component: () => import('../views/Settings.vue'),
        meta: { title: 'Configuraciones', requiresAuth: true },
      },                 
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Guard de navegación adaptado a Laravel Passport (LocalStorage)
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('kiopos_token');
  const userStr = localStorage.getItem('kiopos_user');
  let user = null;
  try { user = userStr ? JSON.parse(userStr) : null; } catch (_) { localStorage.removeItem('kiopos_user'); }

  const isAuthenticated = !!token;

  // Si la ruta requiere autenticación y no hay token, mandar al login
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next('/login');
  }

  if (to.meta.requiresAdmin && user?.role !== 'admin') return next('/');

  // Si ya está logueado y trata de ir al login, redirigir al inicio o usuarios
  if (to.path === '/login' && isAuthenticated) {
    if (user?.role === 'admin') {
      return next('/users');
    }
    return next('/');
  }

  next();
});

export default router;