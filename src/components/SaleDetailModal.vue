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

/* =========================
   CARGAR ITEMS DESDE LA API
========================= */
onMounted(async () => {
  try {
    const response = await api.get(`/sales/${props.sale.id}/items`)
    items.value = response.data.items || []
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
      <div v-if="sale.cpe_document_id" class="cpe-status">Comprobante SUNAT: <strong>{{ sale.cpe_number || sale.cpe_document_id }}</strong> · {{ sale.cpe_status }}</div>
      <button v-else class="btn primary" @click="openElectronicBilling">Emitir comprobante SUNAT</button>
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