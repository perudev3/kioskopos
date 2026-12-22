
<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import api from '../lib/axios';

const router = useRouter();
const route = useRoute();
const open = ref(false);
const role = ref('');
const plan = ref('');
const userId = ref(null);

// Aviso de pedidos nuevos del catálogo
const pendingOrders = ref(0);
let ordersTimer = null;
const loadPendingOrders = async () => {
  if (role.value !== 'kiosk' || document.hidden) return;
  try {
    const { data } = await api.get('/catalog-orders');
    pendingOrders.value = Array.isArray(data) ? data.filter(o => o.status === 'pending').length : 0;
  } catch (_) { /* sin conexión: se reintenta luego */ }
};
const isActive = (path) => route.fullPath === path;

const getUserData = () => {
  try {
    const userStr = localStorage.getItem('kiopos_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      console.log(user.role);
      userId.value = user.id;
      role.value = user.role || 'kiosk';
      plan.value = user.plan || 'basico';
    }
  } catch (err) {
    console.error('Error al obtener datos del usuario:', err);
  }
};

const go = (path) => {
  router.push(path);
  open.value = false;
};

const logout = async () => {
  try {
    await api.post('/logout');
  } catch (err) {
    console.error('Error al cerrar sesión en la API:', err);
  } finally {
    localStorage.removeItem('kiopos_token');
    localStorage.removeItem('kiopos_user');
    router.push('/login');
    open.value = false;
  }
};

const handleClickOutside = (event) => {
  const sidebar = document.querySelector('.sidebar');
  const toggleBtn = document.querySelector('.toggle');

  if (
    sidebar &&
    !sidebar.contains(event.target) &&
    toggleBtn &&
    !toggleBtn.contains(event.target)
  ) {
    open.value = false;
  }
};

watch(route, () => {
  open.value = false;
});

onMounted(() => {
  getUserData();
  loadPendingOrders();
  ordersTimer = setInterval(loadPendingOrders, 60000);
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  clearInterval(ordersTimer);
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
  <!-- SIDEBAR -->
  <aside :class="['sidebar', open ? 'open' : 'closed']">

    <!-- HEADER -->
    <div class="sidebar-header">
      <div class="brand-logo">
        <img src="/logo-sin-fondo.png" alt="KioPOS Logo" />
      </div>
    </div>

    <!-- CONTENIDO DEL MENÚ -->
    <nav class="nav-items">

      <div v-if="role == 'kiosk'" class="nav-section">
        <span class="section-title">VENDER</span>
        <button @click="go('/')" :class="['btn', isActive('/') ? 'active' : '']">
          🏠 Inicio
        </button>
        <button @click="go('/pos')" :class="['btn', isActive('/pos') ? 'active' : '']">
          🛒 Punto de venta
        </button>
        <button @click="go('/sales')" :class="['btn', isActive('/sales') ? 'active' : '']">
          🧾 Ventas
        </button>
        <button @click="go('/pending-payments')" :class="['btn', isActive('/pending-payments') ? 'active' : '']">
          💵 Cobros
        </button>
        <button @click="go('/advanced?tab=orders')" :class="['btn', isActive('/advanced?tab=orders') ? 'active' : '']">
          🛍️ Pedidos<span v-if="pendingOrders" class="count">{{ pendingOrders }}</span>
        </button>
      </div>

      <div v-if="role == 'kiosk'" class="nav-section">
        <span class="section-title">INVENTARIO</span>
        <button @click="go('/products')" :class="['btn', isActive('/products') ? 'active' : '']">
          📦 Productos
        </button>
        <button @click="go('/business')" :class="['btn', isActive('/business') ? 'active' : '']">
          🚚 Compras, clientes y caja
        </button>
        <button @click="go('/advanced')" :class="['btn', isActive('/advanced') ? 'active' : '']">
          🏷️ Lotes y promociones
        </button>
      </div>

      <div v-if="role == 'kiosk'" class="nav-section">
        <span class="section-title">FINANZAS</span>
        <button @click="go('/capital')" :class="['btn', isActive('/capital') ? 'active' : '']">
          🏦 Capital
        </button>
        <button @click="go('/egresos')" :class="['btn', isActive('/egresos') ? 'active' : '']">
          📉 Egresos
        </button>
      </div>

      <div v-if="role == 'kiosk'" class="nav-section">
        <span class="section-title">SISTEMA</span>
        <button @click="go('/assistant')" :class="['btn', isActive('/assistant') ? 'active' : '']">
          ✦ Asistente
        </button>
        <button @click="go('/settings')" :class="['btn', isActive('/settings') ? 'active' : '']">
          ⚙️ Configuración
        </button>
      </div>

      <!-- CATÁLOGO -->
      <div v-if="role == 'kiosk' && plan === 'pro'" class="nav-section">
        <span class="section-title">CATÁLOGO</span>

        <button
          class="btn"
          :disabled="!userId"
          @click="go(`/catalogo-kiopos/${userId}`)"
        >
          {{ userId ? 'Generar Catálogo' : 'Cargando...' }}
        </button>
      </div>

      <!-- ADMIN -->
      <div v-if="role === 'admin'" class="nav-section">
        <span class="section-title">ADMINISTRACIÓN</span>

        <button @click="go('/users')" :class="['btn', route.path === '/users' ? 'active' : '']">
          Usuarios
        </button>
      </div>

    </nav>

    <!-- CERRAR SESIÓN: ZONA FIJA INFERIOR -->
    <div class="sidebar-footer">
      <button class="btn logout" @click="logout">
        <span>🔒</span>
        <span>Cerrar sesión</span>
      </button>
    </div>

  </aside>

  <!-- BARRA INFERIOR (solo celular) -->
  <nav v-if="role === 'kiosk'" class="bottom-nav" aria-label="Accesos principales">
    <button :class="{ on: isActive('/') }" @click="go('/')"><span>🏠</span>Inicio</button>
    <button :class="{ on: isActive('/pos') }" @click="go('/pos')"><span>🛒</span>Vender</button>
    <button :class="{ on: isActive('/products') }" @click="go('/products')"><span>📦</span>Productos</button>
    <button :class="{ on: isActive('/pending-payments') }" @click="go('/pending-payments')"><span>💵</span>Cobros</button>
    <button @click.stop="open = !open">
      <span>☰</span>Más<i v-if="pendingOrders" class="count">{{ pendingOrders }}</i>
    </button>
  </nav>

  <!-- BOTÓN TOGGLE -->
  <button class="toggle" @click="open = !open">
    ☰
  </button>
</template>

<style scoped>
/* SIDEBAR */
.sidebar {
  width: 240px;
  max-width: 80%;
  height: 100vh;
  height: 100dvh;
  box-sizing: border-box;

  background: linear-gradient(180deg, #0b3c5d, #1f5f8b);
  color: #fff;

  position: fixed;
  top: 0;
  left: 0;

  transition: transform 0.3s ease-in-out;
  z-index: 1000;

  display: flex;
  flex-direction: column;

  padding: 20px;
  padding-bottom: max(12px, env(safe-area-inset-bottom));

  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.25);

  overflow: hidden;
}

.sidebar.closed {
  transform: translateX(-100%);
}

/* HEADER */
.sidebar-header {
  height: 56px;
  min-height: 56px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 20px;
  flex-shrink: 0;
}

/* LOGO */
.brand-logo {
  padding: 6px 10px;
  border-radius: 10px;
}

.brand-logo img {
  max-width: 90px;
  height: auto;
  object-fit: contain;
}

/* NAV */
.nav-items {
  display: flex;
  flex-direction: column;
  gap: 12px;

  flex: 1;
  min-height: 0;

  overflow-y: auto;
  overflow-x: hidden;

  padding-bottom: 12px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255,255,255,0.35) transparent;
}

.nav-items::-webkit-scrollbar {
  width: 5px;
}

.nav-items::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.35);
  border-radius: 10px;
}

/* SECCIONES */
.nav-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
  flex-shrink: 0;
}

/* TÍTULO */
.section-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  color: rgba(255,255,255,0.6);
  padding: 0 6px;
  margin-bottom: 4px;
}

/* BOTONES */
.btn {
  display: flex;
  align-items: center;
  gap: 8px;

  width: 100%;
  box-sizing: border-box;

  padding: 12px 16px;

  background: rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  border: none;

  color: #f8fafc;
  font-size: 15px;
  font-weight: 500;

  cursor: pointer;
  transition: all 0.2s ease;

  text-align: left;
  flex-shrink: 0;
}

.btn.active { background: rgba(41,182,232,.28); box-shadow: inset 3px 0 #29b6e8; color: #fff; }
.btn:hover {
  background: rgba(255, 255, 255, 0.18);
  transform: translateX(3px);
}

/* FOOTER: SIEMPRE VISIBLE */
.sidebar-footer {
  flex-shrink: 0;
  width: 100%;

  padding-top: 12px;
  margin-top: auto;
}

/* LOGOUT */
.logout {
  min-height: 48px;
  justify-content: center;

  background: #ef4444;
  font-weight: 600;
}

.logout:hover {
  background: #dc2626;
}

/* TOGGLE */
.toggle {
  position: fixed;
  top: 8px;
  left: 14px;
  z-index: 1100;

  background: #1fa2c1;
  color: #fff;

  border: none;
  width: 42px;
  height: 42px;

  font-size: 20px;
  border-radius: 12px;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  backdrop-filter: blur(6px);

  transition: all 0.25s ease;
}

.toggle:hover {
  background: #0ea5e9;
  transform: scale(1.05);
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .sidebar {
    width: 200px;
    max-width: 85%;
    padding: 18px;
    padding-bottom: max(12px, env(safe-area-inset-bottom));
  }

  .brand-logo img {
    max-width: 80px;
    margin-top: 18px;
  }

  .btn {
    font-size: 14px;
    padding: 10px 14px;
  }

  .logout {
    min-height: 46px;
  }
}

/* AVISO Y BARRA INFERIOR */
.count {
  margin-left: auto;
  min-width: 20px;
  padding: 1px 6px;
  border-radius: 999px;
  background: #ef4444;
  color: #fff;
  font-size: 12px;
  font-style: normal;
  font-weight: 700;
  text-align: center;
}

.bottom-nav { display: none; }

@media (max-width: 768px) {
  .bottom-nav {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 900;
    background: #fff;
    border-top: 1px solid #e5e7eb;
    padding: 6px 4px max(6px, env(safe-area-inset-bottom));
  }

  .bottom-nav button {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    background: none;
    border: none;
    color: #64748b;
    font-size: 12px;
    font-weight: 600;
    padding: 4px 0;
  }

  .bottom-nav button span { font-size: 20px; line-height: 1.2; }
  .bottom-nav button.on { color: #0b3c5d; background: #e0f2fe; border-radius: 10px; }
  .bottom-nav .count { position: absolute; top: 0; right: 14%; }
}

/* PANTALLAS MUY BAJAS */
@media (max-height: 500px) {
  .sidebar {
    padding-top: 10px;
  }

  .sidebar-header {
    height: 40px;
    min-height: 40px;
    margin-bottom: 10px;
  }

  .brand-logo img {
    max-width: 65px;
    margin-top: 0;
  }

  .nav-section {
    margin-bottom: 10px;
  }

  .nav-items {
    gap: 6px;
  }

  .sidebar-footer {
    padding-top: 8px;
  }
}
</style>
