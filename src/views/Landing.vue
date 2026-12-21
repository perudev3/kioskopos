
<template>
  <div class="kp-landing">
    <header class="kp-nav">
      <a class="kp-brand" href="/landing/" aria-label="KioPOS inicio"><svg class="kp-brand-logo" viewBox="0 0 200 64" role="img" aria-labelledby="kp-logo-title"><title id="kp-logo-title">KioPOS</title><defs><linearGradient id="kp-logo-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35d8e9"/><stop offset="1" stop-color="#087aa9"/></linearGradient><linearGradient id="kp-logo-screen" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a4f45a"/><stop offset="1" stop-color="#34c85b"/></linearGradient></defs><g transform="translate(2 7)" stroke="#07344f" stroke-width="2.2" stroke-linejoin="round"><path d="M4 25 10 11Q12 7 18 7h26q5 0 6 5l4 13v22H4Z" fill="url(#kp-logo-body)"/><path d="M14 13h23q3 0 3 3v13H11V17q0-4 3-4Z" fill="url(#kp-logo-screen)"/><path d="m17 21 6 5 11-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M17 37h6m4 0h6m4 0h6M14 43h6m5 0h6m5 0h6" stroke="#e9fbff" stroke-width="3.2" stroke-linecap="round"/><path d="M27 6V2h12v5" fill="#fff"/><path d="M31 2h4" stroke="#f5a623" stroke-width="3"/></g><text x="61" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#16b7a5">Kio</text><text x="116" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#0b2d49">POS</text><path d="M65 52Q111 42 160 50" fill="none" stroke="#f3b51b" stroke-width="3.2" stroke-linecap="round"/><path d="M75 57Q119 49 166 55" fill="none" stroke="#1ca9d1" stroke-width="2.4" stroke-linecap="round"/></svg></a>
      <nav class="kp-links"><a href="#beneficios">Beneficios</a><a href="#funciones">Funciones</a><a href="#como-funciona">Cómo funciona</a></nav>
      <a class="kp-nav-cta" href="/login">Ingresar <span>↗</span></a>
      <button class="kp-menu" @click="menuOpen = !menuOpen" aria-label="Abrir menú">☰</button>
    </header>
    <div v-if="menuOpen" class="kp-mobile-menu"><a href="#beneficios" @click="menuOpen=false">Beneficios</a><a href="#funciones" @click="menuOpen=false">Funciones</a><a href="#como-funciona" @click="menuOpen=false">Cómo funciona</a><a href="/login">Ingresar</a></div>

    <main>
      <section class="kp-hero">
        <div class="kp-hero-glow"></div>
        <div class="kp-hero-copy">
          <div class="kp-eyebrow"><span class="kp-live"></span> TU NEGOCIO, MÁS SIMPLE</div>
          <h1>Tu tienda en orden.<br><em>Tus decisiones</em> más claras.</h1>
          <p class="kp-lead">Vende, organiza tus productos y entiende cómo va tu negocio desde un solo lugar. KioPOS te ayuda a dejar atrás los apuntes y tener el control en tus manos.</p>
          <div class="kp-actions"><a class="kp-btn kp-btn-primary" href="/login">Conoce KioPOS <span>→</span></a><a class="kp-text-link" href="#funciones">Descubre todo lo que puedes hacer <span>↓</span></a></div>
          <div class="kp-proof"><div class="kp-avatars"><b>店</b><b>✓</b><b>+</b></div><span>Hecho para el día a día de tiendas y bodegas</span></div>
        </div>
        <div class="kp-hero-visual">
          <div class="kp-orbit kp-orbit-one"></div><div class="kp-orbit kp-orbit-two"></div>
          <div class="kp-float kp-float-top"><span class="kp-float-icon">↗</span><span><b>Tu negocio, a la vista</b><small>Información organizada</small></span></div>
          <div class="kp-dashboard">
            <div class="kp-dash-head"><div><small>RESUMEN DEL NEGOCIO</small><strong>¡Hola! 👋</strong></div><span class="kp-dash-avatar">K</span></div>
            <div class="kp-dash-date">Vista general · Hoy</div>
            <div class="kp-stat-grid"><div class="kp-stat"><span>Ventas del día</span><b>S/ 1,280.00</b><small class="kp-positive">↑ Actividad de hoy</small></div><div class="kp-stat"><span>Ganancia estimada</span><b>S/ 348.50</b><small>Control de resultados</small></div></div>
            <div class="kp-chart-card"><div class="kp-chart-title"><b>Movimiento de ventas</b><span>Últimos 7 días</span></div><div class="kp-chart"><div class="kp-chart-y"><i>1.2k</i><i>800</i><i>400</i><i>0</i></div><svg viewBox="0 0 420 125" preserveAspectRatio="none" role="img" aria-label="Gráfico ilustrativo de ventas"><defs><linearGradient id="kpArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#29b6e8" stop-opacity=".3"/><stop offset="1" stop-color="#29b6e8" stop-opacity="0"/></linearGradient></defs><path d="M0 100 C30 95 35 75 65 82 S105 95 130 61 S170 75 195 55 S235 66 260 38 S300 56 325 31 S370 42 420 12 L420 125 L0 125Z" fill="url(#kpArea)"/><path d="M0 100 C30 95 35 75 65 82 S105 95 130 61 S170 75 195 55 S235 66 260 38 S300 56 325 31 S370 42 420 12" fill="none" stroke="#1fa2c1" stroke-width="3" stroke-linecap="round"/></svg></div><div class="kp-chart-days"><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span></div></div>
            <div class="kp-dash-bottom"><span><i class="kp-dot-blue"></i> Productos organizados</span><span><i class="kp-dot-green"></i> Control diario</span></div>
          </div>
          <div class="kp-float kp-float-bottom"><span class="kp-check">✓</span><span><b>Menos tareas manuales</b><small>Más tiempo para atender</small></span></div>
        </div>
        <div class="kp-scroll">DESLIZA PARA DESCUBRIR <span>↓</span></div>
      </section>

      <section class="kp-strip"><div><b>VENTAS</b><span>Registra cada operación</span></div><i></i><div><b>PRODUCTOS</b><span>Ten todo organizado</span></div><i></i><div><b>CONTROL</b><span>Conoce tus números</span></div><i></i><div><b>GESTIÓN</b><span>Administra con claridad</span></div></section>

      <section id="beneficios" class="kp-section kp-benefits">
        <div class="kp-section-heading kp-reveal"><span class="kp-kicker">EL CAMBIO SE NOTA EN EL DÍA A DÍA</span><h2>Deja de perseguir los números.<br><em>Empieza a tener el control.</em></h2><p>Cuando tienes la información de tu negocio ordenada, atender y administrar se vuelve mucho más sencillo.</p></div>
        <div class="kp-benefit-grid">
          <article class="kp-benefit kp-reveal"><div class="kp-icon">⌁</div><h3>¿No sabes cuánto vendiste?</h3><p>Registra tus ventas y consulta el movimiento de tu negocio sin depender de cuadernos o cálculos al final del día.</p><span>01 / VENTAS</span></article>
          <article class="kp-benefit kp-reveal"><div class="kp-icon">▦</div><h3>¿Pierdes de vista tus productos?</h3><p>Organiza tu catálogo, precios y existencias. Actualiza el stock cuando recibas mercadería y mantén tus productos al día.</p><span>02 / PRODUCTOS</span></article>
          <article class="kp-benefit kp-reveal"><div class="kp-icon">↗</div><h3>¿Confundes venta con ganancia?</h3><p>Visualiza ventas, ganancias y movimientos para comprender mejor cómo está funcionando tu tienda.</p><span>03 / RESULTADOS</span></article>
          <article class="kp-benefit kp-reveal"><div class="kp-icon">◷</div><h3>¿Todo depende de ti?</h3><p>Gestiona usuarios y organiza tareas para que el trabajo diario no tenga que recaer en una sola persona.</p><span>04 / ORGANIZACIÓN</span></article>
        </div>
      </section>

      <section id="funciones" class="kp-section kp-features">
        <div class="kp-section-heading kp-reveal"><span class="kp-kicker">TODO CONECTADO EN UN SOLO LUGAR</span><h2>Las herramientas que tu tienda<br><em>necesita para avanzar.</em></h2><p>Funciones pensadas para simplificar la operación diaria de una bodega, minimarket o pequeño comercio.</p></div>
        <div class="kp-feature-layout">
          <div class="kp-feature-main kp-reveal"><div class="kp-feature-symbol">▣</div><span class="kp-feature-tag">VENTA ÁGIL</span><h3>Punto de venta<br>simple y práctico.</h3><p>Registra operaciones de forma ordenada y trabaja con distintos medios de pago. Atiende con más agilidad y conserva el historial de tus ventas.</p><ul><li>Registro de ventas</li><li>Efectivo, tarjeta, Yape, Plin y pagos pendientes</li><li>Consulta de operaciones</li></ul><div class="kp-feature-visual"><div class="kp-mini-pos"><div class="kp-mini-top"><b>KioPOS</b><span>● En línea</span></div><div class="kp-mini-product"><span>🥤</span><div><b>Gaseosa personal</b><small>Producto de ejemplo</small></div><strong>S/ 3.50</strong></div><div class="kp-mini-product"><span>🍪</span><div><b>Galletas</b><small>Producto de ejemplo</small></div><strong>S/ 2.00</strong></div><div class="kp-mini-total"><span>Total de venta</span><b>S/ 5.50</b></div><div class="kp-mini-pay">Registrar venta&nbsp; →</div></div></div></div>
          <div class="kp-feature-stack">
            <article class="kp-feature-card kp-reveal"><div class="kp-feature-symbol">▤</div><div><span class="kp-feature-tag">CATÁLOGO Y STOCK</span><h3>Productos siempre organizados.</h3><p>Administra productos, precios, códigos de barras y existencias. Registra ingresos de mercadería y consulta el stock disponible.</p></div><div class="kp-pills"><span>Productos</span><span>Códigos de barras</span><span>Actualización de stock</span></div></article>
            <article class="kp-feature-card kp-reveal"><div class="kp-feature-symbol">◒</div><div><span class="kp-feature-tag">INFORMACIÓN DEL NEGOCIO</span><h3>Entiende tus resultados.</h3><p>Consulta gráficos y resúmenes de ventas y ganancias. Registra egresos y movimientos de capital para tener una visión más completa.</p></div><div class="kp-pills"><span>Dashboard</span><span>Ganancias</span><span>Egresos y capital</span></div></article>
            <article class="kp-feature-card kp-reveal"><div class="kp-feature-symbol">◎</div><div><span class="kp-feature-tag">HERRAMIENTAS ADICIONALES</span><h3>Más formas de hacer crecer tu tienda.</h3><p>Gestiona usuarios, pagos pendientes, catálogo digital y herramientas de administración desde la misma plataforma.</p></div><div class="kp-pills"><span>Usuarios</span><span>Catálogo digital</span><span>Gestión avanzada</span></div></article>
          </div>
        </div>
        <div class="kp-assistant kp-reveal"><div class="kp-assistant-icon">✦</div><div><span class="kp-kicker">UN APOYO MÁS PARA TU NEGOCIO</span><h3>Conoce el Asistente KioPOS</h3><p>Una herramienta integrada para acompañar la gestión de tu tienda y facilitar el acceso a información útil.</p></div><a href="/login">Explorar plataforma ↗</a></div>
      </section>

      <section class="kp-section kp-real-modules">
        <div class="kp-section-heading kp-reveal"><span class="kp-kicker">FUNCIONES QUE HACEN LA DIFERENCIA</span><h2>Herramientas para trabajar<br><em>con más orden y claridad.</em></h2><p>Explora cómo KioPOS te ayuda a consultar tu negocio y mantener cada movimiento de caja bajo control.</p></div>
        <div class="kp-module-grid">
          <article class="kp-module-card kp-module-assistant kp-reveal">
            <div class="kp-module-copy"><span class="kp-module-label">✦ NUEVO · ASISTENTE KIOPOS</span><h3>Haz preguntas.<br><em>Obtén respuestas con tus datos.</em></h3><p>Consulta información de tu negocio conversando con el asistente. Pregunta por ventas, cobros pendientes, stock crítico, ganancias y reposición. Sus respuestas se basan en la información registrada en KioPOS.</p><div class="kp-chat-preview"><div class="kp-chat-head"><span class="kp-chat-avatar">✦</span><b>Asistente KioPOS</b><i>● En línea</i></div><div class="kp-chat-question">Dame un resumen de cómo está mi tienda.</div><div class="kp-chat-answer">Puedes revisar tus ventas, cobros pendientes y productos por reponer a partir de la información registrada en tu negocio.</div><div class="kp-chat-chips"><span>¿Cuánto vendí hoy?</span><span>¿Qué debo reponer?</span><span>¿Cuánto tengo por cobrar?</span></div></div></div>
            <div class="kp-module-aside"><div class="kp-insight"><small>VENTAS</small><b>Consulta el movimiento</b><span>Información del negocio</span></div><div class="kp-insight"><small>POR COBRAR</small><b>Identifica saldos pendientes</b><span>Seguimiento de cobros</span></div><div class="kp-insight"><small>STOCK CRÍTICO</small><b>Detecta qué reponer</b><span>Control de existencias</span></div><div class="kp-insight"><small>GANANCIAS</small><b>Entiende tus resultados</b><span>Datos para decidir</span></div></div>
          </article>
          <article class="kp-module-card kp-module-cash kp-reveal">
            <div class="kp-module-copy"><span class="kp-module-label">CONTROL DE CAJA</span><h3>Abre y cierra tu caja<br><em>con total claridad.</em></h3><p>Registra el efectivo inicial, controla ingresos y egresos, y compara cuánto debería haber en caja con el monto contado al cierre. Identifica diferencias y mantén los movimientos de caja organizados.</p></div>
            <div class="kp-cash-demo">
              <div class="kp-cash-step"><span class="kp-step-pill">PASO 1</span><small>APERTURA Y CIERRE</small><b>Apertura de caja</b><div class="kp-cash-drawer" aria-label="Ilustración de caja registradora"><span class="kp-cash-register">▣</span><span class="kp-cash-keys">▦　▦　▦</span><small>CONTROL DE CAJA</small></div><div class="kp-cash-line"><span>Monto inicial</span><b>S/ 200.00</b></div><div class="kp-cash-line"><span>Cierre de caja</span><b>Registrar</b></div></div>
              <div class="kp-cash-step"><small>INGRESOS Y EGRESOS</small><b>Movimientos</b><div class="kp-cash-move positive">↗ <span><strong>+ S/ 850.00</strong><small>Ingresos</small></span></div><div class="kp-cash-move negative">↘ <span><strong>- S/ 120.00</strong><small>Egresos</small></span></div></div>
              <div class="kp-cash-step"><small>ARQUEO DE CAJA</small><b>Esperado vs. real</b><div class="kp-cash-line"><span>Esperado</span><b>S/ 930.00</b></div><div class="kp-cash-line"><span>Contado</span><b>S/ 930.00</b></div><div class="kp-cash-ok">✓ Caja cuadrada<br><small>Diferencia: S/ 0.00</small></div></div>
            </div>
            <div class="kp-module-tags"><span>Apertura</span><span>Ventas del día</span><span>Egresos</span><span>Cierre de caja</span><span>Diferencias</span></div>
          </article>
        </div>
      </section>

      <section id="como-funciona" class="kp-section kp-steps">
        <div class="kp-section-heading kp-reveal"><span class="kp-kicker">EMPIEZA SIN COMPLICARTE</span><h2>Tu negocio organizado en<br><em>unos pocos pasos.</em></h2></div>
        <div class="kp-step-grid"><div class="kp-step kp-reveal"><b>01</b><div class="kp-step-icon">⌂</div><h3>Configura tu tienda</h3><p>Prepara la información de tu negocio y organiza tus productos.</p></div><div class="kp-step kp-reveal"><b>02</b><div class="kp-step-icon">▣</div><h3>Registra tus ventas</h3><p>Usa el punto de venta para registrar las operaciones del día.</p></div><div class="kp-step kp-reveal"><b>03</b><div class="kp-step-icon">⌁</div><h3>Revisa y decide</h3><p>Consulta tus movimientos y toma decisiones con información más clara.</p></div></div>
      </section>

      <section class="kp-cta-section"><div class="kp-cta-glow"></div><div class="kp-cta-content"><span class="kp-kicker">ES MOMENTO DE DAR EL SIGUIENTE PASO</span><h2>Tu tienda merece una forma<br>más simple de trabajar.</h2><p>Dedica menos tiempo a ordenar cuentas y más tiempo a hacer crecer tu negocio.</p><a class="kp-btn kp-btn-white" href="/login">Quiero conocer KioPOS <span>→</span></a></div><div class="kp-cta-mark">K</div></section>
    </main>
    <footer class="kp-footer"><a class="kp-brand" href="/landing/" aria-label="KioPOS inicio"><svg class="kp-brand-logo" viewBox="0 0 200 64" role="img" aria-labelledby="kp-logo-title"><title id="kp-logo-title">KioPOS</title><defs><linearGradient id="kp-logo-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35d8e9"/><stop offset="1" stop-color="#087aa9"/></linearGradient><linearGradient id="kp-logo-screen" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a4f45a"/><stop offset="1" stop-color="#34c85b"/></linearGradient></defs><g transform="translate(2 7)" stroke="#07344f" stroke-width="2.2" stroke-linejoin="round"><path d="M4 25 10 11Q12 7 18 7h26q5 0 6 5l4 13v22H4Z" fill="url(#kp-logo-body)"/><path d="M14 13h23q3 0 3 3v13H11V17q0-4 3-4Z" fill="url(#kp-logo-screen)"/><path d="m17 21 6 5 11-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M17 37h6m4 0h6m4 0h6M14 43h6m5 0h6m5 0h6" stroke="#e9fbff" stroke-width="3.2" stroke-linecap="round"/><path d="M27 6V2h12v5" fill="#fff"/><path d="M31 2h4" stroke="#f5a623" stroke-width="3"/></g><text x="61" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#16b7a5">Kio</text><text x="116" y="43" font-family="Arial, Helvetica, sans-serif" font-size="35" font-weight="900" letter-spacing="-2.4" fill="#0b2d49">POS</text><path d="M65 52Q111 42 160 50" fill="none" stroke="#f3b51b" stroke-width="3.2" stroke-linecap="round"/><path d="M75 57Q119 49 166 55" fill="none" stroke="#1ca9d1" stroke-width="2.4" stroke-linecap="round"/></svg></a><p>Una forma más simple de llevar tu negocio.</p><span>© {{ new Date().getFullYear() }} KioPOS. Todos los derechos reservados.</span></footer>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const menuOpen = ref(false)
let observer

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })

  document.querySelectorAll('.kp-reveal').forEach((el) => observer.observe(el))
})

onUnmounted(() => observer?.disconnect())
</script>

<style>
.kp-landing{display:block;width:100%;max-width:100%;overflow-x:clip;--navy:#0b3c5d;--blue:#1f5f8b;--sky:#1fa2c1;--cyan:#29b6e8;--ink:#17324b;--muted:#6b7f91;--pale:#f3f8fc;background:#fff;color:var(--ink);font-family:Inter,"Segoe UI",system-ui,sans-serif;overflow:hidden;min-height:100vh}
.kp-landing,.kp-landing *{box-sizing:border-box;min-width:0}
.kp-landing *{animation:none!important}
.kp-landing img{display:block;max-width:100%;height:auto}
:global(html),:global(body),:global(#app){width:100%;max-width:100%;margin:0;overflow-x:clip}
.kp-landing a{text-decoration:none}
.kp-nav{height:82px;max-width:1240px;margin:auto;padding:0 32px;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:5}
.kp-brand{display:flex;align-items:center;text-decoration:none;flex:0 0 auto}
.kp-brand-logo{display:block;width:164px;height:54px;overflow:visible;flex:0 0 auto}
.kp-footer .kp-brand-logo{width:148px;height:49px}
.kp-logo-symbol{width:43px;height:38px;flex-shrink:0;filter:drop-shadow(0 4px 5px #0b3c5d20)}
.kp-brand>span:last-child>span{color:var(--sky)}
.kp-mark{width:35px;height:35px;display:grid;place-items:center;border-radius:11px;background:linear-gradient(145deg,var(--navy),var(--sky));color:white;font-size:21px;box-shadow:0 6px 15px #0b3c5d30}
.kp-links{display:flex;gap:38px}
.kp-links a,.kp-nav-cta{font-size:13px;font-weight:700;color:#496174;transition:.2s}
.kp-links a:hover{color:var(--sky)}
.kp-nav-cta{background:#eff8fc;border:1px solid #d9edf5;padding:12px 19px;border-radius:10px;color:var(--navy)}
.kp-nav-cta span{margin-left:8px;color:var(--sky)}
.kp-menu,.kp-mobile-menu{display:none}

.kp-hero{max-width:1240px;min-height:650px;margin:auto;padding:92px 32px 100px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.03fr);align-items:center;gap:45px;position:relative;width:100%}
.kp-hero:before{content:"";position:absolute;right:-170px;top:-140px;width:720px;height:720px;border-radius:50%;background:radial-gradient(circle,#e7f7fc 0%,#f5fbfe 48%,transparent 70%);z-index:0}
.kp-hero-copy,.kp-hero-visual{position:relative;z-index:1;min-width:0}
.kp-eyebrow,.kp-kicker{font-size:10px;font-weight:850;letter-spacing:2px;color:var(--sky)}
.kp-eyebrow{display:flex;align-items:center;gap:10px}
.kp-live{width:8px;height:8px;border-radius:50%;background:#27b982;box-shadow:0 0 0 5px #27b98220}
.kp-hero h1{font-size:clamp(43px,5vw,66px);line-height:1.08;letter-spacing:-3.2px;color:var(--navy);margin:25px 0 22px;font-weight:850}
.kp-hero h1 em,.kp-section-heading h2 em{font-style:normal;color:var(--sky)}
.kp-lead{max-width:510px;font-size:16px;line-height:1.85;color:#687f90}
.kp-actions{display:flex;align-items:center;gap:25px;margin-top:32px;flex-wrap:wrap}
.kp-btn{display:inline-flex;align-items:center;gap:25px;padding:16px 22px;border-radius:11px;font-size:13px;font-weight:800;transition:.25s}
.kp-btn-primary{color:white;background:linear-gradient(120deg,var(--navy),var(--blue));box-shadow:0 12px 24px #0b3c5d25}
.kp-btn-primary:hover{transform:translateY(-3px);box-shadow:0 16px 30px #0b3c5d38}
.kp-btn span{font-size:19px}
.kp-text-link{font-size:12px;font-weight:750;color:var(--navy)}
.kp-text-link span{color:var(--sky);margin-left:7px}
.kp-proof{display:flex;align-items:center;gap:13px;margin-top:45px;color:#8294a1;font-size:11px}
.kp-avatars{display:flex;padding-left:5px}
.kp-avatars b{width:27px;height:27px;border:2px solid white;border-radius:50%;background:#dff4fb;color:var(--navy);display:grid;place-items:center;margin-left:-5px;font-size:11px}
.kp-avatars b:nth-child(2){background:#e7f2e9;color:#29936b}
.kp-avatars b:nth-child(3){background:#e9e9fc;color:#5b5ac4}
.kp-hero-visual{min-height:445px;display:grid;place-items:center;width:100%}
.kp-orbit{position:absolute;border:1px solid #b8e4f1;border-radius:50%;width:470px;height:470px;animation:none}
.kp-orbit-two{width:550px;height:550px;border-style:dashed;opacity:.6;animation:none}
.kp-dashboard{position:relative;width:min(100%,480px);background:white;border:1px solid #e4edf3;border-radius:19px;padding:24px;box-shadow:0 28px 70px #143c5920;transform:rotate(-2deg);animation:none}
.kp-dash-head{display:flex;justify-content:space-between;align-items:center}
.kp-dash-head small{display:block;font-size:8px;letter-spacing:1.4px;color:#8b9aa6;font-weight:800}
.kp-dash-head strong{display:block;color:var(--navy);font-size:20px;margin-top:6px}
.kp-dash-avatar{width:34px;height:34px;border-radius:11px;background:linear-gradient(145deg,var(--navy),var(--sky));display:grid;place-items:center;color:white;font-weight:900}
.kp-dash-date{font-size:10px;color:#91a0ac;margin:13px 0}
.kp-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kp-stat{padding:14px;border:1px solid #eaf0f4;border-radius:12px}
.kp-stat span,.kp-stat small{display:block;font-size:9px;color:#8495a2}
.kp-stat b{display:block;font-size:19px;color:var(--navy);margin:7px 0 4px}
.kp-stat small.kp-positive{color:#1ca678}
.kp-chart-card{margin-top:14px;border:1px solid #eaf0f4;border-radius:12px;padding:14px}
.kp-chart-title{display:flex;justify-content:space-between;align-items:center}
.kp-chart-title b{font-size:11px;color:var(--navy)}
.kp-chart-title span{font-size:8px;color:#8a9aa6}
.kp-chart{height:125px;display:flex;gap:8px;margin-top:10px}
.kp-chart-y{display:flex;flex-direction:column;justify-content:space-between;font-size:7px;color:#9baab4}
.kp-chart svg{width:100%;height:100%;overflow:visible}
.kp-chart-days{display:flex;justify-content:space-between;margin-left:27px;font-size:8px;color:#9baab4}
.kp-dash-bottom{display:flex;justify-content:space-between;margin-top:15px;font-size:8px;color:#8495a2}
.kp-dash-bottom span{display:flex;align-items:center;gap:5px}
.kp-dash-bottom i{width:6px;height:6px;border-radius:50%}
.kp-dot-blue{background:var(--sky)}
.kp-dot-green{background:#25b47d}
.kp-float{position:absolute;z-index:3;background:white;box-shadow:0 12px 35px #123b591c;border:1px solid #edf2f5;border-radius:13px;padding:12px 15px;display:flex;align-items:center;gap:10px;animation:none}
.kp-float b,.kp-float small{display:block}
.kp-float b{font-size:10px;color:var(--navy)}
.kp-float small{font-size:8px;color:#91a0ac;margin-top:3px}
.kp-float-top{top:23px;right:-8px}
.kp-float-bottom{bottom:23px;left:-13px;animation-delay:0}
.kp-float-icon,.kp-check{width:30px;height:30px;border-radius:9px;background:#e9f8fc;color:var(--sky);display:grid;place-items:center;font-weight:900}
.kp-check{background:#e7f8ef;color:#20a876}
.kp-scroll{position:absolute;bottom:25px;left:32px;font-size:8px;letter-spacing:1.5px;color:#9aabb6;font-weight:800}
.kp-scroll span{color:var(--sky);font-size:15px;margin-left:10px}

.kp-strip{background:var(--navy);padding:26px max(32px,calc((100% - 1176px)/2));display:flex;align-items:center;justify-content:space-between;gap:20px;color:white}
.kp-strip div b,.kp-strip div span{display:block}
.kp-strip div b{font-size:10px;letter-spacing:1.4px;color:#7ed5ee}
.kp-strip div span{font-size:11px;color:#d1e1eb;margin-top:5px}
.kp-strip>i{height:27px;width:1px;background:#ffffff25}

.kp-section{max-width:1240px;margin:auto;padding:112px 32px}
.kp-section-heading{text-align:center;max-width:690px;margin:0 auto 52px}
.kp-section-heading h2{font-size:clamp(32px,4vw,47px);line-height:1.16;letter-spacing:-1.8px;color:var(--navy);margin:17px 0}
.kp-section-heading p{font-size:14px;line-height:1.8;color:#7a8d9b;max-width:580px;margin:auto}
.kp-benefit-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}
.kp-benefit{padding:27px 23px 24px;border:1px solid #e6eef3;border-radius:15px;background:white;transition:.3s;min-height:260px}
.kp-benefit:hover{transform:translateY(-7px);box-shadow:0 18px 40px #143c5910;border-color:#c5e8f2}
.kp-icon{width:44px;height:44px;border-radius:13px;background:#eaf7fb;color:var(--sky);display:grid;place-items:center;font-size:24px}
.kp-benefit h3{font-size:17px;line-height:1.35;color:var(--navy);margin:23px 0 10px}
.kp-benefit p{font-size:12px;line-height:1.8;color:#7b8e9b}
.kp-benefit>span{display:block;margin-top:20px;font-size:8px;letter-spacing:1.5px;font-weight:850;color:#9aabb6}

.kp-features{max-width:none;background:#f4f9fc;padding-left:max(32px,calc((100% - 1176px)/2));padding-right:max(32px,calc((100% - 1176px)/2))}
.kp-feature-layout{display:grid;grid-template-columns:.92fr 1.08fr;gap:18px}
.kp-feature-main{position:relative;overflow:hidden;min-height:520px;border-radius:19px;background:linear-gradient(145deg,#0b3c5d,#12577c);padding:35px;color:white}
.kp-feature-symbol{width:45px;height:45px;border-radius:13px;background:#ffffff18;display:grid;place-items:center;color:#8de1f4;font-size:23px;margin-bottom:22px}
.kp-feature-tag{font-size:9px;letter-spacing:1.6px;color:#70d3ec;font-weight:850}
.kp-feature-main h3{font-size:32px;line-height:1.15;letter-spacing:-1px;margin:13px 0}
.kp-feature-main>p{font-size:12px;line-height:1.8;color:#d1e3ed;max-width:390px}
.kp-feature-main ul{padding:0;list-style:none;margin:20px 0}
.kp-feature-main li{font-size:11px;color:#e0edf3;margin:9px 0}
.kp-feature-main li:before{content:"✓";color:#65d1ed;margin-right:9px}
.kp-feature-visual{position:absolute;bottom:-3px;right:20px;left:20px;display:flex;justify-content:center}
.kp-mini-pos{width:85%;background:white;border:1px solid #e7eef3;border-radius:14px 14px 0 0;padding:15px 17px;box-shadow:0 0 35px #061f3630;color:var(--ink)}
.kp-mini-top{display:flex;justify-content:space-between;font-size:10px;color:var(--navy);padding-bottom:10px;border-bottom:1px solid #edf1f4}
.kp-mini-top span{font-size:8px;color:#20a876}
.kp-mini-product{display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid #f0f3f6}
.kp-mini-product>span{width:29px;height:29px;background:#f1f7fa;border-radius:8px;display:grid;place-items:center}
.kp-mini-product div{flex:1}
.kp-mini-product b,.kp-mini-product small{display:block}
.kp-mini-product b{font-size:9px}
.kp-mini-product small{font-size:7px;color:#8a9aa6}
.kp-mini-product strong{font-size:10px;color:var(--navy)}
.kp-mini-total{display:flex;justify-content:space-between;padding:10px 0;font-size:10px}
.kp-mini-total b{color:var(--navy);font-size:14px}
.kp-mini-pay{background:var(--sky);color:white;text-align:center;border-radius:7px;padding:9px;font-size:9px;font-weight:800}
.kp-feature-stack{display:grid;gap:15px}
.kp-feature-card{background:white;border:1px solid #e5edf2;border-radius:16px;padding:24px;display:grid;grid-template-columns:45px 1fr;column-gap:15px;align-content:start}
.kp-feature-card .kp-feature-symbol{background:#eaf7fb;color:var(--sky);margin:0}
.kp-feature-card .kp-feature-tag{color:var(--sky)}
.kp-feature-card h3{font-size:18px;color:var(--navy);margin:8px 0}
.kp-feature-card p{font-size:11px;line-height:1.8;color:#7b8e9b}
.kp-pills{grid-column:2;display:flex;gap:7px;flex-wrap:wrap;margin-top:13px}
.kp-pills span{font-size:8px;color:#557184;background:#f1f7fa;border-radius:30px;padding:6px 9px;font-weight:700}
.kp-assistant{margin-top:18px;padding:24px 28px;background:white;border:1px solid #e3edf2;border-radius:15px;display:flex;align-items:center;gap:18px}
.kp-assistant-icon{width:44px;height:44px;flex-shrink:0;display:grid;place-items:center;background:#eaf7fb;color:var(--sky);border-radius:13px;font-size:22px}
.kp-assistant .kp-kicker{font-size:8px}
.kp-assistant h3{font-size:17px;color:var(--navy);margin:5px 0}
.kp-assistant p{font-size:11px;color:#7b8e9b}
.kp-assistant>a{margin-left:auto;color:var(--sky);font-size:11px;font-weight:800;white-space:nowrap}

.kp-real-modules{max-width:none;background:#fff;padding-left:max(32px,calc((100% - 1176px)/2));padding-right:max(32px,calc((100% - 1176px)/2))}
.kp-module-grid{display:grid;gap:22px}
.kp-module-card{border-radius:22px;overflow:hidden;box-shadow:0 18px 50px #0b3c5d12}
.kp-module-assistant{background:radial-gradient(circle at 80% 10%,#155875 0,#092e4b 48%,#071f38 100%);color:white;display:grid;grid-template-columns:1.1fr .9fr;gap:30px;padding:42px;position:relative}
.kp-module-assistant:after{content:"";position:absolute;inset:0;background-image:radial-gradient(#ffffff20 1px,transparent 1px);background-size:22px 22px;opacity:.35;pointer-events:none}
.kp-module-copy,.kp-module-aside{position:relative;z-index:1}
.kp-module-label{display:inline-flex;background:#f5a623;color:#192f42;padding:9px 14px;border-radius:30px;font-size:9px;font-weight:900;letter-spacing:1.3px}
.kp-module-copy h3{font-size:clamp(28px,3.4vw,42px);line-height:1.12;letter-spacing:-1.5px;margin:20px 0 13px;color:white}
.kp-module-copy h3 em{font-style:normal;color:#ffc247}
.kp-module-copy>p{font-size:13px;line-height:1.8;color:#d0e1ed;max-width:520px}
.kp-chat-preview{margin-top:26px;background:#f7fbfd;border:5px solid #42b7c6;border-radius:20px;padding:17px;color:#17324b;box-shadow:0 15px 40px #00172c55;max-width:520px}
.kp-chat-head{display:flex;align-items:center;gap:9px;border-bottom:1px solid #e4edf2;padding-bottom:12px;font-size:12px}
.kp-chat-avatar{width:28px;height:28px;background:#20a6c0;color:white;border-radius:8px;display:grid;place-items:center}
.kp-chat-head i{margin-left:auto;color:#21a678;font-size:9px;font-style:normal}
.kp-chat-question{margin:14px 0 8px auto;max-width:88%;background:#0b3c5d;color:white;padding:11px 13px;border-radius:12px 12px 3px 12px;font-size:10px}
.kp-chat-answer{max-width:92%;background:white;border:1px solid #e8eef2;border-radius:3px 12px 12px 12px;padding:12px;font-size:10px;line-height:1.6;color:#4c6273}
.kp-chat-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:13px}
.kp-chat-chips span{background:#eaf7fb;border:1px solid #d6edf4;color:#416477;border-radius:30px;padding:7px 9px;font-size:8px}
.kp-module-aside{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:center}
.kp-insight{background:#fff;border-radius:13px;padding:18px;color:var(--navy);box-shadow:0 10px 24px #00172c22}
.kp-insight small,.kp-insight b,.kp-insight span{display:block}
.kp-insight small{font-size:8px;letter-spacing:1.2px;color:#1fa2c1;font-weight:900}
.kp-insight b{font-size:12px;margin:9px 0 5px}
.kp-insight span{font-size:9px;color:#8394a0}
.kp-module-cash{background:#f1f8fb;padding:42px}
.kp-module-cash .kp-module-copy h3{color:var(--navy)}
.kp-module-cash .kp-module-copy h3 em{color:#e99b19}
.kp-module-cash .kp-module-copy>p{color:#718697}
.kp-module-cash .kp-module-label{background:#f4a51c}
.kp-cash-demo{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:28px}
.kp-cash-step{background:white;border-radius:16px;padding:20px;border-top:5px solid #1fae9b;box-shadow:0 8px 22px #0b3c5d0c;min-width:0}
.kp-cash-step:first-child{border-top-color:#f4a51c}
.kp-step-pill{display:inline-block;background:#f4a51c;color:white;border-radius:30px;padding:5px 10px;font-size:8px;font-weight:900;margin-bottom:12px}
.kp-cash-step>small{display:block;font-size:8px;letter-spacing:1px;color:#208d82;font-weight:900;margin:12px 0 8px}
.kp-cash-step>b{display:block;font-size:16px;color:var(--navy);min-height:42px}
.kp-cash-drawer{height:112px;border-radius:12px;background:linear-gradient(145deg,#eaf5f8,#d6e6ec);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#1f5f8b;margin:12px 0;border:1px solid #d5e7ed;position:relative;overflow:hidden}
.kp-cash-register{font-size:43px;line-height:1}
.kp-cash-keys{font-size:13px;color:#1fa2c1}
.kp-cash-drawer small{font-size:7px;letter-spacing:1.3px;font-weight:900;color:#6e8b9b;margin-top:3px}
.kp-cash-line{display:flex;justify-content:space-between;gap:8px;padding:11px 0;border-top:1px solid #edf1f4;font-size:9px;color:#718697}
.kp-cash-line b{color:var(--navy);font-size:10px}
.kp-cash-move{display:flex;align-items:center;gap:10px;padding:13px 10px;border:1px solid #e9eef1;border-radius:10px;margin-top:13px;font-size:24px}
.kp-cash-move span strong,.kp-cash-move span small{display:block}
.kp-cash-move span strong{font-size:12px}
.kp-cash-move span small{font-size:9px;color:#7c8d99}
.kp-cash-move.positive{color:#23a879;background:#f2fbf6}
.kp-cash-move.negative{color:#d46c65;background:#fff7f6}
.kp-cash-ok{background:#e8f8f0;color:#21966b;border:1px solid #a9dfc7;border-radius:10px;padding:13px;margin-top:12px;font-size:12px;font-weight:900}
.kp-cash-ok small{font-size:9px;font-weight:500}
.kp-module-tags{display:flex;flex-wrap:wrap;gap:9px;margin-top:20px}
.kp-module-tags span{background:white;border:1px solid #dcebf1;color:#4a687a;border-radius:30px;padding:9px 14px;font-size:9px;font-weight:800}

.kp-steps{padding-top:110px;padding-bottom:120px}
.kp-step-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.kp-step{position:relative;padding:29px;border:1px solid #e5edf2;border-radius:15px;background:white}
.kp-step>b{position:absolute;right:24px;top:20px;color:#d8e9f0;font-size:28px}
.kp-step-icon{width:43px;height:43px;border-radius:12px;background:#eaf7fb;color:var(--sky);display:grid;place-items:center;font-size:21px}
.kp-step h3{font-size:17px;color:var(--navy);margin:22px 0 8px}
.kp-step p{font-size:12px;color:#7b8e9b;line-height:1.8}

.kp-cta-section{position:relative;overflow:hidden;background:linear-gradient(110deg,#0b3c5d,#145f85);padding:85px 32px;text-align:center;color:white}
.kp-cta-glow{position:absolute;width:600px;height:600px;border-radius:50%;background:#29b6e8;opacity:.13;filter:blur(100px);top:-360px;left:calc(50% - 300px)}
.kp-cta-content{position:relative}
.kp-cta-section .kp-kicker{color:#8ce2f5}
.kp-cta-section h2{font-size:clamp(34px,4vw,49px);line-height:1.15;letter-spacing:-1.5px;margin:18px 0}
.kp-cta-section p{font-size:13px;color:#d1e2eb;margin:0 auto 28px;max-width:480px;line-height:1.8}
.kp-btn-white{background:white;color:var(--navy);box-shadow:0 10px 25px #062c4540}
.kp-btn-white:hover{transform:translateY(-3px)}
.kp-cta-mark{position:absolute;right:8%;bottom:-140px;font-size:360px;font-weight:900;color:#ffffff08;line-height:1}

.kp-footer{max-width:1240px;margin:auto;padding:27px 32px;display:flex;align-items:center;gap:25px}
.kp-footer .kp-brand{font-size:18px}
.kp-footer .kp-brand-logo{width:148px;height:49px}
.kp-footer .kp-mark{width:29px;height:29px;font-size:17px}
.kp-footer p{font-size:10px;color:#8193a0}
.kp-footer>span{margin-left:auto;font-size:9px;color:#9aaab5}
.kp-reveal{opacity:0;transform:translateY(18px);transition:opacity .55s ease,transform .55s ease}
.kp-reveal.is-visible{opacity:1;transform:translateY(0)}

/* Tablet y pantallas medianas: se conserva el hero en dos columnas. */
@media(max-width:900px){
  .kp-module-assistant{grid-template-columns:minmax(0,1fr)}
  .kp-cash-demo{grid-template-columns:repeat(3,minmax(0,1fr))}
  .kp-module-aside{grid-template-columns:repeat(2,minmax(0,1fr))}
  .kp-benefit-grid{grid-template-columns:repeat(2,1fr)}
  .kp-feature-layout{grid-template-columns:minmax(0,1fr)}
  .kp-feature-main{min-height:510px}
  .kp-strip{flex-wrap:wrap;justify-content:center}
  .kp-strip>i{display:none}
  .kp-strip div{width:40%;text-align:center}
  .kp-module-cash{min-width:0}
  .kp-module-copy,.kp-module-aside{min-width:0}
}

/* Solo se apila el hero cuando el ancho ya corresponde a móvil. */
@media(max-width:700px){
  .kp-hero{
    grid-template-columns:minmax(0,1fr);
    padding-top:65px;
    gap:25px;
    min-width:0;
  }
  .kp-hero-copy{text-align:center}
  .kp-eyebrow,.kp-actions,.kp-proof{justify-content:center}
  .kp-lead{margin-left:auto;margin-right:auto}
  .kp-hero-visual{min-height:420px}
}

/* Ajustes específicos para móviles. */
@media(max-width:600px){
  .kp-cash-demo{grid-template-columns:minmax(0,1fr)}
  .kp-module-assistant,.kp-module-cash{padding:18px}
  .kp-module-aside{grid-template-columns:repeat(2,minmax(0,1fr))}
  .kp-module-card,.kp-feature-layout,.kp-feature-stack,.kp-hero-visual{min-width:0;width:100%}
  .kp-nav{height:70px;padding:0 19px}
  .kp-links,.kp-nav-cta{display:none}
  .kp-menu{display:block;background:#eff8fc;color:var(--navy);padding:8px 12px;border-radius:8px}
  .kp-mobile-menu{display:flex;position:absolute;z-index:10;top:70px;left:15px;right:15px;padding:16px;background:white;box-shadow:0 15px 35px #0b3c5d20;border-radius:12px;flex-direction:column;gap:14px}
  .kp-mobile-menu a{font-size:13px;color:var(--navy);font-weight:700}
  .kp-hero{padding:58px 20px 80px;min-height:auto}
  .kp-hero h1{font-size:43px;letter-spacing:-2px}
  .kp-lead{font-size:14px}
  .kp-actions{gap:17px}
  .kp-btn{padding:14px 17px}
  .kp-proof{margin-top:30px}
  .kp-hero-visual{min-height:350px;margin:0;overflow:clip}
  .kp-dashboard{padding:16px;width:100%;transform:none}
  .kp-dash-head strong{font-size:17px}
  .kp-stat{padding:10px}
  .kp-stat b{font-size:15px}
  .kp-orbit{width:min(340px,calc(100vw - 48px));height:min(340px,calc(100vw - 48px))}
  .kp-orbit-two{width:min(390px,calc(100vw - 24px));height:min(390px,calc(100vw - 24px))}
  .kp-float-top{right:4px;top:0}
  .kp-float-bottom{left:4px;bottom:0}
  .kp-float{padding:9px}
  .kp-scroll{left:20px;bottom:20px}
  .kp-strip{padding:23px 16px;gap:20px 5px}
  .kp-strip div{width:47%}
  .kp-strip div span{font-size:9px}
  .kp-section{padding:75px 20px}
  .kp-section-heading{margin-bottom:35px}
  .kp-section-heading h2{font-size:33px}
  .kp-benefit-grid{grid-template-columns:1fr;gap:11px}
  .kp-benefit{min-height:0;padding:22px}
  .kp-benefit h3{margin:15px 0 8px}
  .kp-features{padding:75px 20px}
  .kp-feature-main{padding:25px;min-height:505px}
  .kp-feature-main h3{font-size:29px}
  .kp-feature-card{padding:18px;grid-template-columns:38px 1fr;gap:12px}
  .kp-feature-card .kp-feature-symbol{width:38px;height:38px}
  .kp-feature-card h3{font-size:16px}
  .kp-pills{grid-column:1/-1}
  .kp-assistant{align-items:flex-start;flex-wrap:wrap;padding:20px}
  .kp-assistant>a{margin-left:61px}
  .kp-step-grid{grid-template-columns:1fr;gap:12px}
  .kp-module-assistant,.kp-module-cash{padding:25px}
  .kp-module-aside{grid-template-columns:1fr 1fr}
  .kp-cash-demo{grid-template-columns:1fr}
  .kp-cash-step>b{min-height:0}
  .kp-chat-preview{padding:12px}
  .kp-step{padding:23px}
  .kp-cta-section{padding:70px 20px}
  .kp-cta-section h2{font-size:35px}
  .kp-footer{padding:24px 20px;flex-wrap:wrap;gap:12px}
  .kp-footer p{width:calc(100% - 45px)}
  .kp-footer>span{margin-left:0;width:100%}
}

@media(max-width:900px){
  .kp-module-assistant{grid-template-columns:minmax(0,1fr)}
  .kp-module-cash{min-width:0}
  .kp-module-copy,.kp-module-aside{min-width:0}
}

@media(max-width:680px){
  .kp-cash-demo{grid-template-columns:minmax(0,1fr)}
  .kp-module-aside{grid-template-columns:repeat(2,minmax(0,1fr))}
}

@media(prefers-reduced-motion:reduce){
  .kp-landing *{animation:none!important;scroll-behavior:auto!important;transition:none!important}
  .kp-reveal{opacity:1;transform:none}
}
</style>
