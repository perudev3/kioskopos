<template>
  <div class="kp-landing" ref="landingRef">
    <header class="kp-nav">
      <a class="kp-brand" href="/landing/" aria-label="KioPOS inicio">
        <svg class="kp-brand-logo" viewBox="0 0 200 64" role="img" :aria-labelledby="logoTitleId">
          <title :id="logoTitleId">KioPOS</title>
          <defs>
            <linearGradient id="kp-logo-body" x1="0" y1="0" x2="1" y2="1">
              <stop stop-color="#35d8e9" />
              <stop offset="1" stop-color="#087aa9" />
            </linearGradient>
            <linearGradient id="kp-logo-screen" x1="0" y1="0" x2="0" y2="1">
              <stop stop-color="#a4f45a" />
              <stop offset="1" stop-color="#34c85b" />
            </linearGradient>
          </defs>
          <g transform="translate(2 7)" stroke="#07344f" stroke-width="2.2" stroke-linejoin="round">
            <path d="M4 25 10 11Q12 7 18 7h26q5 0 6 5l4 13v22H4Z" fill="url(#kp-logo-body)" />
            <path d="M14 13h23q3 0 3 3v13H11V17q0-4 3-4Z" fill="url(#kp-logo-screen)" />
            <path d="m17 21 6 5 11-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" />
            <path d="M17 37h6m4 0h6m4 0h6M14 43h6m5 0h6m5 0h6" stroke="#e9fbff" stroke-width="3.2" stroke-linecap="round" />
            <path d="M27 6V2h12v5" fill="#fff" />
            <path d="M31 2h4" stroke="#f5a623" stroke-width="3" />
          </g>
          <text x="61" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#16b7a5">Kio</text>
          <text x="116" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#0b2d49">POS</text>
          <path d="M65 52Q111 42 160 50" fill="none" stroke="#f3b51b" stroke-width="3.2" stroke-linecap="round" />
          <path d="M75 57Q119 49 166 55" fill="none" stroke="#1ca9d1" stroke-width="2.4" stroke-linecap="round" />
        </svg>
      </a>

      <nav class="kp-links" aria-label="Navegación principal">
        <a href="#beneficios">Beneficios</a>
        <a href="#funciones">Funciones</a>
        <a href="#como-funciona">Cómo funciona</a>
      </nav>

      <div class="kp-nav-actions">
        <a class="kp-nav-cta" href="/login">Ingresar <span>↗</span></a>
        <button
          type="button"
          class="kp-menu"
          :aria-expanded="menuOpen"
          aria-controls="kp-mobile-menu"
          aria-label="Abrir menú"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? '✕' : '☰' }}
        </button>
      </div>
    </header>

    <div v-if="menuOpen" id="kp-mobile-menu" class="kp-mobile-menu">
      <a href="#beneficios" @click="menuOpen = false">Beneficios</a>
      <a href="#funciones" @click="menuOpen = false">Funciones</a>
      <a href="#como-funciona" @click="menuOpen = false">Cómo funciona</a>
      <a class="kp-mobile-cta" href="/login" @click="menuOpen = false">Ingresar ↗</a>
    </div>

    <main>
      <section class="kp-hero">
        <div class="kp-hero-copy">
          <div class="kp-eyebrow"><span class="kp-live"></span> TU NEGOCIO, MÁS SIMPLE</div>
          <h1>Tu tienda en orden.<br><em>Tus decisiones</em> más claras.</h1>
          <p class="kp-lead">
            Vende, organiza tus productos y entiende cómo va tu negocio desde un solo lugar. KioPOS te ayuda a dejar atrás los apuntes y tener el control en tus manos.
          </p>
          <div class="kp-actions">
            <a class="kp-btn kp-btn-primary" href="/login">Conoce KioPOS <span>→</span></a>
            <a class="kp-text-link" href="#funciones">Descubre todo lo que puedes hacer <span>↓</span></a>
          </div>
          <div class="kp-proof">
            <div class="kp-avatars" aria-hidden="true"><b>店</b><b>✓</b><b>+</b></div>
            <span>Hecho para el día a día de tiendas y bodegas</span>
          </div>
        </div>

        <div class="kp-hero-visual">
          <div class="kp-orbit kp-orbit-one" aria-hidden="true"></div>
          <div class="kp-orbit kp-orbit-two" aria-hidden="true"></div>

          <div class="kp-float kp-float-top">
            <span class="kp-float-icon">↗</span>
            <span><b>Tu negocio, a la vista</b><small>Información organizada</small></span>
          </div>

          <div class="kp-dashboard">
            <div class="kp-dash-head">
              <div><small>RESUMEN DEL NEGOCIO</small><strong>¡Hola! 👋</strong></div>
              <span class="kp-dash-avatar">K</span>
            </div>
            <div class="kp-dash-date">Vista general · Hoy</div>
            <div class="kp-stat-grid">
              <div class="kp-stat">
                <span>Ventas del día</span>
                <b>S/ 1,280.00</b>
                <small class="kp-positive">↑ Actividad de hoy</small>
              </div>
              <div class="kp-stat">
                <span>Ganancia estimada</span>
                <b>S/ 348.50</b>
                <small>Control de resultados</small>
              </div>
            </div>
            <div class="kp-chart-card">
              <div class="kp-chart-title"><b>Movimiento de ventas</b><span>Últimos 7 días</span></div>
              <div class="kp-chart">
                <div class="kp-chart-y"><i>1.2k</i><i>800</i><i>400</i><i>0</i></div>
                <svg viewBox="0 0 420 125" preserveAspectRatio="none" role="img" aria-label="Gráfico ilustrativo de ventas">
                  <defs>
                    <linearGradient id="kpArea" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stop-color="#29b6e8" stop-opacity=".3" />
                      <stop offset="1" stop-color="#29b6e8" stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 100 C30 95 35 75 65 82 S105 95 130 61 S170 75 195 55 S235 66 260 38 S300 56 325 31 S370 42 420 12 L420 125 L0 125Z" fill="url(#kpArea)" />
                  <path d="M0 100 C30 95 35 75 65 82 S105 95 130 61 S170 75 195 55 S235 66 260 38 S300 56 325 31 S370 42 420 12" fill="none" stroke="#1fa2c1" stroke-width="3" stroke-linecap="round" />
                </svg>
              </div>
              <div class="kp-chart-days">
                <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
              </div>
            </div>
            <div class="kp-dash-bottom">
              <span><i class="kp-dot-blue"></i> Productos organizados</span>
              <span><i class="kp-dot-green"></i> Control diario</span>
            </div>
          </div>

          <div class="kp-float kp-float-bottom">
            <span class="kp-check">✓</span>
            <span><b>Menos tareas manuales</b><small>Más tiempo para atender</small></span>
          </div>
        </div>

        <a class="kp-scroll" href="#beneficios">DESLIZA PARA DESCUBRIR <span>↓</span></a>
      </section>

      <section class="kp-strip" aria-label="Pilares de KioPOS">
        <div><b>VENTAS</b><span>Registra cada operación</span></div>
        <i aria-hidden="true"></i>
        <div><b>PRODUCTOS</b><span>Ten todo organizado</span></div>
        <i aria-hidden="true"></i>
        <div><b>CONTROL</b><span>Conoce tus números</span></div>
        <i aria-hidden="true"></i>
        <div><b>GESTIÓN</b><span>Administra con claridad</span></div>
      </section>

      <section id="beneficios" class="kp-section kp-benefits">
        <div class="kp-section-heading kp-reveal">
          <span class="kp-kicker">EL CAMBIO SE NOTA EN EL DÍA A DÍA</span>
          <h2>Deja de perseguir los números.<br><em>Empieza a tener el control.</em></h2>
          <p>Cuando tienes la información de tu negocio ordenada, atender y administrar se vuelve mucho más sencillo.</p>
        </div>
        <div class="kp-benefit-grid">
          <article class="kp-benefit kp-reveal">
            <div class="kp-icon">⌁</div>
            <h3>¿No sabes cuánto vendiste?</h3>
            <p>Registra tus ventas y consulta el movimiento de tu negocio sin depender de cuadernos o cálculos al final del día.</p>
            <span>01 / VENTAS</span>
          </article>
          <article class="kp-benefit kp-reveal">
            <div class="kp-icon">▦</div>
            <h3>¿Pierdes de vista tus productos?</h3>
            <p>Organiza tu catálogo, precios y existencias. Actualiza el stock cuando recibas mercadería y mantén tus productos al día.</p>
            <span>02 / PRODUCTOS</span>
          </article>
          <article class="kp-benefit kp-reveal">
            <div class="kp-icon">↗</div>
            <h3>¿Confundes venta con ganancia?</h3>
            <p>Visualiza ventas, ganancias y movimientos para comprender mejor cómo está funcionando tu tienda.</p>
            <span>03 / RESULTADOS</span>
          </article>
          <article class="kp-benefit kp-reveal">
            <div class="kp-icon">◷</div>
            <h3>¿Todo depende de ti?</h3>
            <p>Gestiona usuarios y organiza tareas para que el trabajo diario no tenga que recaer en una sola persona.</p>
            <span>04 / ORGANIZACIÓN</span>
          </article>
        </div>
      </section>

      <section id="funciones" class="kp-section kp-features">
        <div class="kp-section-heading kp-reveal">
          <span class="kp-kicker">TODO CONECTADO EN UN SOLO LUGAR</span>
          <h2>Las herramientas que tu tienda<br><em>necesita para avanzar.</em></h2>
          <p>Funciones pensadas para simplificar la operación diaria de una bodega, minimarket o pequeño comercio.</p>
        </div>

        <div class="kp-feature-layout">
          <div class="kp-feature-main kp-reveal">
            <div class="kp-feature-copy">
              <div class="kp-feature-symbol">▣</div>
              <span class="kp-feature-tag">VENTA ÁGIL</span>
              <h3>Punto de venta<br>simple y práctico.</h3>
              <p>Registra operaciones de forma ordenada y trabaja con distintos medios de pago. Atiende con más agilidad y conserva el historial de tus ventas.</p>
              <ul>
                <li>Registro de ventas</li>
                <li>Efectivo, tarjeta, Yape, Plin y pagos pendientes</li>
                <li>Consulta de operaciones</li>
              </ul>
            </div>
            <div class="kp-feature-visual">
              <div class="kp-mini-pos">
                <div class="kp-mini-top"><b>KioPOS</b><span>● En línea</span></div>
                <div class="kp-mini-product">
                  <span>🥤</span>
                  <div><b>Gaseosa personal</b><small>Producto de ejemplo</small></div>
                  <strong>S/ 3.50</strong>
                </div>
                <div class="kp-mini-product">
                  <span>🍪</span>
                  <div><b>Galletas</b><small>Producto de ejemplo</small></div>
                  <strong>S/ 2.00</strong>
                </div>
                <div class="kp-mini-total"><span>Total de venta</span><b>S/ 5.50</b></div>
                <div class="kp-mini-pay">Registrar venta →</div>
              </div>
            </div>
          </div>

          <div class="kp-feature-stack">
            <article class="kp-feature-card kp-reveal">
              <div class="kp-feature-symbol">▤</div>
              <div>
                <span class="kp-feature-tag">CATÁLOGO Y STOCK</span>
                <h3>Productos siempre organizados.</h3>
                <p>Administra productos, precios, códigos de barras y existencias. Registra ingresos de mercadería y consulta el stock disponible.</p>
                <div class="kp-pills"><span>Productos</span><span>Códigos de barras</span><span>Actualización de stock</span></div>
              </div>
            </article>
            <article class="kp-feature-card kp-reveal">
              <div class="kp-feature-symbol">◒</div>
              <div>
                <span class="kp-feature-tag">INFORMACIÓN DEL NEGOCIO</span>
                <h3>Entiende tus resultados.</h3>
                <p>Consulta gráficos y resúmenes de ventas y ganancias. Registra egresos y movimientos de capital para tener una visión más completa.</p>
                <div class="kp-pills"><span>Dashboard</span><span>Ganancias</span><span>Egresos y capital</span></div>
              </div>
            </article>
            <article class="kp-feature-card kp-reveal">
              <div class="kp-feature-symbol">◎</div>
              <div>
                <span class="kp-feature-tag">HERRAMIENTAS ADICIONALES</span>
                <h3>Más formas de hacer crecer tu tienda.</h3>
                <p>Gestiona usuarios, pagos pendientes, catálogo digital y herramientas de administración desde la misma plataforma.</p>
                <div class="kp-pills"><span>Usuarios</span><span>Catálogo digital</span><span>Gestión avanzada</span></div>
              </div>
            </article>
          </div>
        </div>

        <div class="kp-assistant kp-reveal">
          <div class="kp-assistant-icon">✦</div>
          <div>
            <span class="kp-kicker">UN APOYO MÁS PARA TU NEGOCIO</span>
            <h3>Conoce el Asistente KioPOS</h3>
            <p>Una herramienta integrada para acompañar la gestión de tu tienda y facilitar el acceso a información útil.</p>
          </div>
          <a href="/login">Explorar plataforma ↗</a>
        </div>
      </section>

      <section class="kp-section kp-real-modules">
        <div class="kp-section-heading kp-reveal">
          <span class="kp-kicker">FUNCIONES QUE HACEN LA DIFERENCIA</span>
          <h2>Herramientas para trabajar<br><em>con más orden y claridad.</em></h2>
          <p>Explora cómo KioPOS te ayuda a consultar tu negocio y mantener cada movimiento de caja bajo control.</p>
        </div>

        <div class="kp-module-grid">
          <article class="kp-module-card kp-module-assistant kp-reveal">
            <div class="kp-module-copy">
              <span class="kp-module-label">✦ NUEVO · ASISTENTE KIOPOS</span>
              <h3>Haz preguntas.<br><em>Obtén respuestas con tus datos.</em></h3>
              <p>Consulta información de tu negocio conversando con el asistente. Pregunta por ventas, cobros pendientes, stock crítico, ganancias y reposición. Sus respuestas se basan en la información registrada en KioPOS.</p>
              <div class="kp-chat-preview">
                <div class="kp-chat-head">
                  <span class="kp-chat-avatar">✦</span>
                  <b>Asistente KioPOS</b>
                  <i>● En línea</i>
                </div>
                <div class="kp-chat-question">Dame un resumen de cómo está mi tienda.</div>
                <div class="kp-chat-answer">
                  Puedes revisar tus ventas, cobros pendientes y productos por reponer a partir de la información registrada en tu negocio.
                </div>
                <div class="kp-chat-chips">
                  <span>¿Cuánto vendí hoy?</span>
                  <span>¿Qué debo reponer?</span>
                  <span>¿Cuánto tengo por cobrar?</span>
                </div>
              </div>
            </div>
            <div class="kp-module-aside">
              <div class="kp-insight"><small>VENTAS</small><b>Consulta el movimiento</b><span>Información del negocio</span></div>
              <div class="kp-insight"><small>POR COBRAR</small><b>Identifica saldos pendientes</b><span>Seguimiento de cobros</span></div>
              <div class="kp-insight"><small>STOCK CRÍTICO</small><b>Detecta qué reponer</b><span>Control de existencias</span></div>
              <div class="kp-insight"><small>GANANCIAS</small><b>Entiende tus resultados</b><span>Datos para decidir</span></div>
            </div>
          </article>

          <article class="kp-module-card kp-module-cash kp-reveal">
            <div class="kp-module-copy">
              <span class="kp-module-label">CONTROL DE CAJA</span>
              <h3>Abre y cierra tu caja<br><em>con total claridad.</em></h3>
              <p>Registra el efectivo inicial, controla ingresos y egresos, y compara cuánto debería haber en caja con el monto contado al cierre. Identifica diferencias y mantén los movimientos de caja organizados.</p>
            </div>
            <div class="kp-cash-demo">
              <div class="kp-cash-step">
                <span class="kp-step-pill">PASO 1</span>
                <small>APERTURA Y CIERRE</small>
                <b>Apertura de caja</b>
                <div class="kp-cash-drawer" aria-label="Ilustración de caja registradora">
                  <span class="kp-cash-register">▣</span>
                  <span class="kp-cash-keys">▦ ▦ ▦</span>
                  <small>CONTROL DE CAJA</small>
                </div>
                <div class="kp-cash-line"><span>Monto inicial</span><b>S/ 200.00</b></div>
                <div class="kp-cash-line"><span>Cierre de caja</span><b>Registrar</b></div>
              </div>
              <div class="kp-cash-step">
                <small>INGRESOS Y EGRESOS</small>
                <b>Movimientos</b>
                <div class="kp-cash-move positive">↗ <span><strong>+ S/ 850.00</strong><small>Ingresos</small></span></div>
                <div class="kp-cash-move negative">↘ <span><strong>- S/ 120.00</strong><small>Egresos</small></span></div>
              </div>
              <div class="kp-cash-step">
                <small>ARQUEO DE CAJA</small>
                <b>Esperado vs. real</b>
                <div class="kp-cash-line"><span>Esperado</span><b>S/ 930.00</b></div>
                <div class="kp-cash-line"><span>Contado</span><b>S/ 930.00</b></div>
                <div class="kp-cash-ok">✓ Caja cuadrada<br><small>Diferencia: S/ 0.00</small></div>
              </div>
            </div>
            <div class="kp-module-tags">
              <span>Apertura</span><span>Ventas del día</span><span>Egresos</span><span>Cierre de caja</span><span>Diferencias</span>
            </div>
          </article>
        </div>
      </section>

      <section id="como-funciona" class="kp-section kp-steps">
        <div class="kp-section-heading kp-reveal">
          <span class="kp-kicker">EMPIEZA SIN COMPLICARTE</span>
          <h2>Tu negocio organizado en<br><em>unos pocos pasos.</em></h2>
        </div>
        <div class="kp-step-grid">
          <div class="kp-step kp-reveal"><b>01</b><div class="kp-step-icon">⌂</div><h3>Configura tu tienda</h3><p>Prepara la información de tu negocio y organiza tus productos.</p></div>
          <div class="kp-step kp-reveal"><b>02</b><div class="kp-step-icon">▣</div><h3>Registra tus ventas</h3><p>Usa el punto de venta para registrar las operaciones del día.</p></div>
          <div class="kp-step kp-reveal"><b>03</b><div class="kp-step-icon">⌁</div><h3>Revisa y decide</h3><p>Consulta tus movimientos y toma decisiones con información más clara.</p></div>
        </div>
      </section>

      <section class="kp-cta-section">
        <div class="kp-cta-content">
          <span class="kp-kicker">ES MOMENTO DE DAR EL SIGUIENTE PASO</span>
          <h2>Tu tienda merece una forma<br>más simple de trabajar.</h2>
          <p>Dedica menos tiempo a ordenar cuentas y más tiempo a hacer crecer tu negocio.</p>
          <a class="kp-btn kp-btn-white" href="/login">Quiero conocer KioPOS <span>→</span></a>
        </div>
        <div class="kp-cta-mark" aria-hidden="true">K</div>
      </section>
    </main>

    <footer class="kp-footer">
      <a class="kp-brand" href="/landing/" aria-label="KioPOS inicio">
        <svg class="kp-brand-logo" viewBox="0 0 200 64" role="img" aria-label="KioPOS">
          <defs>
            <linearGradient id="kp-logo-body-f" x1="0" y1="0" x2="1" y2="1">
              <stop stop-color="#35d8e9" />
              <stop offset="1" stop-color="#087aa9" />
            </linearGradient>
            <linearGradient id="kp-logo-screen-f" x1="0" y1="0" x2="0" y2="1">
              <stop stop-color="#a4f45a" />
              <stop offset="1" stop-color="#34c85b" />
            </linearGradient>
          </defs>
          <g transform="translate(2 7)" stroke="#07344f" stroke-width="2.2" stroke-linejoin="round">
            <path d="M4 25 10 11Q12 7 18 7h26q5 0 6 5l4 13v22H4Z" fill="url(#kp-logo-body-f)" />
            <path d="M14 13h23q3 0 3 3v13H11V17q0-4 3-4Z" fill="url(#kp-logo-screen-f)" />
            <path d="m17 21 6 5 11-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" />
            <path d="M17 37h6m4 0h6m4 0h6M14 43h6m5 0h6m5 0h6" stroke="#e9fbff" stroke-width="3.2" stroke-linecap="round" />
            <path d="M27 6V2h12v5" fill="#fff" />
            <path d="M31 2h4" stroke="#f5a623" stroke-width="3" />
          </g>
          <text x="61" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#16b7a5">Kio</text>
          <text x="116" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#0b2d49">POS</text>
          <path d="M65 52Q111 42 160 50" fill="none" stroke="#f3b51b" stroke-width="3.2" stroke-linecap="round" />
          <path d="M75 57Q119 49 166 55" fill="none" stroke="#1ca9d1" stroke-width="2.4" stroke-linecap="round" />
        </svg>
      </a>
      <p>Una forma más simple de llevar tu negocio.</p>
      <span>© {{ new Date().getFullYear() }} KioPOS. Todos los derechos reservados.</span>
    </footer>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'

const landingRef = ref(null)
const menuOpen = ref(false)
const logoTitleId = 'kp-logo-title-main'
let observer
let resizeObserver

const lockHorizontalOverflow = () => {
  const root = document.documentElement
  const targets = [
    root,
    document.body,
    document.getElementById('app'),
    document.getElementById('q-app'),
    ...document.querySelectorAll('.q-page, .q-page-container, .q-layout')
  ].filter(Boolean)

  targets.forEach((el) => {
    el.style.overflowX = 'hidden'
    el.style.maxWidth = '100%'
  })

  if (root.scrollWidth > root.clientWidth) {
    document.body.style.overflowX = 'clip'
  }
}

const handleKeyDown = (event) => {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

const handleResize = () => {
  if (window.innerWidth > 900 && menuOpen.value) {
    menuOpen.value = false
  }
  lockHorizontalOverflow()
}

watch(menuOpen, (isOpen) => {
  document.body.style.overflowY = isOpen && window.innerWidth <= 900 ? 'hidden' : ''
})

onMounted(() => {
  lockHorizontalOverflow()
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('resize', handleResize)

  if (landingRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => lockHorizontalOverflow())
    resizeObserver.observe(landingRef.value)
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )

  document.querySelectorAll('.kp-reveal').forEach((el) => observer.observe(el))
})

onUnmounted(() => {
  observer?.disconnect()
  resizeObserver?.disconnect()
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('resize', handleResize)
  document.body.style.overflowY = ''
})
</script>

<style>
.kp-landing {
  --navy: #0b3c5d;
  --blue: #1f5f8b;
  --sky: #1fa2c1;
  --cyan: #29b6e8;
  --ink: #17324b;
  --muted: #6b7f91;
  --pale: #f3f8fc;
  --container-max: 1240px;
  --gutter: clamp(16px, 3vw, 40px);

  display: block;
  width: 100%;
  max-width: 100%;
  min-height: 100vh;
  background: #fff;
  color: var(--ink);
  font-family: Inter, "Segoe UI", system-ui, sans-serif;
  overflow-x: hidden;
  position: relative;
}

.kp-landing,
.kp-landing * {
  box-sizing: border-box;
  min-width: 0;
}

.kp-landing img,
.kp-landing svg {
  display: block;
  max-width: 100%;
}

html,
body,
#app,
#q-app {
  width: 100%;
  max-width: 100%;
  margin: 0;
  overflow-x: hidden;
  scroll-behavior: smooth;
}

.kp-landing a {
  text-decoration: none;
}

.kp-reveal {
  opacity: 1;
  transform: none;
  transition: opacity 0.45s ease, transform 0.45s ease;
}

/* Header */
.kp-nav {
  min-height: 82px;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 12px var(--gutter);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  position: relative;
  z-index: 20;
}

.kp-brand {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
}

.kp-brand-logo {
  width: clamp(132px, 14vw, 174px);
  height: auto;
  overflow: hidden;
}

.kp-footer .kp-brand-logo {
  width: 152px;
}

.kp-links {
  display: flex;
  align-items: center;
  gap: clamp(18px, 3vw, 42px);
}

.kp-links a,
.kp-nav-cta {
  font-size: 14px;
  font-weight: 700;
  color: #496174;
  transition: color 0.2s ease, transform 0.2s ease, background 0.2s ease;
  white-space: nowrap;
}

.kp-links a:hover {
  color: var(--sky);
}

.kp-nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.kp-nav-cta {
  background: #eff8fc;
  border: 1px solid #d9edf5;
  padding: 11px 18px;
  border-radius: 10px;
  color: var(--navy);
}

.kp-nav-cta span {
  margin-left: 6px;
  color: var(--sky);
}

.kp-menu {
  display: none;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid #d9edf5;
  background: #eff8fc;
  color: var(--navy);
  font-size: 18px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.kp-mobile-menu {
  display: none;
}

/* Hero */
.kp-hero {
  max-width: var(--container-max);
  min-height: clamp(540px, 74vh, 720px);
  margin: 0 auto;
  padding: clamp(32px, 5vw, 76px) var(--gutter) clamp(64px, 7vw, 96px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: center;
  gap: clamp(28px, 4vw, 64px);
  position: relative;
  overflow: hidden;
}

.kp-hero::before {
  content: "";
  position: absolute;
  right: 0;
  top: -80px;
  width: min(640px, 55vw);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, #e7f7fc 0%, #f5fbfe 52%, transparent 72%);
  pointer-events: none;
  z-index: 0;
}

.kp-hero-copy,
.kp-hero-visual {
  position: relative;
  z-index: 1;
}

.kp-eyebrow,
.kp-kicker {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.8px;
  color: var(--sky);
  text-transform: uppercase;
}

.kp-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.kp-live {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #27b982;
  box-shadow: 0 0 0 5px #27b98226;
}

.kp-hero h1 {
  font-size: clamp(36px, 4.6vw, 66px);
  line-height: 1.06;
  letter-spacing: -0.04em;
  color: var(--navy);
  margin: 20px 0 18px;
  font-weight: 850;
}

.kp-hero h1 em,
.kp-section-heading h2 em,
.kp-module-copy h3 em {
  font-style: normal;
  color: var(--sky);
}

.kp-lead {
  max-width: 540px;
  font-size: clamp(15px, 1.25vw, 17px);
  line-height: 1.75;
  color: #687f90;
  margin: 0;
}

.kp-actions {
  display: flex;
  align-items: center;
  gap: 18px 24px;
  margin-top: 28px;
  flex-wrap: wrap;
}

.kp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 15px 22px;
  border-radius: 11px;
  font-size: 14px;
  font-weight: 800;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.kp-btn-primary {
  color: #fff;
  background: linear-gradient(120deg, var(--navy), var(--blue));
  box-shadow: 0 12px 24px #0b3c5d26;
}

.kp-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 30px #0b3c5d36;
}

.kp-btn-white {
  color: var(--navy);
  background: #fff;
  box-shadow: 0 14px 30px #051d3038;
}

.kp-btn-white:hover {
  transform: translateY(-2px);
}

.kp-text-link {
  font-size: 13px;
  font-weight: 700;
  color: var(--navy);
}

.kp-text-link span {
  color: var(--sky);
  margin-left: 6px;
}

.kp-proof {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
  color: #8294a1;
  font-size: 12px;
}

.kp-avatars {
  display: flex;
  padding-left: 5px;
}

.kp-avatars b {
  width: 28px;
  height: 28px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #dff4fb;
  color: var(--navy);
  display: grid;
  place-items: center;
  margin-left: -6px;
  font-size: 11px;
}

.kp-avatars b:nth-child(2) {
  background: #e7f2e9;
  color: #29936b;
}

.kp-avatars b:nth-child(3) {
  background: #e9e9fc;
  color: #5b5ac4;
}

/* Hero Visual */
.kp-hero-visual {
  min-height: 440px;
  display: grid;
  place-items: center;
  padding: 20px 12px;
  overflow: hidden;
}

.kp-orbit {
  position: absolute;
  border: 1px solid #b8e4f1;
  border-radius: 50%;
  width: min(440px, 86%);
  aspect-ratio: 1;
  pointer-events: none;
}

.kp-orbit-two {
  width: min(500px, 96%);
  border-style: dashed;
  opacity: 0.5;
}

.kp-dashboard {
  position: relative;
  z-index: 2;
  width: min(100%, 480px);
  background: #fff;
  border: 1px solid #e4edf3;
  border-radius: 20px;
  padding: clamp(18px, 2.2vw, 26px);
  box-shadow: 0 24px 60px #143c591e;
  transform: rotate(-1deg);
  transform-origin: center;
}

.kp-dash-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.kp-dash-head small {
  display: block;
  font-size: 9px;
  letter-spacing: 1.4px;
  color: #8b9aa6;
  font-weight: 800;
}

.kp-dash-head strong {
  display: block;
  color: var(--navy);
  font-size: 20px;
  margin-top: 4px;
}

.kp-dash-avatar {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: linear-gradient(145deg, var(--navy), var(--sky));
  display: grid;
  place-items: center;
  color: #fff;
  font-weight: 900;
  flex-shrink: 0;
}

.kp-dash-date {
  font-size: 11px;
  color: #91a0ac;
  margin: 12px 0;
}

.kp-stat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.kp-stat {
  padding: 14px;
  border: 1px solid #eaf0f4;
  border-radius: 12px;
}

.kp-stat span,
.kp-stat small {
  display: block;
  font-size: 10px;
  color: #8495a2;
}

.kp-stat b {
  display: block;
  font-size: clamp(16px, 1.5vw, 20px);
  color: var(--navy);
  margin: 6px 0 4px;
}

.kp-stat small.kp-positive {
  color: #1ca678;
}

.kp-chart-card {
  margin-top: 14px;
  border: 1px solid #eaf0f4;
  border-radius: 12px;
  padding: 14px;
}

.kp-chart-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.kp-chart-title b {
  font-size: 12px;
  color: var(--navy);
}

.kp-chart-title span {
  font-size: 10px;
  color: #8a9aa6;
}

.kp-chart {
  height: 125px;
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.kp-chart-y {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 9px;
  color: #9baab4;
}

.kp-chart svg {
  width: 100%;
  height: 100%;
}

.kp-chart-days {
  display: flex;
  justify-content: space-between;
  margin-left: 28px;
  font-size: 10px;
  color: #9baab4;
  margin-top: 4px;
}

.kp-dash-bottom {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
  font-size: 10px;
  color: #8495a2;
}

.kp-dash-bottom span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.kp-dash-bottom i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.kp-dot-blue {
  background: var(--sky);
}

.kp-dot-green {
  background: #25b47d;
}

.kp-float {
  position: absolute;
  z-index: 3;
  background: #fff;
  box-shadow: 0 12px 35px #123b591e;
  border: 1px solid #edf2f5;
  border-radius: 13px;
  padding: 11px 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: calc(100% - 24px);
}

.kp-float b,
.kp-float small {
  display: block;
}

.kp-float b {
  font-size: 11px;
  color: var(--navy);
}

.kp-float small {
  font-size: 10px;
  color: #91a0ac;
  margin-top: 2px;
}

.kp-float-top {
  top: 8px;
  right: 8px;
}

.kp-float-bottom {
  bottom: 8px;
  left: 8px;
}

.kp-float-icon,
.kp-check {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: #e9f8fc;
  color: var(--sky);
  display: grid;
  place-items: center;
  font-weight: 900;
  flex-shrink: 0;
}

.kp-check {
  background: #e7f8ef;
  color: #20a876;
}

.kp-scroll {
  position: absolute;
  bottom: 20px;
  left: var(--gutter);
  font-size: 10px;
  letter-spacing: 1.5px;
  color: #9aabb6;
  font-weight: 800;
}

.kp-scroll span {
  color: var(--sky);
  font-size: 14px;
  margin-left: 8px;
}

/* Strip */
.kp-strip {
  background: var(--navy);
  padding: 26px max(var(--gutter), calc((100% - var(--container-max)) / 2 + var(--gutter)));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: #fff;
}

.kp-strip div b,
.kp-strip div span {
  display: block;
}

.kp-strip div b {
  font-size: 11px;
  letter-spacing: 1.4px;
  color: #7ed5ee;
}

.kp-strip div span {
  font-size: 12px;
  color: #d1e1eb;
  margin-top: 4px;
}

.kp-strip > i {
  height: 28px;
  width: 1px;
  background: #ffffff26;
}

/* Sections */
.kp-section {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: clamp(72px, 8vw, 118px) var(--gutter);
}

.kp-section-heading {
  text-align: center;
  max-width: 720px;
  margin: 0 auto clamp(38px, 4.5vw, 56px);
}

.kp-section-heading h2 {
  font-size: clamp(30px, 3.6vw, 48px);
  line-height: 1.14;
  letter-spacing: -0.03em;
  color: var(--navy);
  margin: 14px 0;
}

.kp-section-heading p {
  font-size: 15px;
  line-height: 1.75;
  color: #7a8d9b;
  max-width: 600px;
  margin: 0 auto;
}

/* Benefits */
.kp-benefit-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.kp-benefit {
  padding: 28px 24px 24px;
  border: 1px solid #e6eef3;
  border-radius: 16px;
  background: #fff;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  display: flex;
  flex-direction: column;
}

.kp-benefit:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px #143c5912;
  border-color: #c5e8f2;
}

.kp-icon {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: #eaf7fb;
  color: var(--sky);
  display: grid;
  place-items: center;
  font-size: 22px;
}

.kp-benefit h3 {
  font-size: 18px;
  line-height: 1.35;
  color: var(--navy);
  margin: 22px 0 10px;
}

.kp-benefit p {
  font-size: 13px;
  line-height: 1.75;
  color: #7b8e9b;
  margin: 0;
}

.kp-benefit > span {
  margin-top: auto;
  padding-top: 20px;
  font-size: 10px;
  letter-spacing: 1.5px;
  font-weight: 800;
  color: #9aabb6;
}

/* Features */
.kp-features {
  max-width: none;
  background: #f4f9fc;
  padding-inline: max(var(--gutter), calc((100% - var(--container-max)) / 2 + var(--gutter)));
}

.kp-feature-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 20px;
  align-items: stretch;
}

.kp-feature-main {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background: linear-gradient(145deg, #0b3c5d, #12577c);
  padding: clamp(24px, 3vw, 38px);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
}

.kp-feature-symbol {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  background: #ffffff1a;
  display: grid;
  place-items: center;
  color: #8de1f4;
  font-size: 22px;
  margin-bottom: 20px;
}

.kp-feature-tag {
  font-size: 10px;
  letter-spacing: 1.6px;
  color: #70d3ec;
  font-weight: 800;
}

.kp-feature-main h3 {
  font-size: clamp(26px, 2.5vw, 34px);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 12px 0;
}

.kp-feature-main > .kp-feature-copy p {
  font-size: 13px;
  line-height: 1.75;
  color: #d1e3ed;
  max-width: 420px;
}

.kp-feature-main ul {
  padding: 0;
  list-style: none;
  margin: 18px 0 0;
}

.kp-feature-main li {
  font-size: 12px;
  color: #e0edf3;
  margin: 9px 0;
}

.kp-feature-main li::before {
  content: "✓";
  color: #65d1ed;
  margin-right: 9px;
}

.kp-feature-visual {
  display: flex;
  justify-content: center;
  margin-bottom: calc(-1 * clamp(24px, 3vw, 38px));
}

.kp-mini-pos {
  width: min(100%, 400px);
  background: #fff;
  border: 1px solid #e7eef3;
  border-radius: 14px 14px 0 0;
  padding: 16px 18px;
  box-shadow: 0 0 35px #061f3636;
  color: var(--ink);
}

.kp-mini-top {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--navy);
  padding-bottom: 10px;
  border-bottom: 1px solid #edf1f4;
}

.kp-mini-top span {
  font-size: 10px;
  color: #20a876;
}

.kp-mini-product {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f3f6;
}

.kp-mini-product > span {
  width: 30px;
  height: 30px;
  background: #f1f7fa;
  border-radius: 8px;
  display: grid;
  place-items: center;
}

.kp-mini-product div {
  flex: 1;
}

.kp-mini-product b,
.kp-mini-product small {
  display: block;
}

.kp-mini-product b {
  font-size: 11px;
}

.kp-mini-product small {
  font-size: 9px;
  color: #8a9aa6;
}

.kp-mini-product strong {
  font-size: 12px;
  color: var(--navy);
}

.kp-mini-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  font-size: 11px;
}

.kp-mini-total b {
  color: var(--navy);
  font-size: 15px;
}

.kp-mini-pay {
  background: var(--sky);
  color: #fff;
  text-align: center;
  border-radius: 8px;
  padding: 10px;
  font-size: 11px;
  font-weight: 800;
}

.kp-feature-stack {
  display: grid;
  gap: 16px;
}

.kp-feature-card {
  background: #fff;
  border: 1px solid #e5edf2;
  border-radius: 16px;
  padding: 24px;
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr);
  column-gap: 16px;
  align-content: start;
}

.kp-feature-card .kp-feature-symbol {
  background: #eaf7fb;
  color: var(--sky);
  margin: 0;
}

.kp-feature-card .kp-feature-tag {
  color: var(--sky);
}

.kp-feature-card h3 {
  font-size: 19px;
  color: var(--navy);
  margin: 6px 0 8px;
}

.kp-feature-card p {
  font-size: 13px;
  line-height: 1.7;
  color: #7b8e9b;
  margin: 0;
}

.kp-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 14px;
}

.kp-pills span {
  font-size: 10px;
  color: #557184;
  background: #f1f7fa;
  border-radius: 30px;
  padding: 6px 11px;
  font-weight: 700;
}

.kp-assistant {
  margin-top: 20px;
  padding: 24px 28px;
  background: #fff;
  border: 1px solid #e3edf2;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.kp-assistant-icon {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #eaf7fb;
  color: var(--sky);
  border-radius: 13px;
  font-size: 22px;
}

.kp-assistant h3 {
  font-size: 18px;
  color: var(--navy);
  margin: 4px 0;
}

.kp-assistant p {
  font-size: 13px;
  color: #7b8e9b;
  margin: 0;
}

.kp-assistant > a {
  margin-left: auto;
  color: var(--sky);
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
}

/* Modules */
.kp-real-modules {
  max-width: none;
  background: #fff;
  padding-inline: max(var(--gutter), calc((100% - var(--container-max)) / 2 + var(--gutter)));
}

.kp-module-grid {
  display: grid;
  gap: 24px;
}

.kp-module-card {
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 18px 50px #0b3c5d14;
}

.kp-module-assistant {
  background: radial-gradient(circle at 80% 10%, #155875 0, #092e4b 48%, #071f38 100%);
  color: #fff;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 32px;
  padding: clamp(24px, 4vw, 44px);
  position: relative;
}

.kp-module-assistant::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(#ffffff22 1px, transparent 1px);
  background-size: 22px 22px;
  opacity: 0.35;
  pointer-events: none;
}

.kp-module-copy,
.kp-module-aside {
  position: relative;
  z-index: 1;
}

.kp-module-label {
  display: inline-flex;
  background: #f5a623;
  color: #192f42;
  padding: 8px 14px;
  border-radius: 30px;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1.2px;
}

.kp-module-copy h3 {
  font-size: clamp(28px, 3.3vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin: 18px 0 12px;
  color: #fff;
}

.kp-module-copy > p {
  font-size: 14px;
  line-height: 1.75;
  color: #d0e1ed;
  max-width: 540px;
  margin: 0;
}

.kp-chat-preview {
  margin-top: 24px;
  background: #f7fbfd;
  border: 4px solid #42b7c6;
  border-radius: 20px;
  padding: 18px;
  color: var(--ink);
  box-shadow: 0 15px 40px #00172c55;
  max-width: 540px;
}

.kp-chat-head {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #e4edf2;
  padding-bottom: 12px;
  font-size: 13px;
}

.kp-chat-avatar {
  width: 28px;
  height: 28px;
  background: #20a6c0;
  color: #fff;
  border-radius: 8px;
  display: grid;
  place-items: center;
}

.kp-chat-head i {
  margin-left: auto;
  color: #21a678;
  font-size: 11px;
  font-style: normal;
}

.kp-chat-question {
  margin: 14px 0 8px auto;
  max-width: 88%;
  background: var(--navy);
  color: #fff;
  padding: 11px 14px;
  border-radius: 12px 12px 3px 12px;
  font-size: 12px;
}

.kp-chat-answer {
  max-width: 92%;
  background: #fff;
  border: 1px solid #e8eef2;
  border-radius: 3px 12px 12px 12px;
  padding: 12px 14px;
  font-size: 12px;
  line-height: 1.65;
  color: #4c6273;
}

.kp-chat-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.kp-chat-chips span {
  background: #eaf7fb;
  border: 1px solid #d6edf4;
  color: #416477;
  border-radius: 30px;
  padding: 7px 11px;
  font-size: 10px;
  font-weight: 600;
}

.kp-module-aside {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-content: center;
}

.kp-insight {
  background: #fff;
  border-radius: 14px;
  padding: 18px;
  color: var(--navy);
  box-shadow: 0 10px 24px #00172c26;
}

.kp-insight small,
.kp-insight b,
.kp-insight span {
  display: block;
}

.kp-insight small {
  font-size: 9px;
  letter-spacing: 1.2px;
  color: var(--sky);
  font-weight: 900;
}

.kp-insight b {
  font-size: 14px;
  margin: 8px 0 4px;
}

.kp-insight span {
  font-size: 11px;
  color: #7b8e9b;
}

/* Cash module */
.kp-module-cash {
  background: #f4f9fc;
  border: 1px solid #e2edf3;
  padding: clamp(24px, 4vw, 44px);
}

.kp-module-cash .kp-module-copy h3 {
  color: var(--navy);
}

.kp-module-cash .kp-module-copy > p {
  color: #6b7f91;
}

.kp-cash-demo {
  margin-top: 28px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.kp-cash-step {
  background: #fff;
  border: 1px solid #e5edf2;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.kp-step-pill {
  align-self: flex-start;
  background: #eaf7fb;
  color: var(--sky);
  font-size: 10px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
}

.kp-cash-step small {
  font-size: 10px;
  letter-spacing: 1px;
  color: #8a9aa6;
  font-weight: 700;
}

.kp-cash-step b {
  font-size: 16px;
  color: var(--navy);
}

.kp-cash-drawer {
  background: #f4f9fc;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--navy);
}

.kp-cash-line {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  padding-top: 8px;
  border-top: 1px solid #eef3f6;
}

.kp-cash-move {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 800;
}

.kp-cash-move.positive {
  background: #e9f9f1;
  color: #178a5c;
}

.kp-cash-move.negative {
  background: #fff1f0;
  color: #c93b32;
}

.kp-cash-move span small {
  display: block;
  font-weight: 600;
  color: inherit;
  opacity: 0.8;
}

.kp-cash-ok {
  margin-top: auto;
  background: #e9f9f1;
  color: #157d53;
  border-radius: 12px;
  padding: 12px;
  font-size: 12px;
  font-weight: 800;
}

.kp-module-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.kp-module-tags span {
  background: #fff;
  border: 1px solid #dce8ef;
  color: #496174;
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 11px;
  font-weight: 700;
}

/* Steps */
.kp-step-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.kp-step {
  background: #fff;
  border: 1px solid #e5edf2;
  border-radius: 18px;
  padding: 28px 24px;
  position: relative;
}

.kp-step > b {
  font-size: 40px;
  line-height: 1;
  color: #e2eff6;
  font-weight: 900;
}

.kp-step-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #eaf7fb;
  color: var(--sky);
  display: grid;
  place-items: center;
  font-size: 20px;
  margin: 16px 0 14px;
}

.kp-step h3 {
  font-size: 18px;
  color: var(--navy);
  margin: 0 0 8px;
}

.kp-step p {
  font-size: 13px;
  line-height: 1.7;
  color: #7b8e9b;
  margin: 0;
}

/* CTA */
.kp-cta-section {
  max-width: var(--container-max);
  margin: 0 auto clamp(64px, 7vw, 96px);
  padding: clamp(44px, 6vw, 72px) clamp(24px, 5vw, 64px);
  border-radius: 26px;
  background: linear-gradient(135deg, var(--navy), #12577c 65%, var(--sky));
  color: #fff;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.kp-cta-content {
  position: relative;
  z-index: 1;
  max-width: 600px;
}

.kp-cta-section .kp-kicker {
  color: #8de1f4;
}

.kp-cta-section h2 {
  font-size: clamp(28px, 3.6vw, 44px);
  line-height: 1.15;
  margin: 14px 0 12px;
  letter-spacing: -0.02em;
}

.kp-cta-section p {
  font-size: 15px;
  line-height: 1.7;
  color: #d6e8f2;
  margin: 0 0 26px;
}

.kp-cta-mark {
  font-size: clamp(110px, 16vw, 210px);
  font-weight: 900;
  line-height: 0.85;
  color: #ffffff14;
  user-select: none;
}

/* Footer */
.kp-footer {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 36px var(--gutter) 48px;
  border-top: 1px solid #e7eff4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.kp-footer p,
.kp-footer span {
  font-size: 13px;
  color: #7b8e9b;
  margin: 0;
}

/* Pantallas muy anchas / laptops grandes */
@media (min-width: 1440px) {
  .kp-landing {
    --container-max: 1360px;
  }

  .kp-hero {
    gap: 72px;
  }

  .kp-dashboard {
    width: min(100%, 540px);
  }
}

/* Tablet y laptops pequeñas */
@media (max-width: 1080px) {
  .kp-benefit-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .kp-feature-layout,
  .kp-module-assistant {
    grid-template-columns: 1fr;
  }

  .kp-cash-demo,
  .kp-step-grid {
    grid-template-columns: 1fr;
  }
}

/* Móvil */
@media (max-width: 900px) {
  .kp-links,
  .kp-nav-cta {
    display: none;
  }

  .kp-menu {
    display: inline-flex;
  }

  .kp-mobile-menu {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px var(--gutter) 20px;
    background: #fff;
    border-bottom: 1px solid #e5edf2;
    position: sticky;
    top: 0;
    z-index: 19;
  }

  .kp-mobile-menu a {
    padding: 12px 14px;
    border-radius: 10px;
    color: var(--navy);
    font-weight: 700;
    font-size: 15px;
  }

  .kp-mobile-menu a:hover {
    background: #f4f9fc;
  }

  .kp-mobile-cta {
    margin-top: 6px;
    background: var(--navy) !important;
    color: #fff !important;
    text-align: center;
  }

  .kp-hero {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-top: 24px;
    padding-bottom: 56px;
    gap: 40px;
  }

  .kp-hero::before {
    width: 320px;
    right: -60px;
    top: -60px;
  }

  .kp-scroll {
    display: none;
  }

  .kp-hero-visual {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: auto;
    padding: 0;
  }

  .kp-orbit,
  .kp-orbit-two {
    display: none;
  }

  .kp-dashboard {
    transform: none;
    width: 100%;
  }

  .kp-float {
    position: static;
    width: 100%;
    max-width: 100%;
    justify-content: flex-start;
  }

  .kp-strip {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .kp-strip > i {
    display: none;
  }

  .kp-module-aside {
    grid-template-columns: 1fr;
  }

  .kp-assistant {
    flex-direction: column;
    align-items: flex-start;
  }

  .kp-assistant > a {
    margin-left: 0;
  }

  .kp-cta-section {
    margin-inline: var(--gutter);
    flex-direction: column;
    align-items: flex-start;
  }

  .kp-cta-mark {
    display: none;
  }

  .kp-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 560px) {
  .kp-benefit-grid {
    grid-template-columns: 1fr;
  }

  .kp-stat-grid {
    grid-template-columns: 1fr;
  }

  .kp-btn {
    width: 100%;
  }
}
</style>