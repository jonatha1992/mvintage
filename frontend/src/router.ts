import { nextTick } from 'vue'
import { useToast } from 'vue-toastification'
import { applySeo, routeSeo } from './utils/seo'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from './views/shared/HomeView.vue'

import { useAuthStore } from './store/auth';
import { COMPRAS_HABILITADAS } from './config/payments';
import { auth } from './config/index';
import { globalProgressBar } from './composables/useProgressBar';

const routes: RouteRecordRaw[] = [
  { path: '/', component: HomeView },
  { path: '/:pathMatch(.*)*', component: () => import('./views/shared/NotFoundView.vue') },
  { path: '/shop', component: () => import('./views/products/CollectionView.vue') },
  { path: '/product/:id/:name?', component: () => import('./views/products/ProductDetailView.vue') },
  { path: '/cart', component: () => import('./views/cart/CartView.vue') },
  { path: '/checkout', component: () => import('./views/checkout/CheckoutView.vue'), meta: { requiresAuth: true } },
  { path: '/auth', component: () => import('./views/auth/AuthView.vue') },
  { path: '/verify-email', component: () => import('./views/auth/VerifyEmailView.vue') },
  { path: '/contact', component: () => import('./views/shared/ContactView.vue') },
  { path: '/how-to-shop', component: () => import('./views/shared/HowToShopView.vue') },
  { path: '/shipping', component: () => import('./views/shared/ShippingView.vue'), alias: '/retiro' },
  { path: '/terms', component: () => import('./views/shared/TermsView.vue') },
  { path: '/privacy', component: () => import('./views/shared/PrivacyView.vue') },
  { path: '/size-guide', component: () => import('./views/shared/SizeGuideView.vue'), alias: '/guia-de-talles' },
  // Orders routes
  { path: '/orders', component: () => import('./views/orders/OrdersView.vue'), meta: { requiresAuth: true } },
  { path: '/orders/:id', component: () => import('./views/orders/OrderDetailView.vue') },
  { path: '/profile', component: () => import('./views/profile/ProfileView.vue'), meta: { requiresAuth: true } },
  // Payment result routes
  { path: '/payment/return', component: () => import('./views/checkout/PaymentReturnView.vue') },
  { path: '/payment/success', component: () => import('./views/checkout/PaymentSuccessView.vue') },
  { path: '/payment/failure', component: () => import('./views/checkout/PaymentFailureView.vue') },
  { path: '/payment/pending', component: () => import('./views/checkout/PaymentPendingView.vue') },
  { path: '/payment/transfer-instructions', component: () => import('./views/checkout/TransferInstructionsView.vue') },
  { path: '/payment/cash-confirmation', redirect: '/checkout' },
  {
    path: '/admin',
    redirect: '/admin/products'
  },
  {
    path: '/admin/products',
    component: () => import('./views/admin/AdminViewProduct.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/users',
    component: () => import('./views/admin/AdminUserManagementView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/payments',
    component: () => import('./views/admin/AdminPaymentsView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/orders',
    component: () => import('./views/admin/AdminOrdersView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    // Si hay un hash (#section), ir a esa sección
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      };
    }
    // Por defecto, ir al top de la página
    return { top: 0 };
  }
});

// Guard para rutas protegidas
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  // Mostrar progress bar al cambiar de ruta
  if (to.path !== from.path) {
    globalProgressBar.start();
  }

  // Esperar a que se inicialice la autenticación si aún no se ha hecho
  if (authStore.loading) {
    // fetchUserRoles se ejecuta automáticamente después de fetchBackendUser en auth.ts:30
    // No necesitamos llamarlo aquí porque no hay token aún

    await new Promise(resolve => {
      const unsubscribe = auth.onAuthStateChanged((user: any) => {
        unsubscribe();
        resolve(user);
      });
    });
    await authStore.initAuth();
  }

  // Para rutas de admin, asegurar que los roles estén cargados
  if (to.meta.requiresAdmin && authStore.isAuthenticated) {
    // Early return si ya tiene acceso admin y roles cargados
    if (authStore.hasAdminAccess && authStore.userRoles.length > 0) {
      return next();
    }

    // Si no hay roles cargados, intentar cargarlos (con caché)
    if (authStore.userRoles.length === 0) {
      try {
        await authStore.fetchUserRoles(false);
      } catch {
        useToast().error('No se pudieron verificar los permisos de acceso');
      }
    }

    // Verificación final sin logs innecesarios
    if (!authStore.hasAdminAccess) {
      next('/');
      return;
    }
  }

  // Si las compras online están deshabilitadas, redirigir /checkout al carrito
  if (!COMPRAS_HABILITADAS && to.path === '/checkout') {
    next('/cart');
    return;
  }

  // Verificar si la ruta requiere autenticación
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/auth');
  } else if (to.path === '/auth' && authStore.isAuthenticated) {
    // Si el usuario ya está autenticado, redirigir según sus roles
    if (authStore.hasAdminAccess) {
      next('/admin/products');
    } else {
      next('/');
    }
  } else {
    next();
  }
});

// Transición de ruta con View Transitions (sin soporte o con movimiento reducido: sin transición)
let terminarTransicion: (() => void) | null = null;

router.beforeResolve((to, from) => {
  if (
    !document.startViewTransition ||
    from.matched.length === 0 ||
    to.path === from.path ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }
  return new Promise<void>((resolve) => {
    document.startViewTransition(() => {
      resolve();
      return new Promise<void>((fin) => {
        terminarTransicion = fin;
        setTimeout(fin, 1000);
      });
    }).finished.catch((err) => {
      console.warn('ViewTransition interrumpida:', err);
    });
  });
});

// Completar progress bar después de navegar
router.afterEach((to, _from, failure) => {
  if (!failure) applySeo(routeSeo(to.fullPath, !['pro', 'production'].includes(import.meta.env.MODE)));
  globalProgressBar.complete();
  if (terminarTransicion) {
    const fin = terminarTransicion;
    terminarTransicion = null;
    nextTick(fin);
  }
});

export default router;

