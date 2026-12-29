<template>
  <div class="kiopos-catalog" :class="{ 'is-customer': canOrder }">

    <!-- ══ BLOBS BG ══ -->
    <div class="blob b1"></div>
    <div class="blob b2"></div>
    <div class="blob b3"></div>

    <!-- ══ HEADER ══ -->
    <header class="hdr">
      <div class="hero">
        <div class="hero-top">
          <div class="logo-box">
            <img src="/logo-sin-fondo.png" alt="KioPOS" class="logo-img" />
          </div>

          <div class="header-actions">
            <div class="live-badge">
              <span class="live-dot"></span>
              Abierto ahora
            </div>

            <!-- ── Botones Compartir y Generar QR (solo visibles para el dueño dentro de la app) ── -->
            <button v-if="isOwner" class="share-catalog-btn" @click="shareCatalog" title="Compartir catálogo">
              <span>🔗</span> Compartir Catálogo
            </button>

            <button v-if="isOwner" class="share-catalog-btn" @click="showCatalogQr" title="Generar código QR del catálogo">
              <span>📱</span> Código QR
            </button>
          </div>
        </div>

        <div class="store-info">
          <div class="powered">Catálogo Virtual</div>
          <h1 class="store-name">{{ storeName }}</h1>
          <p class="store-tagline">{{ storeTagline }}</p>
        </div>

        <div class="hero-chips" v-if="canOrder">
          <span class="hero-chip">🛒 Arma tu pedido</span>
          <span class="hero-chip">💬 Envíalo por WhatsApp</span>
        </div>
      </div>
    </header>

    <!-- ══ BÚSQUEDA (se queda fija al bajar) ══ -->
    <div class="search-bar">
      <div class="search-wrap">
        <input
          type="text"
          class="search-input"
          placeholder="Buscar producto..."
          v-model="searchQuery"
        />
        <i class="search-icon">🔍</i>
        <button
          v-if="searchQuery"
          type="button"
          class="search-clear"
          @click="searchQuery = ''"
          aria-label="Borrar búsqueda"
        >✕</button>
      </div>
    </div>

    <!-- ══ CATALOG ══ -->
    <section class="catalog-section">
      <div class="section-label">
        <span class="lbl-dot"></span>
        <span>{{ activeFilter === 'all' ? 'Todos los productos' : activeFilter }}</span>
        <span class="lbl-line"></span>
        <span class="lbl-count" v-if="!isLoading">{{ filteredProducts.length }}</span>
      </div>

      <!-- cargando -->
      <div class="catalog-grid" v-if="isLoading">
        <div class="skeleton-card" v-for="n in 6" :key="n">
          <div class="sk sk-img"></div>
          <div class="sk sk-line"></div>
          <div class="sk sk-line short"></div>
          <div class="sk sk-btn"></div>
        </div>
      </div>

      <div class="catalog-grid" v-else-if="filteredProducts.length > 0">
        <article
          class="product-card"
          v-for="(p, i) in visibleProducts"
          :key="p.id"
          :class="{ 'in-cart': canOrder && qtyOf(p), 'sold-out': Number(p.stock) <= 0 }"
          :style="{ animationDelay: Math.min(i % PAGE_SIZE, 12) * 0.04 + 's' }"
        >
          <!-- image -->
          <div class="product-img-wrap">
            <img
              v-if="p.image_url"
              :src="getImageUrl(p.image_url)"
              :alt="p.name"
              class="product-img"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="img-placeholder">{{ p.emoji || '📦' }}</div>

            <div class="badge-top">
              <span
                v-for="b in p.badges || []"
                :key="b"
                class="badge-pill"
                :class="b"
              >{{ badgeLabel(b) }}</span>
            </div>

            <div class="stock-corner" :class="stockStatus(p).cls">
              {{ stockStatus(p).label }}
            </div>
          </div>

          <!-- body -->
          <div class="product-body">
            <div class="product-name">{{ p.name }}</div>

            <div class="stock-row">
              <span class="status-dot" :class="stockStatus(p).dot"></span>
              <span class="stock-lbl">Stock: {{ stockText(p) }}</span>
            </div>

            <div class="product-footer">
              <span class="price-caption">Precio</span>
              <div class="price-main">
                {{ fmt(p.sale_price) }}<span v-if="isWeight(p)" class="per-kg"> /kg</span>
              </div>
            </div>

            <!-- ── PEDIDO: solo para el cliente ── -->
            <div class="order-row" v-if="canOrder">
              <button
                v-if="!qtyOf(p)"
                type="button"
                class="add-btn"
                :disabled="Number(p.stock) <= 0"
                @click="addToCart(p)"
              >
                {{ Number(p.stock) <= 0 ? 'Agotado' : '＋ Agregar' }}
              </button>

              <div v-else class="stepper">
                <button type="button" class="step-btn" @click="changeQty(p, -1)" aria-label="Quitar">−</button>
                <div class="step-qty">
                  <strong>{{ fmtQty(p, qtyOf(p)) }}</strong>
                  <small>{{ fmt(lineTotal(p)) }}</small>
                </div>
                <button type="button" class="step-btn" @click="changeQty(p, 1)" aria-label="Agregar">+</button>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="empty-state" v-else>
        <div class="empty-icon">🔍</div>
        <p>No encontramos productos con ese criterio.</p>
      </div>

      <!-- ══ CARGA PROGRESIVA ══ -->
      <div v-if="!isLoading && hasMore" ref="sentinel" class="load-more">
        <span class="spinner"></span>
        <button type="button" class="load-more-btn" @click="loadMore">Ver más productos</button>
        <small>Mostrando {{ visibleProducts.length }} de {{ filteredProducts.length }}</small>
      </div>
    </section>

    <!-- ══ BOTÓN FLOTANTE DEL PEDIDO ══ -->
    <button v-if="canOrder && cartLines.length && !showCart" class="cart-fab" @click="openCart">
      <span class="fab-left">
        <span class="fab-icon">🛒</span>
        <span class="fab-count">{{ cartLines.length }}</span>
      </span>
      <span class="fab-text">Ver mi pedido</span>
      <span class="fab-total">{{ fmt(cartTotal) }}</span>
    </button>

    <!-- ══ PANEL DEL PEDIDO ══ -->
    <div v-if="canOrder && showCart" class="sheet-backdrop" @click.self="showCart = false">
      <div class="sheet">
        <div class="sheet-grip"></div>
        <div class="sheet-head">
          <div>
            <h3>🛒 Mi pedido</h3>
            <p>{{ cartLines.length }} producto(s) · se enviará por WhatsApp a {{ storeName }}</p>
          </div>
          <button class="sheet-close" @click="showCart = false" aria-label="Cerrar">✕</button>
        </div>

        <div class="sheet-body">
          <div v-if="!cartLines.length" class="sheet-empty">
            Tu pedido está vacío. Agrega productos del catálogo.
          </div>

          <div v-for="l in cartLines" :key="l.p.id" class="line">
            <div class="line-img">
              <img v-if="l.p.image_url" :src="getImageUrl(l.p.image_url)" :alt="l.p.name" />
              <span v-else>{{ l.p.emoji || '📦' }}</span>
            </div>

            <div class="line-info">
              <div class="line-name">{{ l.p.name }}</div>
              <div class="line-price">
                {{ fmt(l.p.sale_price) }}<span v-if="isWeight(l.p)"> /kg</span>
              </div>

              <div class="line-controls">
                <button class="step-btn sm" @click="changeQty(l.p, -1)">−</button>

                <!-- Productos por kilo: se escribe en gramos -->
                <div v-if="isWeight(l.p)" class="grams-box">
                  <input
                    type="number"
                    inputmode="numeric"
                    min="1"
                    step="50"
                    :value="Math.round(l.qty * 1000)"
                    @change="setGrams(l.p, $event.target.value)"
                  />
                  <span>g</span>
                </div>
                <span v-else class="unit-qty">{{ l.qty }} und</span>

                <button class="step-btn sm" @click="changeQty(l.p, 1)">+</button>
              </div>
            </div>

            <div class="line-right">
              <div class="line-total">{{ fmt(l.total) }}</div>
              <button class="line-del" @click="removeItem(l.p)" aria-label="Eliminar">🗑</button>
            </div>
          </div>

          <template v-if="cartLines.length">
            <label class="f-field">
              <span>Tu nombre</span>
              <input v-model="customerName" type="text" placeholder="Ej: María Pérez" autocomplete="name" />
            </label>

            <label class="f-field">
              <span>Tu teléfono (opcional)</span>
              <input v-model="customerPhone" type="tel" placeholder="Ej: 987 654 321" autocomplete="tel" />
            </label>

            <label class="f-field">
              <span>Nota para la bodega (opcional)</span>
              <textarea v-model="orderNote" rows="2" placeholder="Ej: Paso a recoger a las 6 pm / entregar en…"></textarea>
            </label>
          </template>
        </div>

        <div class="sheet-foot" v-if="cartLines.length">
          <div class="total-row">
            <span>Total estimado</span>
            <strong>{{ fmt(cartTotal) }}</strong>
          </div>
          <div class="foot-actions">
            <button class="btn-clear" @click="clearCart">Vaciar</button>
            <button class="btn-wa" :disabled="sending" @click="sendOrder">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.5 3.5A11.8 11.8 0 0 0 12 0a11.9 11.9 0 0 0-10.2 17.9L0 24l6.3-1.7A11.9 11.9 0 0 0 12 24a11.9 11.9 0 0 0 8.5-20.5zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.4-7.3c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-1 1.1-.4.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6a.6.6 0 0 0 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.4 3.4 14.7 14.7 0 0 0 5.6 4.9c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/>
              </svg>
              {{ sending ? 'Enviando…' : 'Enviar pedido por WhatsApp' }}
            </button>
          </div>
          <p class="foot-hint">Se abrirá WhatsApp con tu pedido listo. Solo presiona enviar.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { resolveImageUrl as getImageUrl } from '../lib/images';
import api from '../lib/axios';
import Swal from 'sweetalert2';

/* =========================================================
   CONFIGURACIÓN
   El número de WhatsApp de la bodega se toma del perfil de la tienda
   (/catalog/{id}/profile), campo `number_whatsapp` de la tabla users.
   Si tu API aún no lo devuelve, escribe aquí el número como respaldo,
   con código de país. Ej: '51987654321'
========================================================= */
const STORE_WHATSAPP_FALLBACK = '';

// Cada cuántos milisegundos se actualiza el catálogo (10000 = 10 segundos)
const REFRESH_MS = 10000;

// Cuántos productos se muestran por tanda al bajar
const PAGE_SIZE = 20;

const route = useRoute();
const products = ref([]);
const searchQuery = ref('');
const isLoading = ref(true);

// store info
const storeName = ref('Mi Kiosco');
const storeTagline = ref('Todo lo que necesitas');
const storePhone = ref('');
const activeFilter = ref('all');

// Los controles de administración del catálogo se muestran cuando existe
// una sesión válida del propietario de esta tienda. No dependemos del historial,
// porque al abrir el catálogo en una pestaña nueva ese estado no existe.
const isOwner = computed(() => {
  try {
    const token = localStorage.getItem('kiopos_token');
    const user = JSON.parse(localStorage.getItem('kiopos_user') || 'null');

    return !!token && !!user && String(user.id) === String(route.params.storeId);
  } catch (e) {
    return false;
  }
});

// Las funciones de pedido son solo para el cliente
const canOrder = computed(() => !isOwner.value);

/* =========================
   HELPERS DE PRODUCTO
========================= */
const isWeight = (p) => String(p?.unit_type || '').toUpperCase() === 'WEIGHT';
const round3 = (n) => Math.round(n * 1000) / 1000;

// stock
const stockStatus = (p) => {
  if (!p) return { cls: '', dot: '', label: '' };
  if (Number(p.stock) <= 0) return { cls: 'out', dot: 'r', label: 'Agotado' };
  if (Number(p.stock) < 2) return { cls: 'low', dot: 'y', label: 'Poco stock' };
  return { cls: 'in', dot: 'g', label: 'Disponible' };
};

const stockText = (p) => (isWeight(p) ? `${round3(Number(p.stock))} kg` : `${p.stock} uds.`);

// badges
const badgeLabel = (b) => {
  const map = { hot: '🔥 Nuevo', new: '🆕 Nuevo', sale: '💰 Oferta' };
  return map[b] || b;
};

// moneda
const fmt = (num) =>
  new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(Number(num) || 0);

// cantidad con su unidad (unidades o kg/g)
const fmtQty = (p, q) => {
  if (!isWeight(p)) return `${q} und`;
  return q < 1 ? `${Math.round(q * 1000)} g` : `${round3(q)} kg`;
};

/* =========================
   URL DE IMÁGENES
   La BD guarda URLs con un dominio viejo/incorrecto, por ejemplo:
   https://kiopos.tortuga-veloz.com/storage/products/xxx.jpg
   Se descarta todo lo que está antes de "/storage" y se reconstruye
   con la carpeta public del API en el hosting, así siempre apunta
   al servidor correcto:
   https://contectservicios-com.us.stackstaging.com/kiopos-api/public/storage/products/xxx.jpg
========================= */
/* =========================
   CARGAR DATOS
   Devuelve true si se pudo leer el catálogo, false si falló
   (así una caída de red momentánea no borra lo que el cliente ya ve)
========================= */
const loadCatalogProducts = async (storeId) => {
  if (!storeId) return false;
  try {
    // _t evita que el navegador o un proxy devuelvan una respuesta vieja
    const response = await api.get(`/catalog/${storeId}/products`, {
      params: { _t: Date.now() }
    });
    products.value = response.data.products ?? [];
    return true;
  } catch (error) {
    console.error('Error cargando productos:', error);
    return false;
  }
};

const loadStoreProfile = async (storeId) => {
  if (!storeId) return;

  try {
    const response = await api.get(`/catalog/${storeId}/profile`);
    const d = response.data || {};
    if (d.name) storeName.value = d.name;

    // WhatsApp de la bodega: primero number_whatsapp (tabla users),
    // el resto de nombres quedan como respaldo
    storePhone.value = String(
      d.number_whatsapp ?? d.whatsapp ?? d.phone ?? d.telefono ?? d.celular ?? d.cellphone ?? d.mobile ?? ''
    );
  } catch (error) {
    console.error('Error cargando perfil:', error);
  }
};

/* =========================
   BÚSQUEDA
========================= */
const filteredProducts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return products.value;
  return products.value.filter(p => String(p.name || '').toLowerCase().includes(q));
});

/* =========================
   CARGA PROGRESIVA (de 20 en 20)
   La búsqueda sigue revisando TODOS los productos
========================= */
const visibleCount = ref(PAGE_SIZE);
const sentinel = ref(null);
let observer = null;

const visibleProducts = computed(() => filteredProducts.value.slice(0, visibleCount.value));
const hasMore = computed(() => visibleCount.value < filteredProducts.value.length);

const loadMore = async () => {
  if (!hasMore.value) return;
  visibleCount.value += PAGE_SIZE;
  await nextTick();
  // se vuelve a observar por si el final sigue visible en pantallas altas
  if (observer && sentinel.value) {
    observer.unobserve(sentinel.value);
    observer.observe(sentinel.value);
  }
};

// al buscar, se empieza otra vez desde los primeros 20
watch(searchQuery, () => { visibleCount.value = PAGE_SIZE; });

watch(sentinel, (el) => {
  observer?.disconnect();
  if (!el || !('IntersectionObserver' in window)) return; // queda el botón "Ver más"
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some(e => e.isIntersecting)) loadMore();
    },
    { rootMargin: '300px 0px' }
  );
  observer.observe(el);
});

/* =========================
   CARRITO DE PEDIDO
   cart = { [productId]: cantidad }  (unidades, o kilos si es por peso)
========================= */
const cart = ref({});
const showCart = ref(false);
const customerName = ref('');
const customerPhone = ref('');
const orderNote = ref('');

const cartKey = () => `kiopos_catalog_cart_${route.params.storeId}`;

const saveCart = () => {
  try {
    localStorage.setItem(
      cartKey(),
      JSON.stringify({ cart: cart.value, name: customerName.value, phone: customerPhone.value, note: orderNote.value })
    );
  } catch (e) { /* sin almacenamiento disponible */ }
};

const restoreCart = () => {
  try {
    const raw = localStorage.getItem(cartKey());
    if (!raw) return;
    const saved = JSON.parse(raw);
    const valid = {};
    // solo se recuperan productos que aún existen y tienen stock
    Object.entries(saved.cart || {}).forEach(([id, qty]) => {
      const p = products.value.find(x => String(x.id) === String(id));
      if (p && Number(p.stock) > 0 && Number(qty) > 0) {
        valid[p.id] = Math.min(Number(qty), Number(p.stock));
      }
    });
    cart.value = valid;
    customerName.value = saved.name || '';
    customerPhone.value = saved.phone || '';
    orderNote.value = saved.note || '';
  } catch (e) { /* datos dañados: se ignoran */ }
};

watch([cart, customerName, customerPhone, orderNote], saveCart, { deep: true });

const qtyOf = (p) => cart.value[p.id] || 0;
const stepOf = (p) => (isWeight(p) ? 0.25 : 1);
const lineTotal = (p) => Number(p.sale_price) * qtyOf(p);

const setQty = (p, q) => {
  const stock = Number(p.stock);
  let value = round3(q);

  if (value > stock) {
    value = stock;
    Swal.fire({
      toast: true, position: 'top-end', icon: 'info',
      title: `Solo hay ${stockText(p)} disponibles`,
      showConfirmButton: false, timer: 1600
    });
  }

  const next = { ...cart.value };
  if (value <= 0) delete next[p.id];
  else next[p.id] = value;
  cart.value = next;
};

const addToCart = (p) => {
  if (Number(p.stock) <= 0) return;
  setQty(p, stepOf(p));
};

const changeQty = (p, dir) => setQty(p, qtyOf(p) + dir * stepOf(p));

// Productos por kilo: el cliente escribe los gramos
const setGrams = (p, grams) => {
  const g = Number(grams);
  if (!g || g <= 0) return setQty(p, 0);
  setQty(p, g / 1000);
};

const removeItem = (p) => setQty(p, 0);

const clearCart = async () => {
  const r = await Swal.fire({
    title: '¿Vaciar el pedido?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, vaciar',
    cancelButtonText: 'Cancelar'
  });
  if (!r.isConfirmed) return;
  cart.value = {};
  orderNote.value = '';
  showCart.value = false;
};

const cartLines = computed(() =>
  products.value
    .filter(p => cart.value[p.id])
    .map(p => ({ p, qty: cart.value[p.id], total: Number(p.sale_price) * cart.value[p.id] }))
);

const cartTotal = computed(() => cartLines.value.reduce((s, l) => s + l.total, 0));

const openCart = () => { showCart.value = true; };

// bloquea el scroll del fondo mientras el panel está abierto
watch(showCart, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

/* =========================
   ACTUALIZACIÓN AUTOMÁTICA DEL CATÁLOGO
- Se refresca cada REFRESH_MS en segundo plano
- Se pausa si la pestaña está oculta y se refresca al volver
- Si el stock cambia mientras el cliente arma su pedido, el carrito
     se ajusta (se quita lo agotado / se limita a lo disponible)
========================= */
let refreshTimer = null;
let isRefreshing = false;

const reconcileCart = () => {
  const ids = Object.keys(cart.value);
  if (!ids.length) return;

  const next = {};
  let removed = false;
  let adjusted = false;

  ids.forEach((id) => {
    const p = products.value.find(x => String(x.id) === String(id));
    const qty = Number(cart.value[id]);

    // el producto se agotó o ya no existe: sale del pedido
    if (!p || Number(p.stock) <= 0) {
      removed = true;
      return;
    }

    // el stock bajó por debajo de lo que el cliente había pedido
    if (qty > Number(p.stock)) {
      next[id] = round3(Number(p.stock));
      adjusted = true;
    } else {
      next[id] = qty;
    }
  });

  if (!removed && !adjusted) return;

  cart.value = next;

  Swal.fire({
    toast: true, position: 'top-end', icon: 'info',
    title: removed
      ? 'Algunos productos se agotaron y se quitaron de tu pedido'
      : 'Ajustamos tu pedido al stock disponible',
    showConfirmButton: false, timer: 2600
  });
};

const refreshProducts = async () => {
  if (isRefreshing) return; // evita llamadas encimadas si la red va lenta
  isRefreshing = true;
  try {
    const ok = await loadCatalogProducts(route.params.storeId);
    if (ok) reconcileCart();
  } finally {
    isRefreshing = false;
  }
};

const startAutoRefresh = () => {
  stopAutoRefresh();
  refreshTimer = setInterval(() => {
    if (document.hidden) return; // pestaña en segundo plano: no gastar datos
    refreshProducts();
  }, REFRESH_MS);
};

const stopAutoRefresh = () => {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
};

// al volver a la pestaña o recuperar internet, se actualiza al instante
const onVisibilityChange = () => {
  if (!document.hidden) refreshProducts();
};
const onBackOnline = () => refreshProducts();

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  stopAutoRefresh();
  observer?.disconnect();
  document.removeEventListener('visibilitychange', onVisibilityChange);
  window.removeEventListener('online', onBackOnline);
});

/* =========================
   ENVIAR PEDIDO POR WHATSAPP (formato boleta)
========================= */
const normalizePhone = (raw) => {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 9) digits = '51' + digits; // celular de Perú sin código de país
  return digits;
};

const buildOrderMessage = () => {
  const d = new Date();
  const now = d.toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' });

  // código corto del pedido: fecha + hora + minutos + segundos (ej: P-301125-093912)
  const pad = (n) => String(n).padStart(2, '0');
  const orderCode =
    `P-${pad(d.getDate())}${pad(d.getMonth() + 1)}${String(d.getFullYear()).slice(-2)}` +
    `-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;

  const sep = '━━━━━━━━━━━━━━━━━━━━';

  const lines = cartLines.value.map((l, i) => {
    const unit = isWeight(l.p) ? `${fmt(l.p.sale_price)}/kg` : fmt(l.p.sale_price);
    return `${i + 1}. ${l.p.name}\n    ${fmtQty(l.p, l.qty)} × ${unit} = *${fmt(l.total)}*`;
  });

  const parts = [
    sep,
    `🧾 *BOLETA DE PEDIDO*`,
    sep,
    `🏪 *Bodega:* ${storeName.value}`,
    `🔖 *N° Pedido:* ${orderCode}`,
    `📅 *Fecha:* ${now}`,
    customerName.value.trim() ? `👤 *Cliente:* ${customerName.value.trim()}` : null,
    sep,
    `*DETALLE DEL PEDIDO*`,
    '',
    ...lines,
    '',
    sep,
    `📦 *Productos:* ${cartLines.value.length}`,
    `💰 *TOTAL A PAGAR: ${fmt(cartTotal.value)}*`,
    sep,
    orderNote.value.trim() ? `📝 *Nota:* ${orderNote.value.trim()}` : null,
    orderNote.value.trim() ? sep : null,
    `_Pedido enviado desde el catálogo virtual_`
  ];

  return parts.filter(x => x !== null).join('\n');
};

const sending = ref(false);

const sendOrder = async () => {
  if (sending.value || !cartLines.value.length) return;

  if (!customerName.value.trim()) {
    Swal.fire({
      toast: true, position: 'top-end', icon: 'warning',
      title: 'Escribe tu nombre para el pedido',
      showConfirmButton: false, timer: 1800
    });
    return;
  }

  const phone = normalizePhone(storePhone.value || STORE_WHATSAPP_FALLBACK);
  if (phone.length < 8) {
    Swal.fire({
      icon: 'error',
      title: 'No se pudo enviar',
      text: 'Esta bodega aún no tiene un número de WhatsApp configurado.'
    });
    return;
  }

  sending.value = true;
  try {
    await api.post(`/catalog/${route.params.storeId}/orders`, {
      customer_name: customerName.value.trim(),
      customer_phone: customerPhone.value.trim() || null,
      notes: orderNote.value || null,
      items: cartLines.value.map(line => ({ product_id: line.p.id, quantity: line.qty }))
    });
  } catch (error) {
    console.error('No se pudo registrar el pedido en KioPOS:', error);
    const result = await Swal.fire({
      icon: 'warning',
      title: 'Pedido no guardado en el sistema',
      text: 'Puedes enviarlo por WhatsApp, pero no aparecerá en la lista de pedidos de KioPOS.',
      showCancelButton: true,
      confirmButtonText: 'Continuar por WhatsApp',
      cancelButtonText: 'Volver'
    });
    if (!result.isConfirmed) { sending.value = false; return; }
  }
  // El mensaje se arma ANTES de limpiar la lista
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(buildOrderMessage())}`;

  // Pedido enviado: la lista queda limpia para el siguiente pedido
  // (se conservan nombre y teléfono para no volver a escribirlos)
  cart.value = {};
  orderNote.value = '';
  showCart.value = false;
  sending.value = false;
  Swal.fire({
    toast: true, position: 'top', icon: 'success',
    title: 'Pedido enviado. ¡Gracias por tu compra!',
    showConfirmButton: false, timer: 2600
  });

  const win = window.open(url, '_blank');
  if (!win) window.location.href = url; // si el navegador bloquea la ventana nueva
};

// ── Función para compartir / copiar link del catálogo ──
const shareCatalog = async () => {
  const catalogUrl = window.location.href;

  // Si el navegador soporta Web Share API (ideal para móviles / WhatsApp directo)
  if (navigator.share) {
    try {
      await navigator.share({
        title: storeName.value,
        text: `¡Mira nuestro catálogo virtual en ${storeName.value}! 🛒`,
        url: catalogUrl,
      });
      return;
    } catch (err) {
      // Si el usuario cancela, no hacemos nada
      if (err.name !== 'AbortError') console.error('Error al compartir:', err);
    }
  }

  // Fallback: Copiar al portapapeles y mostrar aviso con SweetAlert2
  try {
    await navigator.clipboard.writeText(catalogUrl);
    Swal.fire({
      icon: 'success',
      title: '¡Link copiado!',
      text: 'El enlace del catálogo se ha copiado al portapapeles. ¡Compártelo con tus clientes!',
      timer: 2500,
      showConfirmButton: false,
    });
  } catch (err) {
    console.error('Error al copiar al portapapeles:', err);
    alert('Copia este enlace: ' + catalogUrl);
  }
};

// ── Función para mostrar y descargar el código QR del catálogo ──
const showCatalogQr = async () => {
  const catalogUrl = window.location.href;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=${encodeURIComponent(catalogUrl)}`;

  const result = await Swal.fire({
    title: `QR de ${storeName.value}`,
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:8px;">
        <div style="background:#fff;padding:12px;border-radius:16px;border:1px solid #e2e8f0;box-shadow:0 4px 12px rgba(15,43,91,0.08);">
          <img src="${qrImageUrl}" alt="Código QR del catálogo" style="width:240px;height:240px;display:block;" />
        </div>
        <p style="margin:0;font-size:0.88rem;color:#475569;">
          Tus clientes pueden escanear este código con la cámara de su celular para abrir tu catálogo.
        </p>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: '⬇️ Descargar QR',
    cancelButtonText: 'Cerrar',
    confirmButtonColor: '#0f2b5b',
  });

  if (result.isConfirmed) {
    try {
      const response = await fetch(qrImageUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `QR-Catalogo-${storeName.value.replace(/\s+/g, '-')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      window.open(qrImageUrl, '_blank');
    }
  }
};

onMounted(async () => {
  const storeId = route.params.storeId;
  await Promise.all([loadStoreProfile(storeId), loadCatalogProducts(storeId)]);
  if (canOrder.value) restoreCart();
  isLoading.value = false;

  // arranca la actualización automática
  startAutoRefresh();
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('online', onBackOnline);
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

/* ═══════════════════════════════════
   KIOPOS BRAND PALETTE — del logo
═══════════════════════════════════ */
.kiopos-catalog {
  --green:  #1abc6b;
  --green2: #0ea558;
  --navy:   #0f2b5b;
  --navy2:  #1a3a7a;
  --sky:    #29b6e8;
  --sky2:   #0d9fd6;
  --orange: #f7971c;
  --yellow: #f7d000;
  --red:    #e83c3c;

  --bg:     #f4f7fc;
  --bg2:    #eef3fb;
  --card:   #ffffff;
  --card2:  #ecfbf3;
  --border: rgba(15,43,91,0.08);
  --text:   #0f2b5b;
  --muted:  #6b7fa8;
  --shadow: 0 2px 6px rgba(15,43,91,.04), 0 10px 28px rgba(15,43,91,.07);

  --radius: 22px;

  font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  position: relative;
  overflow-x: clip; /* clip permite que la búsqueda quede fija */
}

/* decorative blobs */
.blob { position: fixed; border-radius: 50%; filter: blur(100px); pointer-events: none; z-index: 0; }
.b1 { width:500px;height:500px;top:-120px;left:-100px;background:rgba(41,182,232,0.12); }
.b2 { width:420px;height:420px;bottom:-80px;right:-80px;background:rgba(26,188,107,0.1); }
.b3 { width:280px;height:280px;top:45%;left:60%;background:rgba(247,151,28,0.07); }

/* ── HEADER ── */
.hdr {
  position: relative; z-index: 10;
  max-width: 1100px; margin: 0 auto;
  padding: 1rem 1rem 0;
}
.hero {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  padding: 1.2rem 1.3rem 1.5rem;
  color: #fff;
  background:
    radial-gradient(circle at 100% 0%, rgba(41,182,232,.55), transparent 55%),
    radial-gradient(circle at 0% 100%, rgba(26,188,107,.45), transparent 50%),
    linear-gradient(135deg, var(--navy), var(--navy2));
  box-shadow: 0 18px 40px rgba(15,43,91,.25);
  animation: fdDown .6s ease both;
}
.hero::after {
  content: '';
  position: absolute; left: 0; right: 0; bottom: 0; height: 5px;
  background: linear-gradient(90deg,
    var(--green) 0 20%, var(--sky) 20% 40%, var(--orange) 40% 60%,
    var(--yellow) 60% 80%, var(--red) 80% 100%);
}
.hero-top { display: flex; justify-content: space-between; align-items: center; gap: .8rem; flex-wrap: wrap; }
.logo-box {
  background: #fff;
  border-radius: 16px;
  padding: .45rem .8rem;
  display: flex; align-items: center;
  box-shadow: 0 8px 20px rgba(0,0,0,.18);
}
.logo-img { height: 42px; width: auto; display: block; }
.header-actions { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; }
.store-info { margin-top: 1.4rem; }
.powered { font-size:.68rem; text-transform:uppercase; letter-spacing:.18em; color:#8fe3ff; font-weight:700; margin-bottom:.35rem; }
.store-name { margin:0; font-size:clamp(1.7rem,6vw,2.8rem); font-weight:800; line-height:1.1; letter-spacing:-.02em; color:#fff; overflow-wrap:anywhere; }
.store-tagline { margin:.35rem 0 0; color:rgba(255,255,255,.75); font-size:.92rem; }
.hero-chips { display:flex; flex-wrap:wrap; gap:.5rem; margin-top:1rem; }
.hero-chip {
  font-size:.74rem; font-weight:600;
  padding:.45em .85em; border-radius:999px;
  background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.18);
}
.live-badge {
  display:flex; align-items:center; gap:.5rem;
  background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.2);
  color:#fff; font-size:.74rem; font-weight:700;
  padding:.5em 1em; border-radius:999px;
}
.live-dot { width:8px;height:8px;border-radius:50%;background:#3ef29a;animation:pg 1.4s ease-in-out infinite; }
@keyframes pg { 0%,100%{box-shadow:0 0 0 0 rgba(62,242,154,.6);} 50%{box-shadow:0 0 0 7px rgba(62,242,154,0);} }

.share-catalog-btn {
  display: inline-flex; align-items: center; gap: 6px;
  background: #fff; color: var(--navy);
  border: none; padding: .6rem .95rem; border-radius: 999px;
  font-family: inherit; font-weight: 700; font-size: .82rem;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0,0,0,.18);
  transition: transform .2s ease, box-shadow .2s ease;
}
.share-catalog-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(0,0,0,.24); }

/* ── BÚSQUEDA FIJA ── */
.search-bar {
  position: sticky; top: 0; z-index: 40;
  max-width: 1100px; margin: 0 auto;
  padding: .8rem 1rem;
  background: rgba(244,247,252,.85);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.search-wrap { position: relative; }
.search-input {
  display: block; width: 100%; box-sizing: border-box;
  height: 52px; padding: 0 3.2rem;
  font-family: inherit; font-size: 1rem; font-weight: 500;
  color: var(--navy); background: #fff;
  border: 2px solid transparent; border-radius: 999px;
  box-shadow: 0 6px 20px rgba(15,43,91,.1);
  outline: none; -webkit-appearance: none; appearance: none;
  transition: border-color .2s, box-shadow .2s;
}
.search-input:focus { border-color: var(--sky); box-shadow: 0 0 0 4px rgba(41,182,232,.18), 0 8px 24px rgba(41,182,232,.2); }
.search-input::placeholder { color: var(--muted); }
.search-icon { position:absolute; left:1.15rem; top:50%; transform:translateY(-50%); font-style:normal; font-size:1.15rem; line-height:1; pointer-events:none; }
.search-clear {
  position:absolute; right:.65rem; top:50%; transform:translateY(-50%);
  width:32px; height:32px; border:none; border-radius:50%;
  background:var(--bg2); color:var(--muted); cursor:pointer;
}

/* ── CATALOG ── */
.catalog-section {
  position: relative; z-index: 5;
  max-width: 1100px; margin: 0 auto;
  padding: .6rem 1rem 2.5rem;
}
.is-customer .catalog-section { padding-bottom: 7rem; }
.section-label { font-size:1.1rem; font-weight:800; color:var(--navy); margin-bottom:1rem; display:flex; align-items:center; gap:.6rem; }
.lbl-dot { width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,var(--green),var(--sky));flex-shrink:0; }
.lbl-line { flex:1; height:1px; background:linear-gradient(90deg,rgba(15,43,91,.14),transparent); }
.lbl-count { font-size:.75rem; font-weight:700; color:var(--navy); background:#fff; padding:.3em .8em; border-radius:999px; box-shadow:var(--shadow); }

/* ── GRID ── */
.catalog-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:1rem; }
@media (min-width: 700px)  { .catalog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1000px) { .catalog-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* ── PRODUCT CARD ── */
.product-card {
  background: var(--card);
  border: 2px solid transparent;
  border-radius: var(--radius);
  padding: .4rem;
  display: flex; flex-direction: column;
  box-shadow: var(--shadow);
  transition: transform .25s, box-shadow .25s, border-color .25s;
  animation: fdUp .45s ease backwards;
}
.product-card.in-cart { border-color: var(--green); box-shadow: 0 10px 28px rgba(26,188,107,.2); }
@media (hover: hover) {
  .product-card:hover { transform: translateY(-5px); box-shadow: 0 20px 44px rgba(15,43,91,.15); }
  .product-card:hover .product-img { transform: scale(1.06); }
}
.product-img-wrap { position:relative; width:100%; aspect-ratio:1 / 1; background:var(--bg2); overflow:hidden; border-radius:17px; isolation:isolate; }
.product-img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .45s ease; }
.sold-out .product-img, .sold-out .img-placeholder { filter: grayscale(1); opacity: .6; }
.img-placeholder { position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:3.2rem;background:linear-gradient(145deg,#eef4fc,#dceeff); }

/* badges */
.badge-top { position:absolute;left:.5rem;bottom:.5rem;display:flex;flex-direction:column;align-items:flex-start;gap:.28rem;z-index:2; }
.badge-pill { font-size:.62rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;padding:.3em .7em;border-radius:999px;white-space:nowrap;background:#fff;color:var(--navy); }
.badge-pill.hot  { background:linear-gradient(90deg,#e83c3c,#f7971c);color:#fff; }
.badge-pill.new  { background:linear-gradient(90deg,#1abc6b,#29b6e8);color:#fff; }
.badge-pill.sale { background:linear-gradient(90deg,#f7d000,#f7971c);color:#0f2b5b; }
.stock-corner { position:absolute;top:.5rem;right:.5rem;z-index:2;font-size:.62rem;font-weight:700;padding:.35em .75em;border-radius:999px;backdrop-filter:blur(6px);color:#fff; }
.stock-corner.in  { background:rgba(14,165,88,.9); }
.stock-corner.low { background:rgba(247,151,28,.95); }
.stock-corner.out { background:rgba(232,60,60,.92); }

/* body */
.product-body { padding:.7rem .45rem .35rem; display:flex; flex-direction:column; gap:.4rem; flex:1; }
.product-name {
  font-size:.9rem; font-weight:700; line-height:1.3; color:var(--navy);
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
  min-height:2.6em;
}
.stock-row { display:flex; align-items:center; gap:.4rem; }
.stock-lbl { font-size:.75rem; color:var(--muted); font-weight:500; }
.status-dot { width:7px;height:7px;border-radius:50%;flex-shrink:0; }
.status-dot.g { background:var(--green); }
.status-dot.y { background:var(--orange); }
.status-dot.r { background:var(--red); }
.product-footer { margin-top:auto; padding-top:.35rem; }
.price-caption { display:block; font-size:.62rem; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--muted); }
.price-main { font-size:1.3rem; font-weight:800; letter-spacing:-.02em; color:var(--navy); line-height:1.2; }
.per-kg { font-size:.65em; font-weight:700; color:var(--muted); }

/* ── CARGA / VACÍO ── */
.skeleton-card { background:#fff; border-radius:var(--radius); padding:.55rem; box-shadow:var(--shadow); }
.sk { border-radius:10px; background:linear-gradient(90deg,#eef3fb 25%,#f8faff 50%,#eef3fb 75%); background-size:200% 100%; animation:shimmer 1.2s linear infinite; }
.sk-img { aspect-ratio:1 / 1; border-radius:17px; }
.sk-line { height:12px; margin-top:.7rem; }
.sk-line.short { width:55%; }
.sk-btn { height:40px; margin-top:.9rem; border-radius:999px; }
@keyframes shimmer { to { background-position:-200% 0; } }

.load-more { display:flex; flex-direction:column; align-items:center; gap:.6rem; padding:1.8rem 0 .5rem; color:var(--muted); }
.spinner { width:28px; height:28px; border-radius:50%; border:3px solid rgba(41,182,232,.2); border-top-color:var(--sky); animation:spin .8s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
.load-more-btn { border:none; background:#fff; color:var(--navy); font-family:inherit; font-weight:700; font-size:.82rem; padding:.65rem 1.2rem; border-radius:999px; box-shadow:var(--shadow); cursor:pointer; }

.empty-state { text-align:center;padding:4rem 1rem;color:var(--muted); }
.empty-icon  { font-size:3rem;margin-bottom:.5rem; }

/* animations */
@keyframes fdDown { from{opacity:0;transform:translateY(-16px);} to{opacity:1;transform:translateY(0);} }
@keyframes fdUp   { from{opacity:0;transform:translateY(20px);}  to{opacity:1;transform:translateY(0);} }

/* ═══════════════════════════════════
   PEDIDO: botón agregar / cantidad
═══════════════════════════════════ */
.order-row { margin-top:.35rem; }
.add-btn {
  width:100%; height:44px; border:none; border-radius:999px;
  font-family:inherit; font-size:.86rem; font-weight:800; color:#fff;
  background:linear-gradient(135deg,var(--green),var(--green2));
  box-shadow:0 6px 16px rgba(26,188,107,.32);
  cursor:pointer; transition:transform .15s, box-shadow .15s;
}
.add-btn:hover:not(:disabled) { transform:translateY(-1px); box-shadow:0 9px 20px rgba(26,188,107,.42); }
.add-btn:active:not(:disabled) { transform:scale(.96); }
.add-btn:disabled { background:#e2e8f0; color:#8a99b5; box-shadow:none; cursor:not-allowed; }

.stepper { display:flex; align-items:center; justify-content:space-between; gap:.3rem; height:44px; padding:0 .25rem; background:var(--card2); border-radius:999px; }
.step-btn {
  width:36px; height:36px; flex-shrink:0; border:none; border-radius:50%;
  background:var(--green); color:#fff; font-size:1.3rem; font-weight:700; line-height:1;
  cursor:pointer; transition:transform .15s, background .15s;
}
.step-btn:hover { background:var(--green2); }
.step-btn:active { transform:scale(.9); }
.step-btn.sm { width:34px; height:34px; font-size:1.2rem; }
.step-qty { display:flex; flex-direction:column; align-items:center; line-height:1.15; min-width:0; }
.step-qty strong { font-size:.86rem; color:var(--navy); white-space:nowrap; }
.step-qty small { font-size:.68rem; color:var(--green2); font-weight:700; white-space:nowrap; }

/* ═══════════════════════════════════
   BOTÓN FLOTANTE
═══════════════════════════════════ */
.cart-fab {
  position:fixed; left:14px; right:14px; margin:0 auto;
  bottom:calc(14px + env(safe-area-inset-bottom, 0px));
  z-index:90; max-width:520px;
  display:flex; align-items:center; justify-content:space-between; gap:.8rem;
  padding:.7rem .8rem .7rem 1rem;
  border:none; border-radius:999px;
  background:linear-gradient(135deg,var(--navy),var(--navy2));
  color:#fff; font-family:inherit; cursor:pointer;
  box-shadow:0 16px 36px rgba(15,43,91,.45);
  animation:fdUp .35s ease both;
}
.fab-left { position:relative; display:inline-flex; }
.fab-icon { font-size:1.45rem; line-height:1; }
.fab-count { position:absolute; top:-8px; right:-12px; min-width:20px; height:20px; padding:0 5px; border-radius:999px; background:var(--orange); color:#fff; font-size:.72rem; font-weight:800; display:flex; align-items:center; justify-content:center; }
.fab-text { flex:1; text-align:left; margin-left:.6rem; font-weight:700; font-size:.92rem; }
.fab-total { font-weight:800; font-size:.98rem; background:var(--green); padding:.55em .9em; border-radius:999px; white-space:nowrap; }

/* ═══════════════════════════════════
   PANEL DEL PEDIDO
═══════════════════════════════════ */
.sheet-backdrop { position:fixed; inset:0; z-index:100; background:rgba(10,25,55,.6); backdrop-filter:blur(5px); display:flex; align-items:flex-end; justify-content:center; }
.sheet { width:100%; max-width:560px; max-height:92vh; max-height:92dvh; background:#fff; border-radius:28px 28px 0 0; display:flex; flex-direction:column; overflow:hidden; animation:slideUp .3s ease both; box-shadow:0 -10px 40px rgba(0,0,0,.25); }
@keyframes slideUp { from{transform:translateY(40px);opacity:0;} to{transform:translateY(0);opacity:1;} }
.sheet-grip { width:44px; height:5px; border-radius:99px; background:#dbe3f0; margin:.6rem auto 0; flex-shrink:0; }
@media (min-width: 700px) {
  .sheet-backdrop { align-items:center; }
  .sheet { border-radius:28px; max-height:88vh; }
  .sheet-grip { display:none; }
}
.sheet-head { display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; padding:.9rem 1.2rem 1rem; border-bottom:1px solid var(--border); }
.sheet-head h3 { margin:0 0 .15rem; font-size:1.25rem; font-weight:800; color:var(--navy); }
.sheet-head p { margin:0; font-size:.8rem; color:var(--muted); }
.sheet-close { width:38px; height:38px; flex-shrink:0; border:none; border-radius:50%; background:#f1f5f9; color:#64748b; font-size:1rem; cursor:pointer; }
.sheet-close:hover { background:#e2e8f0; color:var(--navy); }
.sheet-body { padding:1rem 1.2rem; overflow-y:auto; display:flex; flex-direction:column; gap:.75rem; min-height:0; }
.sheet-empty { text-align:center; color:var(--muted); padding:2rem 0; }
.line { display:flex; gap:.75rem; align-items:flex-start; padding:.7rem; background:#f7f9fd; border-radius:18px; flex-shrink:0; }
.line-img { width:62px; height:62px; flex-shrink:0; border-radius:14px; overflow:hidden; background:#fff; display:flex; align-items:center; justify-content:center; font-size:1.8rem; }
.line-img img { width:100%; height:100%; object-fit:cover; display:block; }
.line-info { flex:1; min-width:0; }
.line-name { font-weight:700; font-size:.9rem; color:var(--navy); line-height:1.25; }
.line-price { font-size:.77rem; color:var(--muted); margin:.1rem 0 .45rem; }
.line-controls { display:flex; align-items:center; gap:.4rem; }
.unit-qty { min-width:52px; text-align:center; font-weight:700; color:var(--navy); font-size:.88rem; }
.grams-box { display:flex; align-items:center; gap:.25rem; background:#fff; border:2px solid #e2e8f0; border-radius:10px; padding:0 .5rem; }
.grams-box:focus-within { border-color:var(--sky); }
.grams-box input { width:56px; border:none; outline:none; background:transparent; font-family:inherit; font-size:16px; /* evita el zoom en iOS */ font-weight:700; color:var(--navy); padding:.35rem 0; text-align:right; -moz-appearance:textfield; }
.grams-box input::-webkit-outer-spin-button,
.grams-box input::-webkit-inner-spin-button { -webkit-appearance:none; margin:0; }
.grams-box span { font-weight:700; color:var(--muted); font-size:.85rem; }
.line-right { display:flex; flex-direction:column; align-items:flex-end; gap:.5rem; }
.line-total { font-weight:800; color:var(--navy); font-size:.94rem; white-space:nowrap; }
.line-del { border:none; background:transparent; font-size:1.05rem; cursor:pointer; opacity:.6; }
.line-del:hover { opacity:1; }
.f-field { display:block; }
.f-field > span { display:block; font-size:.8rem; font-weight:700; color:#334155; margin-bottom:.3rem; }
.f-field input,
.f-field textarea { width:100%; box-sizing:border-box; font-family:inherit; font-size:16px; /* evita el zoom en iOS */ color:var(--navy); background:#f7f9fd; border:2px solid #e2e8f0; border-radius:14px; padding:.75rem .9rem; outline:none; resize:vertical; transition:border-color .2s, background .2s; }
.f-field input:focus,
.f-field textarea:focus { border-color:var(--sky); background:#fff; }
.sheet-foot { padding:1rem 1.2rem calc(1.1rem + env(safe-area-inset-bottom, 0px)); background:#fff; border-top:1px solid var(--border); box-shadow:0 -8px 20px rgba(15,43,91,.06); }
.total-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:.8rem; color:var(--muted); font-weight:600; }
.total-row strong { font-size:1.55rem; font-weight:800; color:var(--navy); }
.foot-actions { display:flex; gap:.6rem; }
.btn-clear { flex:0 0 auto; background:#fff; color:#64748b; border:2px solid #e2e8f0; border-radius:999px; padding:.85rem 1rem; font-family:inherit; font-weight:700; cursor:pointer; }
.btn-clear:hover { background:#f1f5f9; color:var(--navy); }
.btn-wa { flex:1; display:flex; align-items:center; justify-content:center; gap:.5rem; background:#25d366; color:#fff; border:none; border-radius:999px; padding:.85rem .8rem; font-family:inherit; font-size:.9rem; font-weight:800; cursor:pointer; box-shadow:0 8px 20px rgba(37,211,102,.4); transition:transform .15s, background .15s; }
.btn-wa:hover { background:#1ebe5b; transform:translateY(-1px); }
.btn-wa:active { transform:translateY(0); }
.foot-hint { margin:.6rem 0 0; text-align:center; font-size:.74rem; color:var(--muted); }

/* ── RESPONSIVE ── */
@media (max-width: 420px) {
  .catalog-grid { gap:.65rem; }
  .catalog-section { padding-left:.7rem; padding-right:.7rem; }
  .product-name { font-size:.8rem; }
  .price-main { font-size:1.08rem; }
  .stock-lbl { font-size:.69rem; }
  .stock-corner { font-size:.56rem; }
  .add-btn, .stepper { height:40px; }
  .add-btn { font-size:.8rem; }
  .step-btn { width:32px; height:32px; }
  .step-qty strong { font-size:.76rem; }
  .step-qty small { font-size:.62rem; }
}

/* ══ Botones del cliente: toques cómodos y estados claros ══ */
.kiopos-catalog button { -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
.kiopos-catalog button:focus-visible,
.kiopos-catalog input:focus-visible,
.kiopos-catalog textarea:focus-visible { outline: 3px solid rgba(41,182,232,.55); outline-offset: 2px; }
.add-btn { min-height: 44px; }
.step-btn { min-width: 40px; min-height: 40px; }
.step-btn.sm { width: 40px; height: 40px; }
.line-del { width: 40px; height: 40px; border-radius: 10px; }
.line-del:hover { background: #fee2e2; }
.sheet-close { width: 42px; height: 42px; }
.btn-clear, .btn-wa { min-height: 50px; }
.btn-wa:disabled { opacity: .65; cursor: wait; transform: none; }
.cart-fab { bottom: max(16px, env(safe-area-inset-bottom)); }
.sheet-foot { padding-bottom: max(14px, env(safe-area-inset-bottom)); }
@media (hover: none) {
  .add-btn:hover:not(:disabled), .btn-wa:hover { transform: none; }
}
@media (max-width: 420px) {
  .foot-actions { flex-direction: column-reverse; }
  .btn-clear { width: 100%; }
}
</style>
