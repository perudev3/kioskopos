<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../lib/axios'
const today = new Date()
const localDate = date => { const d = new Date(date.getTime() - date.getTimezoneOffset()*60000); return d.toISOString().slice(0,10) }
const to = ref(localDate(today))
const from = ref(localDate(new Date(today.getFullYear(),today.getMonth(),1)))
const rows = ref([]), loading = ref(false), error = ref(''), mode = ref('quantity')
const money = value => 'S/ ' + Number(value||0).toFixed(2)
const sortedRows = computed(() => [...rows.value].sort((a,b) => Number(mode.value==='quantity'?b.quantity_sold-a.quantity_sold:b.revenue-a.revenue)))
const maxValue = computed(() => Math.max(1,...rows.value.map(p=>Number(mode.value==='quantity'?p.quantity_sold:p.revenue))))
async function load(){
 if(!from.value||!to.value||from.value>to.value){error.value='Selecciona un rango de fechas válido.';return}
 loading.value=true;error.value=''
 try{const {data}=await api.get('/reports/top-products',{params:{from:from.value,to:to.value,limit:50}});rows.value=Array.isArray(data?.products)?data.products:[]}
 catch(e){error.value=e?.response?.data?.message||'No se pudo cargar el ranking de productos.';rows.value=[]}
 finally{loading.value=false}
}
function preset(days){const end=new Date(),start=new Date();start.setDate(end.getDate()-days+1);from.value=localDate(start);to.value=localDate(end);load()}
onMounted(load)
</script>
<template>
<section class="top-products">
<header class="heading"><div><p class="eyebrow">ANÁLISIS DE VENTAS</p><h2>Productos más vendidos</h2><p>Identifica qué productos tienen mayor movimiento e ingresos.</p></div><button class="refresh" @click="load" :disabled="loading">↻ Actualizar</button></header>
<section class="filters"><div class="presets"><button @click="preset(1)">Hoy</button><button @click="preset(7)">Últimos 7 días</button><button @click="preset(30)">Últimos 30 días</button></div><label>Desde<input type="date" v-model="from"></label><label>Hasta<input type="date" v-model="to"></label><button class="primary" @click="load" :disabled="loading">Aplicar filtros</button></section>
<div class="switcher"><button :class="{active:mode==='quantity'}" @click="mode='quantity'">Por unidades vendidas</button><button :class="{active:mode==='revenue'}" @click="mode='revenue'">Por ingresos</button></div>
<p v-if="error" class="error">{{error}}</p><div v-if="loading" class="empty">Cargando estadísticas…</div><div v-else-if="!rows.length" class="empty">No hay ventas registradas en el periodo seleccionado.</div>
<div v-else class="ranking"><article v-for="(product,index) in sortedRows" :key="product.product_id" class="product-row"><div class="rank">{{index+1}}</div><div class="details"><strong>{{product.name}}</strong><span>{{Number(product.quantity_sold).toLocaleString('es-PE')}} {{product.unit_type==='WEIGHT'?'kg':'unidades'}} · {{product.sale_count}} ventas</span><div class="bar"><i :style="{width:(Number(mode==='quantity'?product.quantity_sold:product.revenue)/maxValue*100)+'%'}"></i></div></div><strong class="value">{{mode==='quantity'?Number(product.quantity_sold).toLocaleString('es-PE')+' '+(product.unit_type==='WEIGHT'?'kg':'und'):money(product.revenue)}}</strong></article></div>
</section>
</template>
<style scoped>
.top-products{max-width:1200px;margin:auto;padding:24px;color:#17324b}.heading{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:20px}.eyebrow{font-size:11px;font-weight:800;letter-spacing:1.4px;color:#0e7490}.heading h2{font-size:25px;margin:4px 0;color:#0b3c5d}.heading p:last-child{font-size:13px;color:#64748b}.filters{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;background:#fff;border:1px solid #e5eaf0;border-radius:14px;padding:16px;margin-bottom:14px}.filters label{display:flex;flex-direction:column;gap:5px;color:#475569;font-size:12px;font-weight:700}.filters input{border:1px solid #dbe3ec;border-radius:8px;padding:10px;color:#17324b}.presets{display:flex;gap:6px;flex-wrap:wrap;margin-right:auto}.presets button,.switcher button,.refresh{background:#e8eef5;color:#24364b}.primary{background:#0b3c5d;color:white}.switcher{display:flex;gap:8px;margin:16px 0}.switcher button{background:#e8eef5;color:#475569}.switcher button.active{background:#0b3c5d;color:#fff}.ranking{background:#fff;border:1px solid #e5eaf0;border-radius:14px;overflow:hidden}.product-row{display:flex;align-items:center;gap:14px;padding:15px 18px;border-bottom:1px solid #edf1f5}.product-row:last-child{border-bottom:0}.rank{width:30px;height:30px;display:grid;place-items:center;border-radius:9px;background:#eaf3f8;color:#0b3c5d;font-weight:800}.details{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}.details span{font-size:12px;color:#64748b}.bar{height:6px;background:#edf2f7;border-radius:9px;overflow:hidden;margin-top:4px}.bar i{display:block;height:100%;background:#1596b4;border-radius:9px}.value{white-space:nowrap;color:#0b3c5d;font-size:13px}.empty,.error{padding:24px;color:#64748b;background:#fff;border-radius:12px}.error{color:#b91c1c;background:#fef2f2}@media(max-width:650px){.top-products{padding:14px}.heading{flex-direction:column}.filters{align-items:stretch}.filters label{width:100%}.filters input{width:100%;box-sizing:border-box}.product-row{padding:12px;gap:9px}.value{font-size:12px}}
</style>