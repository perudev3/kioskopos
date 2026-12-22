<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  sales: { type: Array, default: () => [] },
  loading: Boolean,
})
defineEmits(['view', 'cancel']) // ✅ emitimos view y cancel

const PAGE = 30
const limit = ref(PAGE)
watch(() => props.sales, () => { limit.value = PAGE })
const visible = computed(() => props.sales.slice(0, limit.value))

const names = { cash: 'Efectivo', efectivo: 'Efectivo', yape: 'Yape', plin: 'Plin', transfer: 'Transferencia', por_cobrar: 'Por cobrar', mixed: 'Combinado' }
const money = value => 'S/ ' + Number(value || 0).toFixed(2)
const methodKey = method => String(method || '').toLowerCase()

const paymentChips = sale => {
  const payments = sale.payments || []
  if (!payments.length) {
    const key = methodKey(sale.payment_method)
    return [{ key: key === 'efectivo' ? 'cash' : key, label: names[key] || sale.payment_method || '—' }]
  }
  const chips = payments.map(p => {
    const key = methodKey(p.payment_method)
    return { key: key === 'efectivo' ? 'cash' : key, label: names[key] || p.payment_method, amount: money(p.amount) }
  })
  const pending = Number(sale.total || 0) - Number(sale.amount_paid || 0)
  if (pending > 0.005) chips.push({ key: 'por_cobrar', label: 'Pendiente', amount: money(pending) })
  return chips
}

const date = sale => sale.created_at ? new Date(sale.created_at).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Sin fecha'
const time = sale => sale.created_at ? new Date(sale.created_at).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }) : ''
</script>

<template>
  <div>
    <div v-if="loading" class="state">Cargando ventas...</div>
    <div v-else-if="!sales.length" class="state">No hay ventas</div>

    <template v-else>
      <table class="sales">
        <thead>
          <tr>
            <th>Venta</th>
            <th>Cliente</th>
            <th>Pago</th>
            <th>Estado</th>
            <th class="num">Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in visible" :key="s.id" :class="{ cancelled: s.status === 'cancelled' }">
            <td class="c-date"><strong>{{ date(s) }}</strong><span>{{ time(s) }} · #{{ s.id }}</span></td>
            <td class="c-client">{{ s.customer_name || 'Sin nombre' }}</td>
            <td class="c-pay">
              <span v-for="(chip, i) in paymentChips(s)" :key="i" :class="['chip', chip.key]">
                {{ chip.label }}<b v-if="chip.amount">{{ chip.amount }}</b>
              </span>
            </td>
            <td class="c-status"><span :class="['badge', s.status === 'active' ? 'ok' : 'off']">{{ s.status === 'active' ? 'Activo' : 'Cancelado' }}</span></td>
            <td class="c-total num">{{ money(s.total) }}</td>
            <td class="c-actions">
              <button type="button" class="view" @click="$emit('view', s)">Ver detalle</button>
              <button v-if="s.status !== 'cancelled'" type="button" class="cancel" @click="$emit('cancel', s.id)">Anular</button>
            </td>
          </tr>
        </tbody>
      </table>

      <button v-if="sales.length > limit" type="button" class="more" @click="limit += PAGE">
        Ver más ventas ({{ sales.length - limit }})
      </button>
    </template>
  </div>
</template>

<style scoped>
.state { padding: 28px; text-align: center; color: #64748b; background: #fff; border-radius: 12px; }
.sales { width: 100%; border-collapse: collapse; background: #fff; }
.sales th { position: sticky; top: 0; z-index: 2; text-align: left; padding: 12px 14px; background: #f8fafc; color: #64748b; font-size: 12px; font-weight: 700; border-bottom: 2px solid #e5e7eb; }
.sales td { padding: 14px; border-bottom: 1px solid #edf1f5; font-size: 14px; vertical-align: middle; }
.sales th.num, .sales td.num { text-align: right; white-space: nowrap; }
.c-date { white-space: nowrap; }
.c-date strong { display: block; color: #0f172a; font-size: 14px; }
.c-date span { display: block; color: #64748b; font-size: 12px; }
.c-client { color: #334155; overflow-wrap: anywhere; }
.c-total { font-weight: 800; font-size: 16px; color: #0b3c5d; }
.cancelled .c-total { text-decoration: line-through; color: #94a3b8; }

.chip { display: inline-flex; gap: 6px; margin: 2px 4px 2px 0; padding: 4px 10px; border-radius: 20px; background: #f1f5f9; color: #475569; font-size: 12px; white-space: nowrap; }
.chip.cash { background: #dcfce7; color: #166534; }
.chip.yape { background: #f3e8ff; color: #6b21a8; }
.chip.plin { background: #cffafe; color: #155e75; }
.chip.por_cobrar { background: #fef3c7; color: #92400e; }
.badge { padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 700; }
.badge.ok { background: #e0f2fe; color: #075985; }
.badge.off { background: #fee2e2; color: #b91c1c; }

.c-actions { white-space: nowrap; text-align: right; }
.c-actions button { padding: 8px 12px; border-radius: 8px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; }
.c-actions .view { background: #0b3c5d; color: #fff; }
.c-actions .cancel { background: #fee2e2; color: #b91c1c; margin-left: 6px; }
.more { display: block; width: 100%; margin-top: 12px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; color: #0b3c5d; font-weight: 700; cursor: pointer; }

/* En pantallas angostas cada venta es una tarjeta, sin columnas apretadas */
@media (max-width: 900px) {
  .sales, .sales tbody { display: block; background: transparent; }
  .sales thead { display: none; }
  .sales tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "date total" "client status" "pay pay" "actions actions";
    gap: 8px 12px;
    background: #fff;
    border: 1px solid #e5eaf0;
    border-radius: 14px;
    padding: 14px;
    margin-bottom: 10px;
    box-shadow: 0 3px 10px rgba(15, 23, 42, .06);
  }
  .sales td { display: block; padding: 0; border: none; min-width: 0; }
  .c-date { grid-area: date; }
  .sales td.c-total { grid-area: total; font-size: 19px; }
  .c-client { grid-area: client; align-self: center; }
  .c-status { grid-area: status; text-align: right; align-self: center; }
  .c-pay { grid-area: pay; }
  .c-actions { grid-area: actions; display: flex !important; gap: 8px; padding-top: 10px !important; border-top: 1px solid #edf1f5 !important; }
  .c-actions button { flex: 1; padding: 11px; }
  .c-actions .cancel { margin-left: 0; }
}
</style>
