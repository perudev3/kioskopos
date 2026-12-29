<script setup>
import { ref, computed, onMounted } from 'vue'
import { saved } from '../lib/editing'
import api from '../lib/axios'
import Swal from 'sweetalert2'

const tabs = [
  { id: 'purchases', label: 'Compras' }, { id: 'suppliers', label: 'Proveedores' },
  { id: 'customers', label: 'Clientes' }, { id: 'inventory', label: 'Movimientos' },
  { id: 'cash', label: 'Caja' }, { id: 'reports', label: 'Reportes' }
]
const active = ref('purchases')
const modalKind = ref('')
const modalOpen = ref(false)
function openModal(kind) { modalKind.value = kind; modalOpen.value = true }
function closeModal() { modalOpen.value = false; modalKind.value = '' }
function startCreate(kind) { editing.value[kind] = null; if(kind==='supplier') supplierForm.value=emptySupplier(); if(kind==='customer') customerForm.value=emptyCustomer(); if(kind==='purchase') purchaseForm.value=emptyPurchase(); if(kind==='adjust') adjustForm.value=emptyAdjust(); if(kind==='cash') Object.assign(cashForm.value,{type:'income',amount:'',concept:''}); openModal(kind) }
const loading = ref(false)
const loadErrors = ref([])
const suppliers = ref([]), customers = ref([]), purchases = ref([]), movements = ref([])
const cash = ref(null), cashMovements = ref([]), cashExpected = ref(0), report = ref(null)
const products = ref([])
const supplierForm = ref({ name: '', phone: '', document: '', email: '' })
const customerForm = ref({ name: '', phone: '', document: '', credit_limit: 0 })
const purchaseForm = ref({ supplier_id: '', document_number: '', payment_status: 'paid', payment_method: 'cash', items: [{ product_id: '', quantity: 1, unit_cost: 0 }] })
const adjustForm = ref({ product_id: '', direction: 'in', quantity: 1, notes: '' })
const cashForm = ref({ opening_amount: 0, amount: '', type: 'income', concept: '' })
const editing = ref({ supplier: null, customer: null, purchase: null, adjust: null, cash: null })
const emptySupplier = () => ({ name: '', phone: '', document: '', email: '' })
const emptyCustomer = () => ({ name: '', phone: '', document: '', credit_limit: 0 })
const emptyPurchase = () => ({ supplier_id: '', document_number: '', payment_status: 'paid', payment_method: 'cash', purchased_at: '', items: [{ product_id: '', quantity: 1, unit_cost: 0 }] })
const emptyAdjust = () => ({ product_id: '', direction: 'in', quantity: 1, notes: '' })
const day = v => String(v || '').slice(0, 10)
const typeLabels = { purchase: 'Compra', sale: 'Venta', adjustment_in: 'Ajuste entrada', adjustment_out: 'Ajuste salida', batch_received: 'Lote', purchase_edit: 'Compra corregida', batch_edit: 'Lote corregido', catalog_order_reserved: 'Pedido', catalog_order_cancelled: 'Pedido cancelado' }
function editSupplier(s) { editing.value.supplier = s.id; supplierForm.value = { name: s.name, phone: s.phone || '', document: s.document || '', email: s.email || '', address: s.address, notes: s.notes }; openModal('supplier') }
function editCustomer(c) { editing.value.customer = c.id; customerForm.value = { name: c.name, phone: c.phone || '', document: c.document || '', credit_limit: Number(c.credit_limit || 0), email: c.email, address: c.address, notes: c.notes }; openModal('customer') }
function editPurchase(p) { editing.value.purchase = p.id; purchaseForm.value = { supplier_id: p.supplier_id || '', document_number: p.document_number || '', payment_status: p.payment_status, payment_method: p.payment_method || 'cash', purchased_at: day(p.purchased_at), notes: p.notes, items: (p.items || []).map(i => ({ product_id: i.product_id, quantity: Number(i.quantity), unit_cost: Number(i.unit_cost) })) }; openModal('purchase') }
function editAdjust(m) { editing.value.adjust = m.id; adjustForm.value = { product_id: m.product_id, direction: m.type === 'adjustment_out' ? 'out' : 'in', quantity: Number(m.quantity), notes: m.notes || '' }; openModal('adjust') }
function editCash(m) { editing.value.cash = m.id; Object.assign(cashForm.value, { type: m.type, amount: Number(m.amount), concept: m.concept }); openModal('cash') }
function cancelEdit(kind) {
  editing.value[kind] = null
  if (kind === 'supplier') supplierForm.value = emptySupplier()
  if (kind === 'customer') customerForm.value = emptyCustomer()
  if (kind === 'purchase') purchaseForm.value = emptyPurchase()
  if (kind === 'adjust') adjustForm.value = emptyAdjust()
  if (kind === 'cash') Object.assign(cashForm.value, { type: 'income', amount: '', concept: '' })
  closeModal()
}
// Crea o actualiza según haya un registro en edición
const persist = (kind, url, data) => editing.value[kind] ? api.put(url + '/' + editing.value[kind], data) : api.post(url, data)
async function editOpening() {
  const { value } = await Swal.fire({ title: 'Corregir monto inicial', input: 'number', inputValue: cash.value.opening_amount, inputAttributes: { min: 0, step: '0.01' }, showCancelButton: true, confirmButtonText: 'Guardar', cancelButtonText: 'Cancelar' })
  if (value === undefined || value === '') return
  try { await api.put('/cash/current', { opening_amount: Number(value) }); await loadAll(); saved('Monto inicial corregido') }
  catch (e) { Swal.fire('Error', errorMessage(e), 'error') }
}
const money = value => 'S/ ' + Number(value || 0).toFixed(2)
const selectedProduct = computed(() => products.value.find(p => String(p.id) === String(adjustForm.value.product_id)))
const purchaseTotal = computed(() => purchaseForm.value.items.reduce((s, i) => s + Number(i.quantity || 0) * Number(i.unit_cost || 0), 0))
const errorMessage = e => e?.response?.data?.message || e?.message || 'No se pudo completar la operación.'

async function loadAll() {
  loading.value = true
  const requests = await Promise.allSettled([
    api.get('/suppliers'), api.get('/customers'), api.get('/purchases'),
    api.get('/products'), api.get('/inventory/movements'), api.get('/cash/current'),
    api.get('/reports/summary')
  ])
  const valueAt = (index, fallback) => requests[index].status === 'fulfilled' ? requests[index].value.data : fallback
  const listAt = (index) => { const value = valueAt(index, []); return Array.isArray(value) ? value : [] }
  suppliers.value = listAt(0)
  customers.value = listAt(1)
  purchases.value = listAt(2)
  const productData = valueAt(3, { products: [] })
  products.value = Array.isArray(productData?.products) ? productData.products : (Array.isArray(productData) ? productData : [])
  movements.value = listAt(4)
  const cashData = valueAt(5, { cash_register: null, movements: [], expected_cash: 0 })
  cash.value = cashData?.cash_register || null
  cashMovements.value = Array.isArray(cashData?.movements) ? cashData.movements : []
  cashExpected.value = Number(cashData?.expected_cash || 0)
  report.value = valueAt(6, null)
  const names = ['proveedores','clientes','compras','productos','movimientos','caja','reportes']
  loadErrors.value = requests.map((r,i) => r.status === 'rejected' ? names[i] + ': ' + errorMessage(r.reason) : null).filter(Boolean)
  loading.value = false
}
async function saveSupplier() {
  try { await persist('supplier','/suppliers', supplierForm.value); cancelEdit('supplier'); await loadAll(); saved('Proveedor guardado') }
  catch(e) { Swal.fire('Error',errorMessage(e),'error') }
}
async function saveCustomer() {
  try { await persist('customer','/customers', customerForm.value); cancelEdit('customer'); await loadAll(); saved('Cliente guardado') }
  catch(e) { Swal.fire('Error',errorMessage(e),'error') }
}
function addPurchaseLine() { purchaseForm.value.items.push({product_id:'',quantity:1,unit_cost:0}) }
function removePurchaseLine(index) { if(purchaseForm.value.items.length>1) purchaseForm.value.items.splice(index,1) }
async function savePurchase() {
  if(purchaseForm.value.items.some(i=>!i.product_id || Number(i.quantity)<=0)) return Swal.fire('Revisa la compra','Selecciona producto y cantidad en cada línea.','warning')
  try {
    const data = { ...purchaseForm.value, purchased_at: purchaseForm.value.purchased_at || null }
    // Al editar sin cambiar la fecha se conserva la hora original
    const original = purchases.value.find(p => p.id === editing.value.purchase)
    if (original && data.purchased_at === day(original.purchased_at)) data.purchased_at = original.purchased_at
    await persist('purchase','/purchases', data)
    cancelEdit('purchase'); await loadAll(); saved('Compra guardada: stock y costo actualizados')
  } catch(e) { Swal.fire('No se pudo guardar',errorMessage(e),'error') }
}
async function adjustStock() {
  if(!adjustForm.value.product_id) return Swal.fire('Selecciona un producto','','warning')
  try {
    if (editing.value.adjust) await api.put('/inventory/movements/'+editing.value.adjust, adjustForm.value)
    else await api.post('/inventory/products/'+adjustForm.value.product_id+'/adjust',adjustForm.value)
    cancelEdit('adjust'); await loadAll(); saved('Inventario actualizado')
  } catch(e) { Swal.fire('Error',errorMessage(e),'error') }
}
async function openCash() {
  try { await api.post('/cash/open',{opening_amount:Number(cashForm.value.opening_amount)}); closeModal(); await loadAll(); Swal.fire('Caja abierta','','success') }
  catch(e) { Swal.fire('No se pudo abrir',errorMessage(e),'error') }
}
async function addCashMovement() {
  try { await persist('cash','/cash/movements',{type:cashForm.value.type,amount:Number(cashForm.value.amount),concept:cashForm.value.concept}); cancelEdit('cash'); await loadAll(); saved('Movimiento guardado') }
  catch(e) { Swal.fire('Error',errorMessage(e),'error') }
}
async function closeCash() {
  const {value}=await Swal.fire({title:'Cerrar caja',input:'number',inputLabel:'Efectivo contado al cierre',inputAttributes:{min:0,step:'0.01'},showCancelButton:true,confirmButtonText:'Cerrar caja'})
  if(value===undefined) return
  try { await api.post('/cash/close',{closing_amount:Number(value)}); await loadAll(); Swal.fire('Caja cerrada','','success') }
  catch(e) { Swal.fire('Error',errorMessage(e),'error') }
}
async function collectCustomer(customer) {
  const {value}=await Swal.fire({title:'Registrar abono',text:customer.name+' · Deuda: '+money(customer.balance_due),input:'number',inputLabel:'Importe recibido (S/)',inputAttributes:{min:0.01,step:'0.01'},showCancelButton:true})
  if(value===undefined) return
  try { await api.post('/customers/'+customer.id+'/payments',{amount:Number(value),payment_method:'cash'}); await loadAll(); Swal.fire('Abono registrado','La deuda del cliente y los movimientos de caja fueron actualizados.','success') }
  catch(e) { Swal.fire('Error',errorMessage(e),'error') }
}
onMounted(loadAll)
</script>

<template>
  <section class="hub">
    <header class="hub-head"><div><p class="eyebrow">GESTIÓN DEL NEGOCIO</p><h2>Centro de operaciones</h2><p>Compras, inventario, clientes, caja y resultados en un solo lugar.</p></div><button class="refresh" @click="loadAll" :disabled="loading">↻ Actualizar</button></header>
    <div class="metrics" v-if="report">
      <article><small>Ventas del periodo</small><strong>{{ money(report.sales_total) }}</strong><span>{{ report.sales_count }} operaciones</span></article>
      <article><small>Compras del periodo</small><strong>{{ money(report.purchases_total) }}</strong><span>Registradas en el sistema</span></article>
      <article><small>Valor del inventario</small><strong>{{ money(report.inventory_value) }}</strong><span>Según costo promedio</span></article>
      <article><small>Stock bajo</small><strong>{{ report.low_stock }}</strong><span>Productos bajo mínimo</span></article>
      <article><small>Egresos del periodo</small><strong>{{ money(report.expenses_total) }}</strong><span>Compartidos con el módulo Egresos</span></article>
      <article><small>Capital registrado</small><strong>{{ money(report.capital_total) }}</strong><span>Movimientos del módulo Capital</span></article>
    </div>
    <label class="module-tab-select"><span>Sección</span><select v-model="active"><option v-for="tab in tabs" :key="tab.id" :value="tab.id">{{tab.label}}</option></select></label>
    <nav class="tabs"><button v-for="tab in tabs" :key="tab.id" :class="{active:active===tab.id}" @click="active=tab.id">{{ tab.label }}</button></nav>
    <div v-if="loadErrors.length" class="module-warning"><strong>Algunas consultas no pudieron cargarse:</strong><span v-for="error in loadErrors" :key="error">{{error}}</span></div>

    <div v-if="active==='purchases'" class="panel">
      <div class="panel-title"><div><h3>{{ editing.purchase ? 'Editar compra #' + editing.purchase : 'Registrar compra' }}</h3><p>Recibe mercadería y actualiza el costo promedio y el stock.</p></div></div>
      <button class="primary create-button" @click="startCreate('purchase')">+ Nueva compra</button>
      <Teleport to="body"><div v-if="modalOpen && modalKind==='purchase'" class="modal-backdrop" @click.self="cancelEdit('purchase')"><div class="modal-card"><div class="modal-head"><h3>{{editing.purchase?'Editar compra #'+editing.purchase:'Registrar compra'}}</h3><button class="modal-close" @click="cancelEdit('purchase')">×</button></div><div class="form-grid"><label>Proveedor<select v-model="purchaseForm.supplier_id"><option value="">Sin proveedor</option><option v-for="s in suppliers" :key="s.id" :value="s.id">{{s.name}}</option></select></label><label>Documento / comprobante<input v-model="purchaseForm.document_number" placeholder="Factura, boleta..."></label><label>Estado de pago<select v-model="purchaseForm.payment_status"><option value="paid">Pagada</option><option value="pending">Pendiente</option><option value="partial">Parcial</option></select></label><label>Medio de pago<select v-model="purchaseForm.payment_method"><option value="cash">Efectivo</option><option value="yape">Yape</option><option value="plin">Plin</option><option value="transfer">Transferencia</option></select></label><label>Fecha<input type="date" v-model="purchaseForm.purchased_at"></label></div>
      <div class="table-wrap"><table><thead><tr><th>Producto</th><th>Cantidad</th><th>Costo unitario</th><th>Subtotal</th><th></th></tr></thead><tbody><tr v-for="(line,i) in purchaseForm.items" :key="i"><td><select v-model="line.product_id"><option value="">Seleccionar</option><option v-for="p in products" :key="p.id" :value="p.id">{{p.name}} ({{p.unit_type==='WEIGHT'?'kg':'und'}})</option></select></td><td><input type="number" min="0.001" step="0.001" v-model.number="line.quantity"></td><td><input type="number" min="0" step="0.01" v-model.number="line.unit_cost"></td><td>{{money(line.quantity*line.unit_cost)}}</td><td><button class="remove" @click="removePurchaseLine(i)">×</button></td></tr></tbody></table></div>
      <div class="actions"><button class="secondary" @click="addPurchaseLine">+ Agregar producto</button><strong>Total: {{money(purchaseTotal)}}</strong><button v-if="editing.purchase" type="button" class="secondary" @click="cancelEdit('purchase')">Cancelar</button><button class="primary" @click="savePurchase">{{ editing.purchase ? 'Guardar cambios' : 'Guardar compra' }}</button></div></div></div></Teleport>
      <h3 class="subheading">Compras recientes</h3><div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Documento</th><th>Proveedor</th><th>Estado</th><th>Total</th><th class="act"></th></tr></thead><tbody><tr v-for="p in purchases" :key="p.id"><td>{{new Date(p.purchased_at).toLocaleDateString()}}</td><td>{{p.document_number||'—'}}</td><td>{{suppliers.find(s=>s.id==p.supplier_id)?.name||'—'}}</td><td>{{ {paid:'Pagada',pending:'Pendiente',partial:'Parcial'}[p.payment_status]||p.payment_status }}</td><td>{{money(p.total)}}</td><td class="act"><button class="secondary small" @click="editPurchase(p)">Editar</button></td></tr><tr v-if="!purchases.length"><td colspan="6" class="empty">Aún no hay compras registradas.</td></tr></tbody></table></div>
    </div>

    <div v-else-if="active==='suppliers'" class="panel">
      <div class="section-head"><div><h3>Proveedores</h3><p class="muted">Mantén los datos de tus proveedores y vincúlalos a cada compra.</p></div><button class="primary" @click="startCreate('supplier')">+ Nuevo proveedor</button></div>
      <Teleport to="body"><div v-if="modalOpen && modalKind==='supplier'" class="modal-backdrop" @click.self="cancelEdit('supplier')"><div class="modal-card"><div class="modal-head"><h3>{{editing.supplier?'Editar proveedor':'Nuevo proveedor'}}</h3><button class="modal-close" @click="cancelEdit('supplier')">×</button></div><div class="form-grid"><label>Nombre<input v-model="supplierForm.name" placeholder="Nombre o razón social"></label><label>RUC / documento<input v-model="supplierForm.document"></label><label>Teléfono<input v-model="supplierForm.phone"></label><label>Correo<input v-model="supplierForm.email" type="email"></label></div><div class="form-buttons"><button class="primary" @click="saveSupplier">{{ editing.supplier ? 'Guardar cambios' : 'Guardar proveedor' }}</button><button v-if="editing.supplier" type="button" class="secondary" @click="cancelEdit('supplier')">Cancelar</button></div></div></div></Teleport>
      <div class="table-wrap"><table><thead><tr><th>Proveedor</th><th>Documento</th><th>Teléfono</th><th>Correo</th><th class="act"></th></tr></thead><tbody><tr v-for="s in suppliers" :key="s.id"><td>{{s.name}}</td><td>{{s.document||'—'}}</td><td>{{s.phone||'—'}}</td><td>{{s.email||'—'}}</td><td class="act"><button class="secondary small" @click="editSupplier(s)">Editar</button></td></tr><tr v-if="!suppliers.length"><td colspan="5" class="empty">No hay proveedores.</td></tr></tbody></table></div>
    </div>

    <div v-else-if="active==='customers'" class="panel">
      <div class="section-head"><div><h3>Clientes y abonos</h3><p class="muted">Registra clientes habituales y conserva sus abonos.</p></div><button class="primary" @click="startCreate('customer')">+ Nuevo cliente</button></div>
      <Teleport to="body"><div v-if="modalOpen && modalKind==='customer'" class="modal-backdrop" @click.self="cancelEdit('customer')"><div class="modal-card"><div class="modal-head"><h3>{{editing.customer?'Editar cliente':'Nuevo cliente'}}</h3><button class="modal-close" @click="cancelEdit('customer')">×</button></div><div class="form-grid"><label>Nombre<input v-model="customerForm.name"></label><label>DNI / RUC<input v-model="customerForm.document"></label><label>Teléfono<input v-model="customerForm.phone"></label><label>Límite de crédito (S/)<input type="number" min="0" v-model.number="customerForm.credit_limit"></label></div><div class="form-buttons"><button class="primary" @click="saveCustomer">{{ editing.customer ? 'Guardar cambios' : 'Guardar cliente' }}</button><button v-if="editing.customer" type="button" class="secondary" @click="cancelEdit('customer')">Cancelar</button></div></div></div></Teleport>
      <div class="table-wrap"><table><thead><tr><th>Cliente</th><th>Documento</th><th>Teléfono</th><th>Límite crédito</th><th>Deuda pendiente</th><th>Abono</th><th class="act"></th></tr></thead><tbody><tr v-for="c in customers" :key="c.id"><td>{{c.name}}</td><td>{{c.document||'—'}}</td><td>{{c.phone||'—'}}</td><td>{{money(c.credit_limit)}}</td><td>{{money(c.balance_due)}}</td><td><button class="secondary small" :disabled="Number(c.balance_due)<=0" @click="collectCustomer(c)">{{Number(c.balance_due)>0?"Registrar abono":"Sin deuda"}}</button></td><td class="act"><button class="secondary small" @click="editCustomer(c)">Editar</button></td></tr><tr v-if="!customers.length"><td colspan="7" class="empty">No hay clientes.</td></tr></tbody></table></div>
    </div>

    <div v-else-if="active==='inventory'" class="panel">
      <div class="section-head"><div><h3>Movimientos de inventario</h3><p class="muted">Cada compra y ajuste queda registrado con su saldo anterior y posterior.</p></div><button class="primary" @click="startCreate('adjust')">+ Nuevo ajuste</button></div>
      <Teleport to="body"><div v-if="modalOpen && modalKind==='adjust'" class="modal-backdrop" @click.self="cancelEdit('adjust')"><div class="modal-card"><div class="modal-head"><h3>{{editing.adjust?'Editar ajuste':'Nuevo ajuste'}}</h3><button class="modal-close" @click="cancelEdit('adjust')">×</button></div><div class="form-grid"><label>Producto<select v-model="adjustForm.product_id" :disabled="!!editing.adjust"><option value="">Seleccionar</option><option v-for="p in products" :key="p.id" :value="p.id">{{p.name}} · {{p.stock}} {{p.unit_type==='WEIGHT'?'kg':'und'}}</option></select></label><label>Tipo<select v-model="adjustForm.direction"><option value="in">Entrada</option><option value="out">Salida</option></select></label><label>Cantidad<input type="number" min="0.001" step="0.001" v-model.number="adjustForm.quantity"></label><label>Motivo<input v-model="adjustForm.notes" placeholder="Merma, conteo, corrección..."></label></div><div class="form-buttons"><button class="primary" @click="adjustStock">{{ editing.adjust ? 'Guardar cambios' : 'Registrar ajuste' }}</button><button v-if="editing.adjust" type="button" class="secondary" @click="cancelEdit('adjust')">Cancelar</button></div></div></div></Teleport>
      <div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Producto</th><th>Movimiento</th><th>Cantidad</th><th>Antes</th><th>Después</th><th class="act"></th></tr></thead><tbody><tr v-for="m in movements" :key="m.id"><td>{{new Date(m.created_at).toLocaleString()}}</td><td>{{m.product_name||m.product_id}}</td><td>{{typeLabels[m.type]||m.type}}</td><td>{{m.quantity}}</td><td>{{m.stock_before}}</td><td>{{m.stock_after}}</td><td class="act"><button v-if="m.type.startsWith('adjustment_')" class="secondary small" @click="editAdjust(m)">Editar</button></td></tr><tr v-if="!movements.length"><td colspan="7" class="empty">Sin movimientos.</td></tr></tbody></table></div>
    </div>

    <div v-else-if="active==='cash'" class="panel">
      <div class="panel-title"><div><h3>Control de caja</h3><p>Registra apertura, ingresos, gastos y cierre de caja.</p></div><button v-if="cash" class="primary" @click="startCreate('cash')">+ Movimiento</button><span :class="['status',cash?'open':'closed']">{{cash?'Caja abierta':'Caja cerrada'}}</span></div>
      <template v-if="!cash"><button class="primary create-button" @click="startCreate('opening')">Abrir caja</button>
      <Teleport to="body"><div v-if="modalOpen && modalKind==='opening'" class="modal-backdrop" @click.self="closeModal"><div class="modal-card"><div class="modal-head"><h3>Apertura de caja</h3><button class="modal-close" @click="closeModal">×</button></div><div class="form-grid"><label>Monto inicial (S/)<input type="number" min="0" step="0.01" v-model.number="cashForm.opening_amount"></label></div><div class="form-buttons"><button class="secondary" @click="closeModal">Cancelar</button><button class="primary" @click="openCash">Abrir caja</button></div></div></div></Teleport></template>
      <template v-else><div class="cash-expected">Efectivo esperado: <strong>{{money(cashExpected)}}</strong><span class="opening">Inicial: {{money(cash.opening_amount)}} <button class="secondary small" @click="editOpening">Editar</button></span></div><Teleport to="body"><div v-if="modalOpen && modalKind==='cash'" class="modal-backdrop" @click.self="cancelEdit('cash')"><div class="modal-card"><div class="modal-head"><h3>{{editing.cash?'Editar movimiento':'Nuevo movimiento de caja'}}</h3><button class="modal-close" @click="cancelEdit('cash')">×</button></div><div class="form-grid"><label>Tipo<select v-model="cashForm.type"><option value="income">Ingreso</option><option value="expense">Egreso</option></select></label><label>Importe<input type="number" min="0.01" step="0.01" v-model="cashForm.amount"></label><label>Concepto<input v-model="cashForm.concept"></label><div class="align-end"><button class="primary" @click="addCashMovement">{{ editing.cash ? 'Guardar cambios' : 'Guardar movimiento' }}</button><button v-if="editing.cash" type="button" class="secondary" @click="cancelEdit('cash')">Cancelar</button></div></div></div></div></Teleport><button class="danger" @click="closeCash">Cerrar caja</button></template>
      <div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Importe</th><th class="act"></th></tr></thead><tbody><tr v-for="m in cashMovements" :key="m.id"><td>{{new Date(m.created_at).toLocaleString()}}</td><td>{{m.type==='income'?'Ingreso':'Egreso'}}</td><td>{{m.concept}}</td><td>{{money(m.amount)}}</td><td class="act"><button v-if="m.editable" class="secondary small" @click="editCash(m)">Editar</button></td></tr><tr v-if="!cashMovements.length"><td colspan="5" class="empty">Sin movimientos en la caja actual.</td></tr></tbody></table></div>
    </div>

    <div v-else class="panel">
      <h3>Resumen del negocio</h3><p class="muted">Indicadores del mes actual. No reemplazan el detalle de ventas ni el cálculo de utilidad histórica.</p>
      <div class="report-grid"><article><small>Ventas registradas</small><strong>{{money(report?.sales_total)}}</strong></article><article><small>Número de ventas</small><strong>{{report?.sales_count||0}}</strong></article><article><small>Compras registradas</small><strong>{{money(report?.purchases_total)}}</strong></article><article><small>Valor estimado de inventario</small><strong>{{money(report?.inventory_value)}}</strong></article><article><small>Egresos del periodo</small><strong>{{money(report?.expenses_total)}}</strong></article><article><small>Capital registrado</small><strong>{{money(report?.capital_total)}}</strong></article></div>
    </div>
    <p v-if="loading" class="loading">Actualizando información…</p>
  </section>
</template>

<style scoped>
.hub{padding:24px;max-width:1500px;margin:auto;color:var(--kiopos-ink,#17324b);font-family:inherit}.hub-head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:22px}.eyebrow{font-size:11px;font-weight:800;letter-spacing:1.5px;color:#0e7490}.hub h2{font-size:26px;margin:3px 0;color:var(--kiopos-navy,#0b3c5d)}.hub-head p,.muted,.panel-title p{color:#64748b;font-size:13px}.refresh,.secondary{background:#e8eef5;color:#24364b}.metrics,.report-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:20px}.metrics article,.report-grid article{background:#fff;border:1px solid #e5eaf0;border-radius:13px;padding:16px;display:flex;flex-direction:column;gap:5px}.metrics small,.report-grid small{color:#64748b}.metrics strong,.report-grid strong{font-size:22px;color:#0f172a}.metrics span{font-size:11px;color:#94a3b8}.tabs{display:flex;gap:7px;flex-wrap:wrap;padding:4px;margin-bottom:14px}.tabs button{white-space:nowrap;background:#e8eef5;color:#475569;border:1px solid #dce7ee}.tabs button.active,.primary{background:var(--kiopos-navy,#0b3c5d);color:white}.panel{font-family:inherit;background:#fff;border:1px solid #e4eaf0;border-radius:15px;padding:22px;box-shadow:0 5px 20px #0f172a08}.panel h3{font-size:18px;margin-bottom:5px}.form-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0}.form-grid label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:#475569}.form-grid input,.form-grid select,.table-wrap input,.table-wrap select{width:100%;border:1px solid #dbe3ec;border-radius:8px;padding:10px;background:#fff;color:#1e293b;min-width:90px}.table-wrap{overflow:auto;margin:18px 0}.table-wrap table{width:100%;border-collapse:collapse;min-width:600px}.table-wrap th,.table-wrap td{text-align:left;padding:11px;border-bottom:1px solid #edf1f5;font-size:12px}.table-wrap th{background:#f8fafc;color:#64748b}.actions{display:flex;align-items:center;gap:10px;justify-content:flex-end;flex-wrap:wrap}.actions strong{margin-right:auto}.subheading{margin-top:28px}.remove{background:#fee2e2;color:#b91c1c;padding:7px 11px}.small{font-size:11px;padding:8px}.empty{text-align:center;color:#94a3b8;padding:24px!important}.cash-expected{background:#e9f8fb;border:1px solid #bce8f0;color:#15516d;border-radius:10px;padding:12px 14px;margin:12px 0;font-size:13px}.cash-expected strong{font-size:18px;margin-left:8px}.status{font-size:11px;padding:6px 10px;border-radius:20px}.status.open{background:#dcfce7;color:#166534}.status.closed{background:#f1f5f9;color:#475569}.danger{background:#dc2626;color:white}.align-end{display:flex;align-items:flex-end}.loading{padding:12px;color:#64748b;font-size:12px}.module-tab-select{display:none;gap:8px;align-items:center;margin:0 0 14px;font-size:12px;font-weight:700;color:#53677a}.module-tab-select select{width:100%;padding:11px 12px;border:1px solid #d9e4ec;border-radius:9px;background:#fff;color:#17324b;font:inherit}
.module-warning{display:flex;flex-direction:column;gap:4px;margin:0 0 14px;padding:12px 14px;border:1px solid #f3d6a4;background:#fff9ec;color:#8a5a12;border-radius:10px;font-size:12px}
.form-buttons{display:flex;gap:8px;align-items:center}.align-end{gap:8px}.table-wrap .act{position:sticky;right:0;background:#fff;text-align:right;box-shadow:-6px 0 8px -8px #0f172a55}.opening{margin-left:14px;white-space:nowrap}
@media(max-width:900px){.metrics,.report-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.tabs{display:none}.module-tab-select{display:flex}}
@media(max-width:560px){.hub{padding:14px}.hub-head{align-items:flex-start}.hub h2{font-size:21px}.metrics strong,.report-grid strong{font-size:18px}.form-grid{grid-template-columns:1fr}.panel{padding:14px}.tabs button{font-size:12px;padding:9px 11px}}

.section-head{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:14px}.section-head p{margin:4px 0 0}.create-button{margin:12px 0}
.modal-backdrop{position:fixed;inset:0;z-index:3000;background:rgba(15,23,42,.58);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}.modal-card{width:min(760px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:16px;padding:22px;box-shadow:0 24px 70px #0f172a55}.modal-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px solid #e8edf3}.modal-head h3{margin:0}.modal-close{background:#edf2f7;color:#334155;font-size:24px;width:36px;height:36px;padding:0;border-radius:9px}.modal-card .form-grid{margin:18px 0}.modal-card .table-wrap{margin:14px 0}.modal-card .actions,.modal-card .form-buttons{padding-top:12px;border-top:1px solid #edf1f5}@media(max-width:600px){.modal-backdrop{padding:8px;align-items:flex-end}.modal-card{max-height:94vh;padding:15px;border-radius:16px 16px 8px 8px}.section-head{align-items:flex-start;flex-direction:column}}
</style>