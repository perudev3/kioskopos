<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  total: { type: Number, required: true },
  pricing: { type: Object, default: null },
  loading: Boolean,
  method: { type: String, default: 'cash' },
  paymentQR: { type: Array, default: () => [] }
})
const emit = defineEmits(['update:method', 'confirm', 'close'])

const localMethod = ref(props.method || 'cash')
const splitMode = ref(false)
const customerName = ref('')
const customerPhone = ref('')
const customerComment = ref('')
const rows = ref([{ method: 'cash', amount: 0 }])

const money = value => Math.round((Number(value) + Number.EPSILON) * 100) / 100
const paid = computed(() => money(rows.value.reduce((sum, row) => sum + Math.max(0, Number(row.amount) || 0), 0)))
const balance = computed(() => money(Math.max(0, Number(props.total || 0) - paid.value)))
const overpaid = computed(() => paid.value - Number(props.total || 0) > 0.001)
const qrFor = method => (props.paymentQR || []).find(q => String(q.method).toLowerCase() === method && (q.active == 1 || q.active === true))
const currentQR = computed(() => qrFor(localMethod.value))
// Vuelto: solo cuando se cobra todo en efectivo. Vacío = paga exacto
const paidWith = ref('')
const bills = computed(() => [10, 20, 50, 100, 200].filter(b => b > props.total).slice(0, 3))
const received = computed(() => Number(paidWith.value) || 0)
const change = computed(() => money(received.value - Number(props.total || 0)))
const cashOnly = computed(() => !splitMode.value && localMethod.value === 'cash')
const short = computed(() => cashOnly.value && received.value > 0 && change.value < 0)
const canConfirm = computed(() => {
  if (short.value) return false
  if (props.loading || overpaid.value) return false
  if (splitMode.value) {
    if (!rows.value.length || rows.value.some(r => !['cash', 'yape', 'plin'].includes(r.method) || Number(r.amount) <= 0)) return false
    if (balance.value > 0 && !customerName.value.trim()) return false
    return true
  }
  if (localMethod.value === 'por_cobrar') return customerName.value.trim().length > 0
  return true
})

watch(() => props.method, value => { localMethod.value = value || 'cash' })
watch(() => props.total, value => {
  if (rows.value.length === 1 && !splitMode.value) rows.value[0].amount = money(value || 0)
}, { immediate: true })

const enableSplit = () => {
  splitMode.value = true
  localMethod.value = 'mixed'
  emit('update:method', 'mixed')
  if (!rows.value.length) rows.value = [{ method: 'cash', amount: money(props.total || 0) }]
  else if (rows.value.length === 1 && Number(rows.value[0].amount) === 0) rows.value[0].amount = money(props.total || 0)
}
const disableSplit = () => {
  splitMode.value = false
  localMethod.value = 'cash'
  emit('update:method', 'cash')
  rows.value = [{ method: 'cash', amount: money(props.total || 0) }]
}
const addRow = () => rows.value.push({ method: 'yape', amount: 0 })
const removeRow = index => { if (rows.value.length > 1) rows.value.splice(index, 1) }

const handleConfirm = () => {
  if (!canConfirm.value) return
  const payments = splitMode.value
    ? rows.value.map(r => ({ payment_method: r.method, amount: money(r.amount) }))
    : (localMethod.value === 'por_cobrar' ? [] : [{ payment_method: localMethod.value, amount: money(props.total || 0) }])
  const amountPaid = money(payments.reduce((sum, p) => sum + p.amount, 0))
  const methods = [...new Set(payments.map(p => p.payment_method))]
  const paymentMethod = amountPaid + 0.001 < Number(props.total || 0)
    ? 'por_cobrar'
    : (methods.length > 1 ? 'mixed' : (methods[0] || 'por_cobrar'))
  emit('confirm', {
    customer_name: customerName.value.trim(),
    customer_phone: customerPhone.value.trim() || null,
    comment: customerComment.value.trim() || null,
    payments,
    amount_paid: amountPaid,
    payment_method: paymentMethod,
    change: cashOnly.value && received.value > 0 ? change.value : 0
  })
}
</script>

<template>
  <div class="backdrop" @click.self="emit('close')">
    <div class="modal">
      <div class="modal-heading">
        <div>
          <p class="eyebrow">PUNTO DE VENTA</p>
          <h3>Registrar pago</h3>
        </div>
        <button class="close" type="button" @click="emit('close')">×</button>
      </div>
      <div class="total-card">
        <span>Total de la venta</span>
        <strong>S/ {{ Number(total || 0).toFixed(2) }}</strong>
      </div>
      <p v-if="pricing?.discount > 0" class="promo-note">{{ pricing.name }}: − S/ {{ pricing.discount.toFixed(2) }} (antes S/ {{ pricing.subtotal.toFixed(2) }})</p>

      <button v-if="!splitMode" type="button" class="mode-switch" @click="enableSplit">
        <span><b>＋</b> Pago combinado o abono</span>
        <small>Dividir el pago entre varios medios</small>
      </button>
      <button v-else type="button" class="mode-switch active" @click="disableSplit">
        <span><b>✓</b> Pago combinado activado</span>
        <small>Volver a un solo medio de pago</small>
      </button>

      <template v-if="!splitMode">
        <label class="field-label" for="payment-method">Medio de pago</label>
        <select id="payment-method" v-model="localMethod" @change="emit('update:method', localMethod)">
          <option value="cash">Efectivo</option>
          <option value="yape">Yape</option>
          <option value="plin">Plin</option>
          <option value="por_cobrar">Por cobrar (sin abono)</option>
        </select>
        <div v-if="localMethod === 'cash'" class="change-box">
          <label for="paid-with">Paga con</label>
          <input id="paid-with" v-model="paidWith" type="number" inputmode="decimal" min="0" step="0.10" placeholder="Monto exacto" @keydown.enter="handleConfirm" />
          <div class="bills">
            <button type="button" @click="paidWith = ''">Exacto</button>
            <button v-for="b in bills" :key="b" type="button" @click="paidWith = b">S/ {{ b }}</button>
          </div>
          <p v-if="received > 0" :class="['change', { short }]">{{ short ? 'Falta' : 'Vuelto' }} <strong>S/ {{ Math.abs(change).toFixed(2) }}</strong></p>
        </div>
        <div v-if="(localMethod === 'yape' || localMethod === 'plin') && currentQR" class="qr-box">
          <p>Escanea con {{ localMethod.toUpperCase() }}</p>
          <img :src="currentQR.qr_url" alt="QR de pago" class="qr-img" />
          <strong>{{ currentQR.display_name }}</strong>
          <span>{{ currentQR.phone_number }}</span>
        </div>
      </template>

      <template v-else>
        <div class="payments-list">
          <div v-for="(row, index) in rows" :key="index" class="payment-row">
            <div class="row-heading">
              <label>Pago {{ index + 1 }}</label>
              <button v-if="rows.length > 1" type="button" class="remove" @click="removeRow(index)">Quitar</button>
            </div>
            <select v-model="row.method">
              <option value="cash">Efectivo</option>
              <option value="yape">Yape</option>
              <option value="plin">Plin</option>
            </select>
            <input v-model.number="row.amount" type="number" min="0.01" step="0.01" placeholder="Importe recibido" />
            <div v-if="(row.method === 'yape' || row.method === 'plin') && qrFor(row.method)" class="inline-qr">
              <img :src="qrFor(row.method).qr_url" :alt="'QR ' + row.method" />
              <span>{{ qrFor(row.method).display_name }} · {{ qrFor(row.method).phone_number }}</span>
            </div>
          </div>
          <button type="button" class="add-payment" @click="addRow">＋ Agregar otro medio de pago</button>
        </div>
        <div class="balance-card" :class="{ warning: balance > 0, danger: overpaid }">
          <div><span>Total abonado</span><strong>S/ {{ paid.toFixed(2) }}</strong></div>
          <div><span>{{ balance > 0 ? 'Saldo pendiente' : 'Saldo por pagar' }}</span><strong>S/ {{ balance.toFixed(2) }}</strong></div>
          <small v-if="overpaid">Los abonos superan el total de la venta.</small>
          <small v-else-if="balance > 0">El saldo quedará registrado como por cobrar.</small>
          <small v-else>La venta quedará completamente pagada.</small>
        </div>
      </template>

      <div v-if="splitMode ? balance > 0 : localMethod === 'por_cobrar'" class="credit-form">
        <label class="field-label">Datos para registrar el saldo pendiente</label>
        <input v-model="customerName" type="text" placeholder="Nombre del cliente *" />
        <input v-model="customerPhone" type="tel" placeholder="Teléfono (opcional)" />
        <textarea v-model="customerComment" rows="2" placeholder="Comentario (opcional)"></textarea>
      </div>
      <div v-else class="optional-customer">
        <input v-model="customerName" type="text" placeholder="Nombre del cliente (opcional)" />
      </div>

      <div class="buttons">
        <button class="confirm" type="button" :disabled="!canConfirm" @click="handleConfirm">
          {{ loading ? 'Registrando…' : (splitMode && balance > 0 ? 'Registrar abono y saldo' : 'Confirmar venta') }}
        </button>
        <button class="cancel" type="button" :disabled="loading" @click="emit('close')">Cancelar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.backdrop{position:fixed;inset:0;background:rgba(15,23,42,.62);backdrop-filter:blur(4px);display:flex;justify-content:center;align-items:center;z-index:9500;padding:16px}
.modal{background:#fff;color:#0f172a;padding:22px;width:min(440px,100%);border-radius:20px;display:flex;flex-direction:column;gap:13px;max-height:92vh;overflow-y:auto;box-shadow:0 24px 70px rgba(0,0,0,.25)}
.modal-heading{display:flex;justify-content:space-between;align-items:center}.eyebrow{font-size:10px;letter-spacing:1.2px;font-weight:800;color:#64748b;margin:0 0 4px}.modal h3{font-size:21px;margin:0;color:#0f172a}.close{padding:0;border:0;background:#f1f5f9;border-radius:9px;width:34px;height:34px;font-size:24px;color:#475569}
.total-card{background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:14px;display:flex;justify-content:space-between;align-items:center}.total-card span{font-size:13px;color:#475569}.total-card strong{font-size:24px;color:#1d4ed8}
.mode-switch{border:1px solid #cbd5e1;background:#f8fafc;border-radius:12px;padding:12px;text-align:left;display:flex;flex-direction:column;gap:3px;color:#0f172a}.mode-switch span{font-size:14px;font-weight:700}.mode-switch b{color:#0d9488}.mode-switch small{font-size:11px;color:#64748b}.mode-switch.active{border-color:#0d9488;background:#f0fdfa}
.field-label{font-size:12px;font-weight:700;color:#334155;margin-bottom:-7px}
select,input,textarea{box-sizing:border-box;width:100%;padding:11px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:14px}
.credit-form{display:flex;flex-direction:column;gap:9px}.credit-form textarea{resize:vertical}.optional-customer{margin-top:0}
.payments-list{display:flex;flex-direction:column;gap:10px}.payment-row{border:1px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}.row-heading{display:flex;justify-content:space-between;align-items:center}.row-heading label{font-size:13px;font-weight:800}.remove{border:0;background:#fff1f2;color:#be123c;border-radius:7px;padding:5px 8px;font-size:11px}.add-payment{border:1px dashed #0d9488;background:#f0fdfa;color:#0f766e;padding:11px;border-radius:10px;font-weight:700}
.balance-card{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}.balance-card.warning{background:#fffbeb;border-color:#fde68a}.balance-card.danger{background:#fff1f2;border-color:#fecdd3}.balance-card div{display:flex;justify-content:space-between;gap:8px}.balance-card span{font-size:12px;color:#475569}.balance-card strong{font-size:14px}.balance-card small{font-size:11px;color:#64748b}
.qr-box{background:#f5f3ff;border:1px dashed #a78bfa;border-radius:12px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:5px}.qr-box p{font-size:13px;font-weight:800;margin:0}.qr-img{width:190px;max-width:100%;height:auto}.qr-box span,.inline-qr span{font-size:11px;color:#64748b}.inline-qr{display:flex;align-items:center;gap:10px}.inline-qr img{width:64px;height:64px;object-fit:contain}
.buttons{display:flex;gap:9px;margin-top:3px}.buttons button{flex:1;border:0;border-radius:10px;padding:12px;font-weight:800}.confirm{background:#0f766e;color:#fff}.confirm:disabled{opacity:.45;cursor:not-allowed}.cancel{background:#f1f5f9;color:#475569}
.promo-note{margin:-6px 0 0;font-size:13px;font-weight:700;color:#15803d;text-align:center}
.change-box{display:flex;flex-direction:column;gap:8px}.change-box label{font-size:12px;font-weight:700;color:#334155}.change-box input{font-size:18px}.bills{display:flex;gap:6px}.bills button{flex:1;padding:10px 4px;border:1px solid #cbd5e1;border-radius:9px;background:#f1f5f9;color:#0f172a;font-weight:700;white-space:nowrap}.change{display:flex;justify-content:space-between;align-items:center;margin:0;padding:10px 12px;border-radius:10px;background:#dcfce7;color:#166534}.change strong{font-size:22px}.change.short{background:#fee2e2;color:#b91c1c}
</style>