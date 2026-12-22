<script setup>
import { ref, onMounted, computed } from 'vue'
import api from '../lib/axios'
import Swal from 'sweetalert2'
import SaleDetailModal from '../components/SaleDetailModal.vue'

const sales = ref([])
const loading = ref(false)
const loadError = ref('')
const selectedSale = ref(null)
const search = ref('')

const filteredSales = computed(() => {
  if (!search.value) return sales.value

  const term = search.value.toLowerCase()

  return sales.value.filter(sale => {
    const customer = (
      sale.customer_name ||
      sale.cliente_por_cobrar?.customer_name ||
      ''
    ).toLowerCase()

    const products = (sale.items || [])
      .map(item => item.product?.name?.toLowerCase() || '')
      .join(' ')

    return customer.includes(term) || products.includes(term)
  })
})

const totalPending = computed(() => {
  return filteredSales.value.reduce((sum, sale) => {
    return sum + Math.max(0, (Number(sale.total) || 0) - (Number(sale.amount_paid) || 0))
  }, 0)
})

const loadPendingSales = async () => {
  loading.value = true

  loadError.value = ''
  try {
    const response = await api.get('/pending-sales')
    sales.value = Array.isArray(response.data.sales) ? response.data.sales : []
  } catch (error) {
    console.error('Error cargando cobros pendientes:', error)
    loadError.value = error?.response?.data?.message || (error?.response?.status === 404 ? 'La ruta de cobros no está disponible en el servidor. Actualiza la API.' : 'No se pudieron cargar los cobros. Revisa la conexión e inténtalo nuevamente.')
  } finally {
    loading.value = false
  }
}

const collectPayment = async (sale) => {
  const balance = Math.max(0, Number(sale.total) - Number(sale.amount_paid || 0));
  const { value: form } = await Swal.fire({
    title: 'Registrar abono',
    html: `<div style="text-align:left;font-size:14px;margin-bottom:12px">Saldo pendiente: <b>S/ ${balance.toFixed(2)}</b></div>`,
    input: 'number',
    inputLabel: 'Importe recibido (S/)',
    inputValue: balance.toFixed(2),
    inputAttributes: { min: 0.01, max: balance, step: 0.01 },
    showCancelButton: true,
    confirmButtonText: 'Registrar abono',
    cancelButtonText: 'Cancelar',
    preConfirm: value => {
      const amount = Number(value);
      if (!amount || amount <= 0 || amount > balance + 0.001) {
        Swal.showValidationMessage('Ingresa un importe válido que no supere el saldo.');
        return false;
      }
      return amount;
    }
  });
  if (form === undefined) return;
  const { value: method } = await Swal.fire({
    title: 'Método de pago',
    input: 'select',
    inputOptions: { cash: 'Efectivo', yape: 'Yape', plin: 'Plin' },
    inputPlaceholder: 'Selecciona método',
    showCancelButton: true,
    confirmButtonText: 'Confirmar',
    cancelButtonText: 'Cancelar'
  });
  if (!method) return;
  try {
    await api.patch(`/pending-sales/${sale.id}/collect`, { payment_method: method, amount: form });
    Swal.fire('Abono registrado', form + 0.001 >= balance ? 'La deuda quedó cancelada.' : 'El saldo restante se mantiene pendiente.', 'success');
    await loadPendingSales();
  } catch (error) {
    console.error('Error al registrar abono:', error);
    Swal.fire('Error', error?.response?.data?.message || 'No se pudo registrar el abono', 'error');
  }
}

onMounted(loadPendingSales)
</script>

<template>
  <div class="page">
    <div class="container">
      <h2>Cobros pendientes</h2>
      <p class="subtitle">Ventas fiadas por cobrar</p>

      <div v-if="loading" class="empty">
        Cargando...
      </div>

      <div v-if="loadError && !loading" class="load-error">{{loadError}}</div>
      <div v-else-if="!sales.length && !loading" class="empty">
        No hay cobros pendientes 🎉
      </div>

      <input
        v-model="search"
        type="text"
        placeholder="Buscar por cliente o producto..."
        class="search-input"
      />

      <div class="summary">
        Total pendiente: <span>S/ {{ totalPending.toFixed(2) }}</span>
      </div>

      <div class="sales-scroll">
        <div v-for="sale in filteredSales" :key="sale.id" class="card">
          <div class="info">
            <div class="total">Saldo: S/ {{ Math.max(0, Number(sale.total) - Number(sale.amount_paid || 0)).toFixed(2) }}</div>
            <div class="customer">Total: S/ {{ Number(sale.total).toFixed(2) }} · Abonado: S/ {{ Number(sale.amount_paid || 0).toFixed(2) }}</div>
            <div class="customer">
              Cliente: {{ sale.customer_name }}
            </div>
            <div v-if="sale.comment" class="customer">Nota: {{ sale.comment }}</div>
            <div class="date">
              {{ new Date(sale.created_at).toLocaleString() }}
            </div>
          </div>

          <button class="pay-btn" @click="collectPayment(sale)">
            Cobrar
          </button>
          <button
            class="receipt-btn"
            @click="selectedSale = sale"
          >
            Boleta
          </button>
        </div>
      </div>
    </div>
  </div>

  <SaleDetailModal
    v-if="selectedSale"
    :sale="selectedSale"
    @close="selectedSale = null"
  />
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: var(--kiopos-bg, #f3f7fb);
  padding: 24px;
  font-family: inherit;
  color: var(--kiopos-ink, #17324b);
}

.container {
  max-width: 900px;
  margin: auto;
}

h2 {
  font-size: 28px;
  font-weight: 800;
  color: var(--kiopos-navy, #0b3c5d);
  margin-bottom: 4px;
}

.subtitle {
  color: #475569;
  margin-bottom: 20px;
  font-size: 14px;
}

.empty {
  background: white;
  padding: 24px;
  border-radius: 16px;
  text-align: center;
  color: #475569;
  box-shadow: 0 8px 20px rgba(0,0,0,.06);
}

.card {
  background: white;
  padding: 18px;
  border-radius: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  box-shadow: 0 5px 20px rgba(11,60,93,.06);
  border: 1px solid var(--kiopos-border, #e3ebf1);
  flex-wrap: wrap;
  gap: 10px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.total {
  font-size: 20px;
  font-weight: 800;
  color: var(--kiopos-navy, #0b3c5d);
}

.customer {
  font-size: 14px;
  color: #334155;
}

.date {
  font-size: 13px;
  color: #64748b;
}

.pay-btn {
  background: var(--kiopos-navy, #0b3c5d);
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s ease;
}

.pay-btn:hover {
  background: var(--kiopos-blue, #1f5f8b);
  transform: translateY(-1px);
}

.receipt-btn {
  background: #0b3c5d;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s ease;
}

.receipt-btn:hover {
  background: var(--kiopos-sky, #1fa2c1);
  transform: translateY(-1px);
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  margin-bottom: 18px;
  font-size: 14px;
  outline: none;
  transition: all .2s ease;
}

.search-input:focus {
  border-color: #0b3c5d;
  box-shadow: 0 0 0 2px rgba(11,60,93,.15);
}

/* SUMATORIA */
.summary {
  background: white;
  padding: 14px 18px;
  border-radius: 14px;
  margin-bottom: 14px;
  font-size: 16px;
  font-weight: 600;
  color: #334155;
  box-shadow: 0 8px 20px rgba(0,0,0,.06);
}

.summary span {
  color: var(--kiopos-sky, #1fa2c1);
  font-weight: 800;
  font-size: 18px;
  margin-left: 6px;
}

/* SCROLL LISTA */
.sales-scroll {
  max-height: 520px;
  overflow-y: auto;
  padding-right: 6px;
}

.sales-scroll::-webkit-scrollbar {
  width: 8px;
}

.sales-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

.sales-scroll::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
.load-error{background:#fff1f0;border:1px solid #f4c7c3;color:#9f2d27;border-radius:12px;padding:14px;margin-bottom:14px;font-size:13px}
@media(max-width:640px){.page{padding:14px}.card{align-items:stretch;flex-direction:column;padding:14px}.info{width:100%}.pay-btn,.receipt-btn{width:100%}h2{font-size:23px}.summary{font-size:14px}.summary span{font-size:16px}}
</style>
