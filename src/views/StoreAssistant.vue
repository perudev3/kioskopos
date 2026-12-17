<script setup>
import { ref, onMounted, nextTick } from 'vue'
import api from '../lib/axios'

const question = ref('')
const loading = ref(false)
const messages = ref([])
const summary = ref(null)
const recommendations = ref([])
const lowStock = ref([])
const expiring = ref([])
const topProducts = ref([])
const reorderSuggestions = ref([])
const suggested = ref(['¿Cuánto vendí hoy?','¿Qué productos debo reponer?','¿Cuánto tengo por cobrar?','¿Cuáles son mis productos más vendidos?','¿Cómo va mi ganancia este mes?'])
const history = ref(null)
const money = value => 'S/ ' + Number(value || 0).toFixed(2)

async function ask(value) {
  const text = String(value || question.value).trim()
  if (!text || loading.value) return
  messages.value.push({ role: 'user', text })
  question.value = ''
  loading.value = true
  await nextTick()
  try {
    const { data } = await api.post('/assistant/ask', { question: text })
    messages.value.push({ role: 'assistant', text: data.answer })
    summary.value = data.summary || summary.value
    recommendations.value = data.recommendations || []
    lowStock.value = data.low_stock || []
    expiring.value = data.expiring_batches || []
    topProducts.value = data.top_products || []
    reorderSuggestions.value = data.reorder_suggestions || []
    suggested.value = data.suggested_questions || suggested.value
  } catch (error) {
    messages.value.push({ role: 'assistant', text: error?.response?.data?.message || 'No pude consultar los datos de la tienda. Verifica tu conexión e inténtalo nuevamente.' })
  } finally {
    loading.value = false
    await nextTick()
    const el = document.querySelector('.assistant-conversation')
    if (el) el.scrollTop = el.scrollHeight
  }
}
function clearChat() { messages.value = [] }
onMounted(() => {
  ask('Dame un resumen de cómo está mi tienda y qué debería atender primero.')
})
</script>

<template>
  <section class="assistant-page">
    <header class="assistant-header">
      <div class="assistant-avatar">✦</div>
      <div><span class="eyebrow">ASISTENTE KIOPOS</span><h1>Tu tienda, bajo control</h1><p>Consulta tus ventas, inventario, deudas y rentabilidad con información real de tu negocio.</p></div>
      <button class="clear-btn" @click="clearChat">Limpiar chat</button>
    </header>

    <div v-if="summary" class="assistant-metrics">
      <article><small>Ventas de hoy</small><strong>{{money(summary.today_sales)}}</strong><span>{{summary.today_transactions}} operaciones</span></article>
      <article><small>Ventas del mes</small><strong>{{money(summary.month_sales)}}</strong><span>{{summary.month_change_percent===null?'Sin histórico anterior':(summary.month_change_percent>=0?'+':'')+summary.month_change_percent+'% vs. mes anterior'}}</span></article>
      <article><small>Por cobrar</small><strong>{{money(summary.pending_receivables)}}</strong><span>Saldo pendiente</span></article>
      <article><small>Stock crítico</small><strong>{{summary.low_stock_count}}</strong><span>Productos por revisar</span></article>
    </div>

    <div class="assistant-layout">
      <main class="assistant-chat">
        <div class="chat-top"><div><strong>Asesor de tu negocio</strong><small>Respuestas calculadas con los datos registrados en KioPOS</small></div><span class="online-dot">En línea</span></div>
        <div class="assistant-conversation">
          <div v-if="!messages.length" class="welcome"><div class="assistant-avatar">✦</div><h2>Hola, soy tu asistente KioPOS</h2><p>Pregúntame por tus ventas, productos, reposición, deudas o ganancias.</p></div>
          <div v-for="(m,i) in messages" :key="i" :class="['message-row',m.role]"><div v-if="m.role==='assistant'" class="mini-avatar">✦</div><div class="message-bubble">{{m.text}}</div></div>
          <div v-if="loading" class="message-row assistant"><div class="mini-avatar">✦</div><div class="message-bubble typing">Analizando los datos de tu tienda…</div></div>
        </div>
        <div class="quick-questions"><button v-for="s in suggested" :key="s" @click="ask(s)">{{s}}</button></div>
        <form class="composer" @submit.prevent="ask()"><input v-model="question" placeholder="Ej. ¿Qué productos debo comprar mañana?" :disabled="loading" maxlength="500"><button type="submit" :disabled="loading || !question.trim()">Enviar</button></form>
        <p class="disclaimer">El asistente utiliza tus registros actuales. La calidad de sus cálculos depende de que registres correctamente compras, costos, ventas y gastos.</p>
      </main>

      <aside class="assistant-insights">
        <section><h3>Prioridades para hoy</h3><p v-for="(r,i) in recommendations" :key="i" class="recommendation"><span>↗</span>{{r}}</p><p v-if="!recommendations.length" class="muted">Consulta al asistente para obtener recomendaciones.</p></section>
        <section><h3>Productos por reponer</h3><div v-for="p in lowStock" :key="p.id" class="insight-line"><strong>{{p.name}}</strong><small>{{p.stock}} disponibles · mínimo {{p.minimum_stock}}</small></div><p v-if="!lowStock.length" class="muted">No hay productos bajo el mínimo.</p></section>
        <section><h3>Lotes próximos a vencer</h3><div v-for="(b,i) in expiring" :key="i" class="insight-line"><strong>{{b.name}}</strong><small>{{b.quantity_remaining}} disponibles · vence {{new Date(b.expires_at+'T00:00:00').toLocaleDateString('es-PE')}}</small></div><p v-if="!expiring.length" class="muted">Sin alertas de vencimiento en 30 días.</p></section>
        <section><h3>Reposición sugerida (14 días)</h3><div v-for="p in reorderSuggestions" :key="p.product_id" class="insight-line"><strong>{{p.name}}</strong><small>Comprar aprox. {{Number(p.suggested_quantity).toFixed(3)}} {{p.unit}} · stock {{p.stock}}</small></div><p v-if="!reorderSuggestions.length" class="muted">Todavía no hay sugerencias basadas en ventas de 30 días.</p></section>
        <section><h3>Más vendidos del mes</h3><div v-for="(p,i) in topProducts" :key="i" class="insight-line"><strong>{{i+1}}. {{p.name}}</strong><small>{{Number(p.quantity_sold).toFixed(3)}} vendidos · {{money(p.revenue)}}</small></div><p v-if="!topProducts.length" class="muted">Aún no hay datos suficientes.</p></section>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.assistant-page{max-width:1500px;margin:auto;padding:25px;color:var(--kiopos-ink,#17324b);font-family:inherit}.assistant-header{display:flex;align-items:center;gap:15px;margin-bottom:22px}.assistant-avatar{width:48px;height:48px;flex:none;border-radius:15px;background:linear-gradient(135deg,var(--kiopos-navy,#0b3c5d),var(--kiopos-sky,#1fa2c1));display:grid;place-items:center;color:white;font-size:25px;box-shadow:0 6px 16px #087f9b30}.eyebrow{font-size:10px;letter-spacing:1.5px;font-weight:800;color:#087f9b}.assistant-header h1{margin:3px 0;font-size:26px;color:var(--kiopos-navy,#0b3c5d)}.assistant-header p{margin:0;color:#718096;font-size:13px}.clear-btn{margin-left:auto;background:#edf3f7;color:#486174}.assistant-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}.assistant-metrics article{background:white;border:1px solid #e4edf2;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:4px}.assistant-metrics small,.assistant-metrics span{font-size:11px;color:#718096}.assistant-metrics strong{font-size:22px;color:#12365b}.assistant-layout{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(270px,1fr);gap:15px;align-items:start}.assistant-chat,.assistant-insights section{background:white;border:1px solid #e3ebf0;border-radius:16px;box-shadow:0 6px 22px #12365b08}.chat-top{padding:16px 18px;border-bottom:1px solid #edf1f4;display:flex;justify-content:space-between;align-items:center}.chat-top div{display:flex;flex-direction:column;gap:4px}.chat-top strong{color:#173c5d}.chat-top small{font-size:11px;color:#8292a1}.online-dot{font-size:10px;color:#16865a}.online-dot:before{content:'';display:inline-block;width:7px;height:7px;background:#20b879;border-radius:50%;margin-right:6px}.assistant-conversation{height:390px;overflow:auto;padding:18px;background:#f8fbfd}.welcome{text-align:center;padding:50px 10px;color:#52697c}.welcome .assistant-avatar{margin:0 auto 14px}.welcome h2{font-size:19px;color:#173c5d}.welcome p{font-size:13px}.message-row{display:flex;gap:9px;margin-bottom:14px;align-items:flex-end}.message-row.user{justify-content:flex-end}.mini-avatar{width:27px;height:27px;border-radius:9px;background:#e1f2f6;color:#087f9b;display:grid;place-items:center;flex:none}.message-bubble{max-width:84%;padding:12px 14px;border-radius:14px;background:white;border:1px solid #e6edf2;color:#344b60;font-size:13px;line-height:1.55;white-space:pre-wrap}.message-row.user .message-bubble{background:var(--kiopos-navy,#0b3c5d);color:white;border-color:var(--kiopos-navy,#0b3c5d);border-bottom-right-radius:4px}.message-row.assistant .message-bubble{border-bottom-left-radius:4px}.typing{color:#8394a3;font-style:italic}.quick-questions{display:flex;gap:7px;flex-wrap:wrap;padding:12px 14px 4px}.quick-questions button{white-space:normal;max-width:100%;background:#eff7fa;color:#28647a;border:1px solid #d9edf3;font-size:11px;padding:8px 10px}.composer{display:flex;gap:8px;padding:12px 14px}.composer input{flex:1;min-width:0;border:1px solid #dbe5ec;border-radius:10px;padding:12px;font-size:13px}.composer button{background:var(--kiopos-navy,#0b3c5d);color:white}.composer button:disabled{opacity:.5}.disclaimer{padding:0 15px 13px;margin:0;color:#91a0ac;font-size:10px}.assistant-insights{display:flex;flex-direction:column;gap:12px}.assistant-insights section{padding:16px}.assistant-insights h3{margin:0 0 12px;color:#173c5d;font-size:14px}.recommendation{display:flex;gap:8px;font-size:12px;line-height:1.5;color:#4b6275;margin:8px 0}.recommendation span{color:#0a91a7;font-weight:800}.insight-line{display:flex;flex-direction:column;gap:3px;padding:8px 0;border-top:1px solid #f0f3f6}.insight-line strong{font-size:12px;color:#3c5367}.insight-line small,.muted{font-size:11px;color:#8292a1}.muted{margin:0}@media(max-width:950px){.assistant-layout{grid-template-columns:1fr}.assistant-insights{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.assistant-page{padding:14px}.assistant-header{align-items:flex-start}.assistant-header h1{font-size:21px}.assistant-header p{font-size:12px}.assistant-header .assistant-avatar{width:40px;height:40px}.clear-btn{font-size:11px;padding:8px}.assistant-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.assistant-metrics strong{font-size:19px}.assistant-conversation{height:350px}.assistant-insights{grid-template-columns:1fr}.message-bubble{max-width:90%}.quick-questions button{font-size:10px;padding:8px 9px}.composer{padding:10px}.composer button{padding:10px 12px}}
</style>