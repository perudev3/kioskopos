<script setup>
import { ref, onMounted } from 'vue'
import api from '../lib/axios'
import html2canvas from 'html2canvas'
import { useRouter } from 'vue-router'

const props = defineProps({ sale: Object })
const emit = defineEmits(['close'])
const router = useRouter()
const openElectronicBilling = () => { router.push({ path: '/billing', query: { saleId: props.sale.id } }); emit('close') }

const formatWeight = (kg) => {
  const grams = Math.round(Number(kg || 0) * 1000)
  if (grams >= 1000 && grams % 1000 === 0) return `${grams / 1000} kg`
  if (grams >= 1000) return `${(grams / 1000).toFixed(3)} kg`
  return `${grams} g`
}

const paymentDetails = (sale) => {
  const names = { cash: 'Efectivo', efectivo: 'Efectivo', yape: 'Yape', plin: 'Plin', transfer: 'Transferencia' };
  const rows = (sale.payments || []).map(p => ({
    method: names[String(p.payment_method || '').toLowerCase()] || p.payment_method,
    amount: Number(p.amount || 0)
  }));
  if (!rows.length && Number(sale.amount_paid || 0) > 0) {
    rows.push({ method: names[String(sale.payment_method || '').toLowerCase()] || sale.payment_method, amount: Number(sale.amount_paid || 0) });
  }
  return rows;
};
const items = ref([])
const receiptRef = ref(null)
const business = ref({})

const escapePrintHtml = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]))

const printElectronicThermalTicket = async () => {
  const status = String(props.sale.cpe_status || '').trim().toLowerCase()
  if (!props.sale.cpe_document_id || !['accepted', 'aceptado'].includes(status)) {
    window.alert('La boleta electrónica estará disponible para impresión cuando FISCORA confirme su aceptación.')
    return
  }

  const printWindow = window.open('about:blank', '_blank')
  if (!printWindow) {
    window.alert('Permite las ventanas emergentes para KioPOS e inténtalo nuevamente.')
    return
  }

  try {
    const response = await api.get(`/billing/documents/${encodeURIComponent(props.sale.cpe_document_id)}/pdf`, {
      params: { formato: 'ticket' },
      responseType: 'blob'
    })
    const blob = new Blob([response.data], { type: 'application/pdf' })
    if (blob.size < 100) throw new Error('FISCORA no devolvió un PDF térmico válido.')
    const url = URL.createObjectURL(blob)
    printWindow.location.href = url
    window.setTimeout(() => URL.revokeObjectURL(url), 120000)
  } catch (error) {
    printWindow.close()
    window.alert(error.response?.data?.message || error.message || 'No se pudo preparar la boleta electrónica.')
  }
}

const printThermalTicket = () => {
  if (!items.value.length) {
    window.alert('Los productos de la venta todavía se están cargando. Intenta nuevamente.')
    return
  }

  const printWindow = window.open('', '_blank', 'width=420,height=720')
  if (!printWindow) {
    window.alert('El navegador bloqueó la ventana de impresión. Permite las ventanas emergentes para KioPOS e inténtalo nuevamente.')
    return
  }

  const seller = business.value || {}
  const paymentRows = paymentDetails(props.sale)
  const itemRows = items.value.map(item => {
    const quantity = Number(item.quantity || 0)
    const weight = Number(item.weight || 0)
    const unitPrice = Number(item.price || 0)
    const subtotal = Number(item.subtotal ?? unitPrice * quantity)
    const quantityLabel = weight > 0
      ? `${formatWeight(weight)} × ${quantity} porción(es)`
      : `${quantity} und × S/ ${unitPrice.toFixed(2)}`
    return `<div class="item"><strong>${escapePrintHtml(item.product?.name || 'Producto')}</strong><div class="line"><span>${escapePrintHtml(quantityLabel)}</span><b>S/ ${subtotal.toFixed(2)}</b></div></div>`
  }).join('')

  const paymentsHtml = paymentRows.length
    ? paymentRows.map(payment => `<div class="line"><span>${escapePrintHtml(payment.method || 'Pago')}</span><span>S/ ${Number(payment.amount || 0).toFixed(2)}</span></div>`).join('')
    : '<div class="line"><span>Forma de pago</span><span>Registrada</span></div>'

  printWindow.document.open()
  printWindow.document.write(`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ticket de venta #${escapePrintHtml(props.sale.id)}</title>
<style>
@page{size:80mm auto;margin:3mm}
*{box-sizing:border-box}
html,body{width:74mm;margin:0;padding:0;background:#fff;color:#000}
body{font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.35}
.ticket{width:100%;padding:1mm 0}
.center{text-align:center}.business{font-size:16px;font-weight:700;margin:0 0 3px}
.muted{font-size:10px}.rule{border:0;border-top:1px dashed #000;margin:8px 0}
.line{display:flex;justify-content:space-between;gap:8px;margin:3px 0}
.item{margin:6px 0}.item strong{display:block;overflow-wrap:anywhere}
.total{font-size:15px;font-weight:700}.thanks{margin-top:12px}
@media screen{body{margin:12px auto}}
</style></head><body><main class="ticket">
<header class="center">
<div class="business">${escapePrintHtml(seller.business_name || seller.trade_name || seller.name || 'KioPOS')}</div>
${seller.ruc ? `<div>RUC: ${escapePrintHtml(seller.ruc)}</div>` : ''}
${seller.address ? `<div>${escapePrintHtml(seller.address)}</div>` : ''}
${seller.phone ? `<div>Tel: ${escapePrintHtml(seller.phone)}</div>` : ''}
<div><strong>TICKET DE VENTA</strong></div>
<div>Venta #${escapePrintHtml(props.sale.id)}</div>
</header>
<hr class="rule">
<div class="line"><span>Fecha</span><span>${escapePrintHtml(new Date(props.sale.created_at).toLocaleString('es-PE'))}</span></div>
${props.sale.customer_name ? `<div>Cliente: ${escapePrintHtml(props.sale.customer_name)}</div>` : ''}
<hr class="rule">
${itemRows}
<hr class="rule">
<div class="line total"><span>TOTAL</span><span>S/ ${Number(props.sale.total || 0).toFixed(2)}</span></div>
<div style="margin-top:6px"><strong>Pagos</strong>${paymentsHtml}</div>
${Number(props.sale.total || 0) - Number(props.sale.amount_paid || 0) > 0.005 ? `<div class="line"><span>Saldo pendiente</span><b>S/ ${(Number(props.sale.total || 0) - Number(props.sale.amount_paid || 0)).toFixed(2)}</b></div>` : ''}
<p class="center thanks">¡Gracias por su compra!</p>
</main><script>window.onload=function(){window.focus();setTimeout(function(){window.print()},350)};<\/script></body></html>`)
  printWindow.document.close()
}

/* =========================
   CARGAR ITEMS DESDE LA API
========================= */
onMounted(async () => {
  try {
    const [response, settings] = await Promise.all([
      api.get(`/sales/${props.sale.id}/items`),
      api.get('/business-settings').catch(() => null)
    ])
    items.value = response.data.items || []
    business.value = settings?.data?.users?.[0] || {}
  } catch (error) {
    console.error('Error cargando ítems de la venta:', error)
  }
})

/* =========================
   EXPORTAR BOLETA PNG
========================= */
const exportPNG = async () => {
  if (!receiptRef.value) return

  const canvas = await html2canvas(receiptRef.value, {
    scale: 2,
    backgroundColor: '#ffffff'
  })

  const link = document.createElement('a')
  link.download = `boleta-${props.sale.id}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
</script>

<template>
  <div class="backdrop" @click.self="emit('close')">
    <div class="modal">
      <!-- BOLETA -->
      <div class="receipt" ref="receiptRef">
        <h2>KioPOS</h2>
        <p class="sub">Boleta de venta</p>

        <div class="row">
          <span>Fecha</span>
          <span>{{ new Date(sale.created_at).toLocaleString() }}</span>
        </div>

        <div class="payment-breakdown" v-if="paymentDetails(sale).length">
          <div class="row" v-for="(payment, index) in paymentDetails(sale)" :key="index">
            <span>{{ payment.method }}</span>
            <strong>S/ {{ payment.amount.toFixed(2) }}</strong>
          </div>
          <div class="row pending" v-if="Number(sale.total || 0) - Number(sale.amount_paid || 0) > 0.005">
            <span>Saldo pendiente</span>
            <strong>S/ {{ (Number(sale.total || 0) - Number(sale.amount_paid || 0)).toFixed(2) }}</strong>
          </div>
        </div>
        <div class="row" v-else>
          <span>Método</span>
          <span>{{ sale.payment_method === 'cash' || sale.payment_method === 'efectivo' ? 'Efectivo' : sale.payment_method }}</span>
        </div>

        <hr />

        <div
          v-for="(i, idx) in items"
          :key="idx"
          class="item"
        >
          <div class="name">{{ i.product?.name || 'Producto' }}</div>
          <div class="line">
            <span v-if="Number(i.weight) > 0">
              {{ formatWeight(i.weight) }} × {{ i.quantity }} porción(es)
              <small>Importe por porción: S/ {{ Number(i.price).toFixed(2) }}</small>
            </span>
            <span v-else>{{ i.quantity }} und × S/ {{ Number(i.price).toFixed(2) }}</span>
            <strong>S/ {{ Number(i.subtotal).toFixed(2) }}</strong>
          </div>
        </div>

        <hr />

        <div class="total">
          TOTAL
          <span>S/ {{ Number(sale.total).toFixed(2) }}</span>
        </div>

        <p class="thanks">¡Gracias por su compra!</p>
      </div>

      <!-- BOTONES -->
      <div v-if="sale.cpe_document_id" class="cpe-status">Comprobante electrónico: <strong>{{ sale.cpe_number || sale.cpe_document_id }}</strong> · {{ sale.cpe_status }}</div>
      <button v-if="sale.cpe_document_id" class="btn primary" :disabled="!['accepted','aceptado'].includes(String(sale.cpe_status || '').toLowerCase())" @click="printElectronicThermalTicket">Imprimir boleta electrónica · 80 mm</button>
      <button v-else class="btn primary" @click="openElectronicBilling">Emitir comprobante electrónico</button>
      <button class="btn primary" @click="printThermalTicket">Imprimir ticket · 80 mm</button>
      <button class="btn primary" @click="exportPNG">
        🧾 Descargar boleta
      </button>

      <button class="btn" @click="emit('close')">
        Cerrar
      </button>
    </div>
  </div>
</template>

<style scoped>
/* =========================
   BACKDROP
========================= */
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

/* =========================
   MODAL
========================= */
.modal {
  background: #f8fafc;
  padding: 16px;
  width: 100%;
  max-width: 360px;
  border-radius: 18px;
  box-shadow: 0 25px 50px rgba(0,0,0,.35);
  max-height: 90vh;
  overflow-y: auto;
}

/* =========================
   BOLETA
========================= */
.receipt {
  background: #ffffff !important;
  color: #000000 !important;
  padding: 16px;
  border-radius: 12px;
  font-family: 'Courier New', monospace;
}

.receipt h2 {
  text-align: center;
  margin: 0;
  font-size: 20px;
}

.sub {
  text-align: center;
  font-size: 12px;
  margin-bottom: 12px;
}

.payment-breakdown { margin: 6px 0; }
.pending { color: #b45309; }
.row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 4px;
}

hr {
  border: none;
  border-top: 1px dashed #cbd5e1;
  margin: 10px 0;
}

.item {
  font-size: 13px;
  margin-bottom: 6px;
}

.item .name {
  font-weight: 600;
}

.item .line {
  display: flex;
  justify-content: space-between;
}

.total {
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  font-size: 16px;
  margin-top: 8px;
}

.thanks {
  text-align: center;
  font-size: 12px;
  margin-top: 12px;
}

/* =========================
   BOTONES
========================= */
.btn {
  width: 100%;
  height: 42px;
  border-radius: 10px;
  margin-top: 10px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  background: #e5e7eb;
}

.btn.primary {
  background: #0b3c5d !important;
  color: white !important;
}

.btn.primary:hover {
  background: #1fa2c1;
}

/* =========================
   BOLETA (EXPORTABLE)
========================= */
.receipt * {
  color: #000000 !important;
  background: transparent !important;
}

.receipt table {
  width: 100%;
  border-collapse: collapse;
}

.receipt th,
.receipt td {
  color: #000000 !important;
  font-size: 13px;
  padding: 6px 4px;
}

.receipt .total {
  font-size: 16px;
  font-weight: bold;
  margin-top: 10px;
}

.receipt,
.receipt * {
  box-shadow: none !important;
  text-shadow: none !important;
  filter: none !important;
}
</style>