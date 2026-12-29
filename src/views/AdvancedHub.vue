<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { saved, scrollToForm } from '../lib/editing'
import api from '../lib/axios'
import Swal from 'sweetalert2'

const tabs=[{id:'batches',label:'Lotes y vencimientos'},{id:'promotions',label:'Promociones'},{id:'recurring',label:'Gastos recurrentes'},{id:'orders',label:'Pedidos del catálogo'},{id:'locations',label:'Sucursales'},{id:'audit',label:'Actividad'}]
const route=useRoute()
const active=ref(route.query.tab||'batches'),loading=ref(false),products=ref([]),loadErrors=ref([])
const batches=ref([]),expiring=ref([]),promotions=ref([]),recurring=ref([]),orders=ref([]),locations=ref([]),logs=ref([])
const batchForm=ref({product_id:'',batch_number:'',quantity:1,unit_cost:0,expires_at:'',notes:''})
const promotionForm=ref({name:'',type:'percentage',value:10,product_id:'',minimum_amount:0,starts_at:'',ends_at:'',active:true})
const expenseForm=ref({description:'',category:'',amount:0,frequency:'monthly',next_due_at:''})
const locationForm=ref({name:'',address:'',phone:'',is_default:false})
const money=v=>'S/ '+Number(v||0).toFixed(2)
const message=e=>e?.response?.data?.message||e?.message||'No se pudo completar la operación.'
const load=async()=>{
 loading.value=true
 const requests=await Promise.allSettled([
  api.get('/products'),api.get('/batches'),api.get('/batches/expiring',{params:{days:30}}),
  api.get('/promotions'),api.get('/recurring-expenses'),api.get('/catalog-orders'),
  api.get('/business-locations'),api.get('/audit-logs')
 ])
 const dataAt=(index,fallback)=>requests[index].status==='fulfilled'?requests[index].value.data:fallback
 const productData=dataAt(0,{products:[]})
 products.value=Array.isArray(productData?.products)?productData.products:(Array.isArray(productData)?productData:[])
 batches.value=Array.isArray(dataAt(1,[]))?dataAt(1,[]):[]
 const expiringData=dataAt(2,{batches:[]})
 expiring.value=Array.isArray(expiringData?.batches)?expiringData.batches:[]
 promotions.value=Array.isArray(dataAt(3,[]))?dataAt(3,[]):[]
 recurring.value=Array.isArray(dataAt(4,[]))?dataAt(4,[]):[]
 orders.value=Array.isArray(dataAt(5,[]))?dataAt(5,[]):[]
 locations.value=Array.isArray(dataAt(6,[]))?dataAt(6,[]):[]
 logs.value=Array.isArray(dataAt(7,[]))?dataAt(7,[]):[]
 const names=['productos','lotes','vencimientos','promociones','gastos recurrentes','pedidos','sucursales','actividad']
 loadErrors.value=requests.map((r,i)=>r.status==='rejected'?names[i]+': '+message(r.reason):null).filter(Boolean)
 loading.value=false
}
const editing=ref({batch:null,promotion:null,expense:null,location:null})
const emptyBatch=()=>({product_id:'',batch_number:'',quantity:1,unit_cost:0,expires_at:'',notes:''})
const emptyPromotion=()=>({name:'',type:'percentage',value:10,product_id:'',minimum_amount:0,starts_at:'',ends_at:'',active:true})
const emptyExpense=()=>({description:'',category:'',amount:0,frequency:'monthly',next_due_at:''})
const emptyLocation=()=>({name:'',address:'',phone:'',is_default:false})
const day=v=>String(v||'').slice(0,10)
const dateTime=v=>String(v||'').slice(0,16).replace(' ','T')
const persist=(kind,url,data)=>editing.value[kind]?api.put(url+'/'+editing.value[kind],data):api.post(url,data)
const cancelEdit=kind=>{
 editing.value[kind]=null
 if(kind==='batch')batchForm.value=emptyBatch()
 if(kind==='promotion')promotionForm.value=emptyPromotion()
 if(kind==='expense')expenseForm.value=emptyExpense()
 if(kind==='location')locationForm.value=emptyLocation()
}
const editBatch=b=>{editing.value.batch=b.id;batchForm.value={product_id:b.product_id,batch_number:b.batch_number||'',quantity:Number(b.quantity_received),unit_cost:Number(b.unit_cost),expires_at:day(b.expires_at),notes:''};scrollToForm()}
const editPromotion=p=>{editing.value.promotion=p.id;promotionForm.value={name:p.name,type:p.type,value:Number(p.value),product_id:p.product_id||'',minimum_amount:Number(p.minimum_amount),starts_at:dateTime(p.starts_at),ends_at:dateTime(p.ends_at),active:Boolean(p.active)};scrollToForm()}
const editExpense=e=>{editing.value.expense=e.id;expenseForm.value={description:e.description,category:e.category||'',amount:Number(e.amount),frequency:e.frequency,next_due_at:day(e.next_due_at)};scrollToForm()}
const editLocation=l=>{editing.value.location=l.id;locationForm.value={name:l.name,address:l.address||'',phone:l.phone||'',is_default:Boolean(l.is_default)};scrollToForm()}
const saveBatch=async()=>{
 try{await persist('batch','/batches',{...batchForm.value,product_id:Number(batchForm.value.product_id),quantity:Number(batchForm.value.quantity),unit_cost:Number(batchForm.value.unit_cost)||0,expires_at:batchForm.value.expires_at||null});cancelEdit('batch');await load();saved('Lote guardado y stock actualizado')}
 catch(e){Swal.fire('Error',message(e),'error')}
}
const savePromotion=async()=>{
 try{const f=promotionForm.value;await persist('promotion','/promotions',{...f,product_id:f.product_id?Number(f.product_id):null,value:Number(f.value),minimum_amount:Number(f.minimum_amount),starts_at:f.starts_at||null,ends_at:f.ends_at||null});cancelEdit('promotion');await load();saved('Promoción guardada')}
 catch(e){Swal.fire('Error',message(e),'error')}
}
const togglePromotion=async p=>{try{await api.patch('/promotions/'+p.id,{active:!Boolean(p.active)});await load()}catch(e){Swal.fire('Error',message(e),'error')}}
const saveExpense=async()=>{
 try{await persist('expense','/recurring-expenses',{...expenseForm.value,amount:Number(expenseForm.value.amount)});cancelEdit('expense');await load();saved('Gasto recurrente guardado')}
 catch(e){Swal.fire('Error',message(e),'error')}
}
const orderStatusLabel=status=>({pending:'Pendiente',confirmed:'Confirmado',preparing:'Preparando',ready:'Listo',delivered:'Entregado',cancelled:'Cancelado'}[status]||status)
const escapeHtml=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll(String.fromCharCode(34),'&quot;').replaceAll("'",'&#39;')
const showOrderDetail=o=>{
 const rows=(o.items||[]).map(item=>`<tr><td>${escapeHtml(item.product_name||'Producto')}</td><td style="text-align:center">${Number(item.quantity||0)}</td><td style="text-align:right">S/ ${Number(item.unit_price||0).toFixed(2)}</td><td style="text-align:right">S/ ${Number(item.subtotal||0).toFixed(2)}</td></tr>`).join('')
 Swal.fire({title:'Detalle del pedido #'+o.id,width:700,confirmButtonText:'Cerrar',html:`
  <div style="text-align:left;font-size:13px">
   <p><b>Cliente:</b> ${escapeHtml(o.customer_name||'—')}</p>
   <p><b>Teléfono:</b> ${escapeHtml(o.customer_phone||'—')}</p>
   <p><b>Dirección:</b> ${escapeHtml(o.delivery_address||'No indicada')}</p>
   <p><b>Observaciones:</b> ${escapeHtml(o.notes||'Sin observaciones')}</p>
   <div style="overflow:auto;margin-top:14px"><table style="width:100%;border-collapse:collapse">
    <thead><tr><th style="text-align:left">Producto</th><th>Cant.</th><th style="text-align:right">Precio</th><th style="text-align:right">Subtotal</th></tr></thead>
    <tbody>${rows||'<tr><td colspan="4">No hay detalle disponible.</td></tr>'}</tbody>
   </table></div>
   <h3 style="text-align:right;margin-top:16px">Total: ${money(o.total)}</h3>
  </div>`})
}
const collectOrderPayments=async o=>{
 const total=Number(o.total||0)
 const result=await Swal.fire({
  title:'Registrar pago del pedido #'+o.id,
  width:560,
  confirmButtonText:'Registrar venta y entregar',
  cancelButtonText:'Cancelar',
  showCancelButton:true,
  focusConfirm:false,
  html:`
   <p style="text-align:left;font-size:13px">Total del pedido: <b>${money(total)}</b>. Agrega una o varias formas de pago. La suma debe coincidir con el total.</p>
   <div id="catalog-payment-rows" style="display:grid;gap:8px;text-align:left">
    <div class="catalog-payment-row" style="display:grid;grid-template-columns:1fr 120px;gap:8px">
     <select class="swal2-select catalog-payment-method" style="width:100%;margin:0"><option value="cash">Efectivo</option><option value="yape">Yape</option><option value="plin">Plin</option><option value="transfer">Transferencia</option></select>
     <input class="swal2-input catalog-payment-amount" type="number" min="0.01" step="0.01" value="${total.toFixed(2)}" style="width:100%;margin:0">
    </div>
   </div>
   <button type="button" id="catalog-add-payment" style="margin-top:10px;padding:8px 12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc">+ Agregar otra forma de pago</button>
   <p id="catalog-payment-error" style="color:#b91c1c;font-size:12px;margin-top:8px"></p>`,
  didOpen:()=>{
   const container=document.getElementById('catalog-payment-rows')
   document.getElementById('catalog-add-payment').addEventListener('click',()=>{
    const row=document.createElement('div')
    row.className='catalog-payment-row'
    row.style='display:grid;grid-template-columns:1fr 120px;gap:8px'
    row.innerHTML='<select class="swal2-select catalog-payment-method" style="width:100%;margin:0"><option value="cash">Efectivo</option><option value="yape">Yape</option><option value="plin">Plin</option><option value="transfer">Transferencia</option></select><input class="swal2-input catalog-payment-amount" type="number" min="0.01" step="0.01" placeholder="Importe" style="width:100%;margin:0">'
    container.appendChild(row)
   })
  },
  preConfirm:()=>{
   const rows=[...document.querySelectorAll('#catalog-payment-rows .catalog-payment-row')]
   const payments=rows.map(row=>({payment_method:row.querySelector('.catalog-payment-method').value,amount:Number(row.querySelector('.catalog-payment-amount').value)}))
   const sum=Math.round(payments.reduce((n,p)=>n+p.amount,0)*100)/100
   if(payments.some(p=>!Number.isFinite(p.amount)||p.amount<=0)){Swal.showValidationMessage('Ingresa un importe válido en cada forma de pago.');return false}
   if(Math.abs(sum-total)>0.01){Swal.showValidationMessage('Los pagos deben sumar exactamente '+money(total)+'.');return false}
   return payments
  }
 })
 if(!result.isConfirmed)return
 try{
  await api.post('/catalog-orders/'+o.id+'/register-sale',{payments:result.value})
  await load()
  Swal.fire('Venta registrada','El pedido quedó entregado y aparece en el módulo Ventas.','success')
 }catch(e){Swal.fire('No se pudo registrar la venta',message(e),'error')}
}
const setOrderStatus=async(o,status)=>{
 if(status==='delivered'){await collectOrderPayments(o);return}
 try{await api.patch('/catalog-orders/'+o.id,{status});await load();Swal.fire('Pedido actualizado','','success')}
 catch(e){Swal.fire('No se pudo cambiar el pedido',message(e),'warning')}
}
const saveLocation=async()=>{
 try{await persist('location','/business-locations',locationForm.value);cancelEdit('location');await load();saved('Sucursal guardada')}
 catch(e){Swal.fire('Error',message(e),'error')}
}
const formatDate=v=>v?new Date(String(v).length===10?v+'T00:00:00':v).toLocaleDateString('es-PE'):'—'
const dueClass=d=>{const n=new Date(d+'T00:00:00'),now=new Date();return n<now?'expired':'soon'}
const selectedProduct=computed(()=>products.value.find(p=>String(p.id)===String(batchForm.value.product_id)))
watch(()=>route.query.tab,tab=>{active.value=tab||'batches'})
onMounted(load)
</script>

<template>
<section class="advanced-page">
 <header class="advanced-head"><div><span class="kicker">CRECIMIENTO DEL NEGOCIO</span><h1>Administración avanzada</h1><p>Controla vencimientos, ofertas, pedidos y operación de tu tienda desde un solo lugar.</p></div><button class="refresh-btn" :disabled="loading" @click="load">↻ Actualizar</button></header>
 <div class="advanced-kpis"><article><small>Lotes registrados</small><strong>{{batches.length}}</strong></article><article><small>Por vencer en 30 días</small><strong>{{expiring.length}}</strong></article><article><small>Pedidos por atender</small><strong>{{orders.filter(o=>['pending','confirmed','preparing'].includes(o.status)).length}}</strong></article><article><small>Promociones activas</small><strong>{{promotions.filter(p=>Boolean(p.active)).length}}</strong></article></div>
 <label class="module-tab-select"><span>Sección</span><select v-model="active"><option v-for="t in tabs" :key="t.id" :value="t.id">{{t.label}}</option></select></label>
 <nav class="advanced-tabs"><button v-for="t in tabs" :key="t.id" :class="{active:active===t.id}" @click="active=t.id">{{t.label}}</button></nav>
 <div v-if="loadErrors.length" class="module-warning"><strong>Algunas consultas no pudieron cargarse:</strong><span v-for="error in loadErrors" :key="error">{{error}}</span></div>
 <div v-if="active==='batches'" class="advanced-panel">
  <div class="panel-heading"><div><h2>Control de lotes y vencimientos</h2><p>Registra lotes para identificar mercadería próxima a vencer y reducir pérdidas.</p></div></div>
  <div class="advanced-form"><label>Producto<select v-model="batchForm.product_id" :disabled="!!editing.batch"><option value="">Seleccionar producto</option><option v-for="p in products" :key="p.id" :value="p.id">{{p.name}} · {{p.unit_type==='WEIGHT'?'kg':'und'}}</option></select></label><label>N.º de lote<input v-model="batchForm.batch_number" placeholder="Opcional"></label><label>Cantidad recibida<input type="number" min="0.001" step="0.001" v-model.number="batchForm.quantity"></label><label>Costo unitario<input type="number" min="0" step="0.01" v-model.number="batchForm.unit_cost"></label><label>Fecha de vencimiento<input type="date" v-model="batchForm.expires_at"></label><label>Observación<input v-model="batchForm.notes" placeholder="Marca, proveedor..."></label></div>
  <div class="form-actions"><span v-if="selectedProduct" class="hint">Stock actual: {{selectedProduct.stock}} {{selectedProduct.unit_type==='WEIGHT'?'kg':'und'}}</span><div class="form-buttons"><button v-if="editing.batch" type="button" class="small-btn" @click="cancelEdit('batch')">Cancelar</button><button class="primary-btn" @click="saveBatch">{{ editing.batch ? 'Guardar cambios' : 'Registrar lote y sumar stock' }}</button></div></div>
  <h3 class="subhead">Alertas de vencimiento (30 días)</h3><div class="data-table"><table><thead><tr><th>Producto</th><th>Lote</th><th>Disponible</th><th>Vence</th><th>Estado</th></tr></thead><tbody><tr v-for="b in expiring" :key="b.id"><td>{{b.product_name}}</td><td>{{b.batch_number||'—'}}</td><td>{{b.quantity_remaining}} {{b.unit_type==='WEIGHT'?'kg':'und'}}</td><td>{{formatDate(b.expires_at)}}</td><td><span :class="['pill',dueClass(b.expires_at)]">{{dueClass(b.expires_at)==='expired'?'Vencido':'Próximo'}}</span></td></tr><tr v-if="!expiring.length"><td colspan="5" class="empty-cell">No hay lotes próximos a vencer registrados.</td></tr></tbody></table></div>
  <h3 class="subhead">Todos los lotes</h3><div class="data-table"><table><thead><tr><th>Producto</th><th>Lote</th><th>Recibido</th><th>Disponible</th><th>Vencimiento</th><th class="act"></th></tr></thead><tbody><tr v-for="b in batches" :key="b.id"><td>{{b.product_name}}</td><td>{{b.batch_number||'—'}}</td><td>{{b.quantity_received}}</td><td>{{b.quantity_remaining}}</td><td>{{formatDate(b.expires_at)}}</td><td class="act"><button class="small-btn" @click="editBatch(b)">Editar</button></td></tr><tr v-if="!batches.length"><td colspan="6" class="empty-cell">Aún no hay lotes.</td></tr></tbody></table></div>
 </div>
 <div v-else-if="active==='promotions'" class="advanced-panel"><h2>Promociones y ofertas</h2><p class="panel-copy">Crea campañas por porcentaje o importe fijo. La administración queda registrada para su aplicación en el POS.</p><div class="advanced-form"><label>Nombre<input v-model="promotionForm.name" placeholder="Ej. Oferta de fin de semana"></label><label>Tipo<select v-model="promotionForm.type"><option value="percentage">Porcentaje (%)</option><option value="fixed">Descuento fijo (S/)</option></select></label><label>Valor<input type="number" min="0.01" step="0.01" v-model.number="promotionForm.value"></label><label>Producto<select v-model="promotionForm.product_id"><option value="">Toda la tienda</option><option v-for="p in products" :key="p.id" :value="p.id">{{p.name}}</option></select></label><label>Compra mínima (S/)<input type="number" min="0" v-model.number="promotionForm.minimum_amount"></label><label>Desde<input type="datetime-local" v-model="promotionForm.starts_at"></label><label>Hasta<input type="datetime-local" v-model="promotionForm.ends_at"></label></div><div class="form-actions"><div class="form-buttons"><button v-if="editing.promotion" type="button" class="small-btn" @click="cancelEdit('promotion')">Cancelar</button><button class="primary-btn" @click="savePromotion">{{ editing.promotion ? 'Guardar cambios' : 'Crear promoción' }}</button></div></div><div class="data-table"><table><thead><tr><th>Promoción</th><th>Descuento</th><th>Producto</th><th>Vigencia</th><th>Estado</th><th class="act"></th></tr></thead><tbody><tr v-for="p in promotions" :key="p.id"><td>{{p.name}}</td><td>{{p.type==='percentage'?p.value+'%':money(p.value)}}</td><td>{{products.find(x=>String(x.id)===String(p.product_id))?.name||'Toda la tienda'}}</td><td>{{formatDate(p.starts_at)}} – {{formatDate(p.ends_at)}}</td><td><span :class="['pill',Boolean(p.active)?'active':'inactive']">{{Boolean(p.active)?'Activa':'Pausada'}}</span></td><td class="act"><button class="small-btn" @click="editPromotion(p)">Editar</button> <button class="small-btn" @click="togglePromotion(p)">{{Boolean(p.active)?'Pausar':'Activar'}}</button></td></tr><tr v-if="!promotions.length"><td colspan="6" class="empty-cell">No hay promociones creadas.</td></tr></tbody></table></div></div>
 <div v-else-if="active==='recurring'" class="advanced-panel"><h2>Gastos recurrentes</h2><p class="panel-copy">Registra alquiler, internet, servicios y otros pagos que debes recordar cada periodo.</p><div class="advanced-form"><label>Concepto<input v-model="expenseForm.description" placeholder="Ej. Alquiler del local"></label><label>Categoría<input v-model="expenseForm.category" placeholder="Local, servicios..."></label><label>Importe (S/)<input type="number" min="0.01" step="0.01" v-model.number="expenseForm.amount"></label><label>Frecuencia<select v-model="expenseForm.frequency"><option value="weekly">Semanal</option><option value="monthly">Mensual</option><option value="yearly">Anual</option></select></label><label>Próximo vencimiento<input type="date" v-model="expenseForm.next_due_at"></label></div><div class="form-actions"><div class="form-buttons"><button v-if="editing.expense" type="button" class="small-btn" @click="cancelEdit('expense')">Cancelar</button><button class="primary-btn" @click="saveExpense">{{ editing.expense ? 'Guardar cambios' : 'Guardar gasto recurrente' }}</button></div></div><div class="data-table"><table><thead><tr><th>Concepto</th><th>Categoría</th><th>Importe</th><th>Frecuencia</th><th>Próximo pago</th><th class="act"></th></tr></thead><tbody><tr v-for="e in recurring" :key="e.id"><td>{{e.description}}</td><td>{{e.category||'—'}}</td><td>{{money(e.amount)}}</td><td>{{ {weekly:'Semanal',monthly:'Mensual',yearly:'Anual'}[e.frequency] }}</td><td>{{formatDate(e.next_due_at)}}</td><td class="act"><button class="small-btn" @click="editExpense(e)">Editar</button></td></tr><tr v-if="!recurring.length"><td colspan="6" class="empty-cell">No hay gastos recurrentes.</td></tr></tbody></table></div></div>
 <div v-else-if="active==='orders'" class="advanced-panel"><h2>Pedidos del catálogo</h2><p class="panel-copy">Revisa pedidos recibidos por tu catálogo. El inventario no se descuenta hasta que confirmes el pedido.</p><div class="data-table orders-table"><table><thead><tr><th>Pedido</th><th>Cliente</th><th>Teléfono</th><th>Total</th><th>Fecha</th><th>Estado</th><th>Acción</th></tr></thead><tbody><tr v-for="o in orders" :key="o.id"><td data-label="Pedido" class="o-id">#{{o.id}}</td><td data-label="Cliente" class="o-client">{{o.customer_name}}</td><td data-label="Teléfono">{{o.customer_phone||'—'}}</td><td data-label="Total" class="o-total">{{money(o.total)}}</td><td data-label="Fecha">{{new Date(o.created_at).toLocaleString('es-PE')}}</td><td data-label="Estado"><span class="pill">{{orderStatusLabel(o.status)}}</span></td><td class="act o-actions"><button class="small-btn" type="button" @click="showOrderDetail(o)">Detalle</button> <span v-if="o.sale_id" class="pill active">Venta #{{o.sale_id}}</span><button v-else-if="o.status==='delivered'" class="small-btn" type="button" @click="collectOrderPayments(o)">Registrar venta</button><select v-else class="status-select" :value="o.status" :disabled="o.status==='cancelled'" @change="setOrderStatus(o,$event.target.value)"><option value="pending">Pendiente</option><option value="confirmed">Confirmado</option><option value="preparing">Preparando</option><option value="ready">Listo</option><option value="delivered">Entregar y registrar venta</option><option value="cancelled">Cancelado</option></select></td></tr><tr v-if="!orders.length"><td colspan="7" class="empty-cell">Todavía no recibiste pedidos del catálogo.</td></tr></tbody></table></div></div>
 <div v-else-if="active==='locations'" class="advanced-panel"><h2>Sucursales y puntos de venta</h2><p class="panel-copy">Prepara el registro de locales para organizar la operación de tu negocio.</p><div class="advanced-form"><label>Nombre del local<input v-model="locationForm.name" placeholder="Ej. Tienda principal"></label><label>Dirección<input v-model="locationForm.address"></label><label>Teléfono<input v-model="locationForm.phone"></label><label class="check-label"><input type="checkbox" v-model="locationForm.is_default"> Establecer como principal</label></div><div class="form-actions"><div class="form-buttons"><button v-if="editing.location" type="button" class="small-btn" @click="cancelEdit('location')">Cancelar</button><button class="primary-btn" @click="saveLocation">{{ editing.location ? 'Guardar cambios' : 'Registrar local' }}</button></div></div><div class="data-table"><table><thead><tr><th>Local</th><th>Dirección</th><th>Teléfono</th><th>Tipo</th><th class="act"></th></tr></thead><tbody><tr v-for="l in locations" :key="l.id"><td>{{l.name}}</td><td>{{l.address||'—'}}</td><td>{{l.phone||'—'}}</td><td>{{Boolean(l.is_default)?'Principal':'Sucursal'}}</td><td class="act"><button class="small-btn" @click="editLocation(l)">Editar</button></td></tr><tr v-if="!locations.length"><td colspan="5" class="empty-cell">Aún no hay locales registrados.</td></tr></tbody></table></div></div>
 <div v-else class="advanced-panel"><h2>Registro de actividad</h2><p class="panel-copy">Consulta operaciones recientes registradas por el sistema.</p><div class="data-table"><table><thead><tr><th>Fecha</th><th>Acción</th><th>Registro</th><th>Detalle</th></tr></thead><tbody><tr v-for="a in logs" :key="a.id"><td>{{new Date(a.created_at).toLocaleString('es-PE')}}</td><td>{{a.action}}</td><td>{{a.entity_type}} #{{a.entity_id||'—'}}</td><td>{{a.metadata||'—'}}</td></tr><tr v-if="!logs.length"><td colspan="4" class="empty-cell">No hay actividad registrada todavía.</td></tr></tbody></table></div></div>
 <p v-if="loading" class="loading-note">Actualizando información…</p>
</section>
</template>

<style scoped>
.advanced-page{max-width:1500px;margin:0 auto;padding:26px;color:var(--kiopos-ink,#17324b);font-family:inherit}.advanced-head{display:flex;justify-content:space-between;gap:18px;align-items:center;margin-bottom:22px}.kicker{font-size:11px;font-weight:800;letter-spacing:1.4px;color:#168eae}.advanced-head h1{font-size:27px;margin:5px 0;color:var(--kiopos-navy,#0b3c5d)}.advanced-head p,.panel-copy,.panel-heading p{color:#718096;font-size:13px}.refresh-btn,.small-btn{background:#e8f3f8;color:#15516d}.advanced-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}.advanced-kpis article{background:#fff;border:1px solid #e3edf2;border-radius:15px;padding:16px;display:flex;flex-direction:column;gap:5px}.advanced-kpis small{color:#718096}.advanced-kpis strong{font-size:25px;color:#12365b}.advanced-tabs{display:flex;gap:7px;flex-wrap:wrap;padding:4px;margin-bottom:14px}.advanced-tabs button{white-space:nowrap;background:#eaf1f6;color:#496175;font-size:13px;border:1px solid #dce7ee}.advanced-tabs button.active,.primary-btn{background:var(--kiopos-navy,#0b3c5d);color:#fff}.advanced-panel{font-family:inherit;background:#fff;border:1px solid #e2ebf0;border-radius:17px;padding:22px;box-shadow:0 8px 28px rgba(17,52,79,.05)}.advanced-panel h2{font-size:19px;color:#12365b;margin-bottom:5px}.advanced-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:20px 0}.advanced-form label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:#53677a}.advanced-form input,.advanced-form select,.status-select{width:100%;min-width:0;padding:10px 11px;border:1px solid #d9e4ec;border-radius:9px;background:#fff;color:#17324b;font:inherit}.advanced-form input:focus,.advanced-form select:focus{outline:0;border-color:#29b6e8;box-shadow:0 0 0 3px rgba(41,182,232,.14)}.advanced-form .check-label{flex-direction:row;align-items:center;align-self:end;padding:10px}.form-actions{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.primary-btn{font-weight:700}.hint{font-size:12px;color:#64748b}.subhead{font-size:15px;margin:26px 0 8px;color:#173b5c}.data-table{overflow:auto;margin:14px 0}.data-table table{width:100%;min-width:680px;border-collapse:collapse}.data-table th,.data-table td{padding:12px 11px;border-bottom:1px solid #edf2f6;text-align:left;font-size:12px}.data-table th{background:#f6fafc;color:#65798b;font-weight:800}.empty-cell{text-align:center!important;color:#93a4b3;padding:26px!important}.pill{display:inline-block;padding:5px 9px;border-radius:30px;background:#eaf1f6;color:#4a6174;font-size:11px;font-weight:700}.pill.expired{background:#fee2e2;color:#b91c1c}.pill.soon{background:#fff2d9;color:#a16207}.pill.active{background:#dcfce7;color:#166534}.pill.inactive{background:#f1f5f9;color:#64748b}.loading-note{padding:12px;color:#64748b;font-size:12px}.module-tab-select{display:none;gap:8px;align-items:center;margin:0 0 14px;font-size:12px;font-weight:700;color:#53677a}.module-tab-select select{width:100%;padding:11px 12px;border:1px solid #d9e4ec;border-radius:9px;background:#fff;color:#17324b;font:inherit}
.module-warning{display:flex;flex-direction:column;gap:4px;margin:0 0 14px;padding:12px 14px;border:1px solid #f3d6a4;background:#fff9ec;color:#8a5a12;border-radius:10px;font-size:12px}
.form-buttons{display:flex;gap:8px;align-items:center;margin-left:auto}.data-table .act{position:sticky;right:0;background:#fff;text-align:right;white-space:nowrap;box-shadow:-6px 0 8px -8px #0f172a55}
@media(max-width:900px){.advanced-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.advanced-form{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.advanced-tabs{display:none}.module-tab-select{display:flex}}
@media(max-width:560px){.advanced-page{padding:14px}.advanced-head{align-items:flex-start}.advanced-head h1{font-size:22px}.advanced-form{grid-template-columns:1fr}.advanced-panel{padding:14px}.advanced-kpis strong{font-size:21px}}
/* Pedidos del catálogo: en pantallas angostas cada pedido es una tarjeta (sin columnas tapadas) */
.orders-table{max-height:min(68vh,620px);overflow-y:auto;overflow-x:auto;overscroll-behavior:contain;scrollbar-gutter:stable}
.orders-table::-webkit-scrollbar{width:9px;height:9px}
.orders-table::-webkit-scrollbar-thumb{background:#b8c9d6;border-radius:20px}
.orders-table::-webkit-scrollbar-track{background:#f1f5f9;border-radius:20px}
.orders-table thead th{position:sticky;top:0;z-index:2;background:#f6fafc}
.orders-table .o-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end}
.orders-table .status-select{max-width:100%}
@media(max-width:900px){
.orders-table{max-height:68vh;overflow-y:auto;overflow-x:hidden}
.orders-table table{min-width:0;display:block}
.orders-table thead{display:none}
.orders-table tbody{display:flex;flex-direction:column;gap:12px}
.orders-table tbody tr{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;background:#fff;border:1px solid #e3eaf2;border-left:4px solid #29b6e8;border-radius:14px;padding:14px;box-shadow:0 3px 10px rgba(15,23,42,.06)}
.orders-table tbody tr:hover{background:#fff}
.orders-table td{display:block;padding:0;border:0;min-width:0;overflow-wrap:anywhere;font-size:13.5px}
.orders-table td[data-label]::before{content:attr(data-label);display:block;font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a8ea1;margin-bottom:2px}
.orders-table .o-id{font-weight:800;color:#0b3c5d}
.orders-table .o-total{font-weight:800;color:#0b3c5d;font-size:16px}
.orders-table td.act{position:static;box-shadow:none;background:transparent;grid-column:1/-1;white-space:normal;border-top:1px solid #edf1f5;padding-top:10px;text-align:left}
.orders-table .o-actions{justify-content:stretch}
.orders-table .o-actions>*{flex:1 1 140px;min-height:40px;text-align:center}
.orders-table tr:has(td[colspan]){display:block;text-align:center}
}
</style>