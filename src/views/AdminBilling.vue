<script setup>
import {onMounted,ref,computed} from 'vue'
import api from '../lib/axios'
import Swal from 'sweetalert2'
const users=ref([]),plans=ref([]),externalUsers=ref([]),loading=ref(true),selected=ref(null),saving=ref(false)
const f=ref({enabled:false,external_user_id:'',company_token:'',plan_id:'',starts_at:'',ends_at:''})
const planForm=ref({id:null,name:'',slug:'',description:'',monthly_documents_limit:100,price:0,currency:'PEN',active:true})
const savingPlan=ref(false)
const active=computed(()=>users.value.filter(x=>x.billing_enabled).length)
const load=async()=>{loading.value=true;try{const r=await Promise.all([api.get('/users'),api.get('/billing/plans'),api.get('/billing/external-users')]);users.value=r[0].data.users||[];const d=r[1].data?.data??r[1].data;plans.value=Array.isArray(d)?d:[];const eu=r[2].data?.data??r[2].data;externalUsers.value=Array.isArray(eu)?eu:[]}catch(e){Swal.fire('Error',e.response?.data?.message||'No se pudo cargar planes. Revisa FACTURACION_API_URL y FACTURACION_ADMIN_TOKEN.','error')}finally{loading.value=false}}
const resetPlan=()=>{planForm.value={id:null,name:'',slug:'',description:'',monthly_documents_limit:100,price:0,currency:'PEN',active:true}}
const editPlan=p=>{planForm.value={id:p.id,name:p.name,slug:p.slug,description:p.description||'',monthly_documents_limit:p.monthly_documents_limit??'',price:p.price||0,currency:p.currency||'PEN',active:!!p.active}}
const savePlan=async()=>{if(!planForm.value.name.trim()||!planForm.value.slug.trim()){Swal.fire('Datos requeridos','Indica nombre y código del plan.','warning');return}savingPlan.value=true;try{const data={...planForm.value,monthly_documents_limit:planForm.value.monthly_documents_limit===''?null:Number(planForm.value.monthly_documents_limit),price:Number(planForm.value.price)};if(data.id){await api.put('/billing/plans/'+data.id,data)}else{delete data.id;await api.post('/billing/plans',data)}resetPlan();await load();Swal.fire('Plan guardado','El plan se actualizó en FISCORA.','success')}catch(e){Swal.fire('Error',e.response?.data?.message||'No se pudo guardar el plan.','error')}finally{savingPlan.value=false}}
const togglePlan=async p=>{try{await api.put('/billing/plans/'+p.id,{active:!p.active});await load()}catch(e){Swal.fire('Error',e.response?.data?.message||'No se pudo cambiar el estado.','error')}}
const edit=u=>{selected.value=u;f.value={enabled:!!u.billing_enabled,external_user_id:u.billing_external_user_id||'',company_token:'',plan_id:'',starts_at:'',ends_at:''}}
const save=async()=>{if(f.value.enabled&&(!f.value.external_user_id||!f.value.plan_id||(!f.value.company_token&&(!selected.value.billing_token_configured||String(selected.value.billing_external_user_id)!==String(f.value.external_user_id))))){Swal.fire('Faltan datos','Indica usuario externo, token de empresa y plan.','warning');return}saving.value=true;try{await api.put('/users/'+selected.value.id+'/billing',{...f.value,external_user_id:f.value.external_user_id?Number(f.value.external_user_id):null,plan_id:f.value.plan_id?Number(f.value.plan_id):null});selected.value=null;await load();Swal.fire('Guardado','Acceso de facturación actualizado.','success')}catch(e){Swal.fire('Error',e.response?.data?.message||'No se pudo guardar.','error')}finally{saving.value=false}}
onMounted(load)
</script>
<template>
  <main class="admin">
    <header class="hero">
      <div class="hero-text">
        <small>ADMINISTRACIÓN KIOPOS</small>
        <h1>Planes y facturación</h1>
        <p>Controla qué negocios pueden emitir comprobantes electrónicos.</p>
      </div>
      <button class="hero-btn" @click="load">↻ Actualizar</button>
    </header>

    <section class="stats">
      <article class="s-users"><b>{{users.length}}</b><span>Usuarios</span></article>
      <article class="s-active"><b>{{active}}</b><span>Con facturación</span></article>
      <article class="s-plans"><b>{{plans.length}}</b><span>Planes disponibles</span></article>
    </section>

    <section class="card plans">
      <div class="plans-head">
        <h2>Planes de facturación</h2>
        <span>Los límites se aplican en la API FISCORA.</span>
      </div>
      <div class="plan-form">
        <label>Nombre<input v-model="planForm.name" placeholder="KioPOS Facturación"/></label>
        <label>Código<input v-model="planForm.slug" placeholder="kiopos-facturacion"/></label>
        <label>Comprobantes / mes<input v-model="planForm.monthly_documents_limit" type="number" min="1" placeholder="Sin límite"/></label>
        <label>Precio mensual<input v-model="planForm.price" type="number" min="0" step="0.01"/></label>
        <div class="plan-form-actions">
          <button class="save" :disabled="savingPlan" @click="savePlan">{{savingPlan?'Guardando…':planForm.id?'Actualizar plan':'Crear plan'}}</button>
          <button v-if="planForm.id" class="cancel" @click="resetPlan">Cancelar edición</button>
        </div>
      </div>
      <div v-for="p in plans" :key="p.id" class="plan-row">
        <div class="plan-info">
          <b>{{p.name}}</b>
          <small>{{p.slug}} · {{p.monthly_documents_limit??'Sin límite'}} comprobantes/mes · {{p.currency}} {{p.price}}</small>
        </div>
        <span class="pill" :class="p.active?'on':'off'">{{p.active?'Activo':'Inactivo'}}</span>
        <button @click="editPlan(p)">Editar</button>
        <button @click="togglePlan(p)">{{p.active?'Desactivar':'Activar'}}</button>
      </div>
    </section>

    <section class="card">
      <h2>Usuarios KioPOS</h2>
      <p class="note">El token de empresa se cifra en el backend y nunca se devuelve al navegador. Las cuotas y vencimientos se verifican en la API de facturación.</p>
      <p v-if="loading" class="note">Cargando…</p>
      <div v-for="u in users" :key="u.id" class="user">
        <div class="user-id">
          <i class="avatar">{{ (u.name || u.email || '?')[0].toUpperCase() }}</i>
          <div class="user-txt"><b>{{u.name||u.email}}</b><small>{{u.email}}</small></div>
        </div>
        <div class="user-state">
          <strong class="pill" :class="u.billing_enabled?'on':'off'">{{u.billing_enabled?'Habilitada':'No incluida'}}</strong>
          <small>{{u.billing_plan_name||'Sin plan asignado'}}</small>
        </div>
        <button @click="edit(u)">Configurar</button>
      </div>
    </section>

    <div v-if="selected" class="overlay" @click.self="selected=null">
      <section class="modal">
        <button class="close" @click="selected=null">×</button>
        <h2>{{selected.name||selected.email}}</h2>
        <label class="check"><input v-model="f.enabled" type="checkbox"/> Habilitar facturación electrónica</label>
        <label>Cuenta de usuario FISCORA
          <select v-model="f.external_user_id">
            <option value="">Selecciona la cuenta del cliente</option>
            <option v-for="x in externalUsers" :key="x.id" :value="String(x.id)">{{x.name}} · {{x.email}} (ID {{x.id}})</option>
          </select>
        </label>
        <label>Plan
          <select v-model="f.plan_id">
            <option value="">Seleccionar</option>
            <option v-for="p in plans" :key="p.id" :value="String(p.id)">{{p.name}} · {{p.monthly_documents_limit??'Sin límite'}}/mes</option>
          </select>
        </label>
        <label>Token de empresa<textarea v-model="f.company_token" rows="3" placeholder="Token emitido desde el panel FISCORA"/></label>
        <small>{{selected.billing_token_configured?'Ya hay un token seguro guardado; déjalo vacío para conservarlo.':'No hay token guardado: pega el token de integración de la empresa.'}}</small>
        <div class="dates">
          <label>Inicio<input v-model="f.starts_at" type="date"/></label>
          <label>Vencimiento<input v-model="f.ends_at" type="date"/></label>
        </div>
        <footer>
          <button class="cancel" @click="selected=null">Cancelar</button>
          <button class="save" :disabled="saving" @click="save">{{saving?'Guardando…':'Guardar'}}</button>
        </footer>
      </section>
    </div>
  </main>
</template>
<style scoped>
.admin{max-width:1080px;margin:0 auto;padding:24px;color:#172033;font-family:'DM Sans',system-ui,sans-serif;min-height:100%;background:radial-gradient(900px 260px at 100% 0,rgba(41,182,232,.13),transparent 70%)}
.hero{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;background:linear-gradient(120deg,#0b3c5d 0%,#14577f 55%,#1f7fa8 100%);color:#fff;border-radius:18px;padding:22px 24px;box-shadow:0 12px 28px rgba(11,60,93,.22);position:relative;overflow:hidden}
.hero::after{content:'';position:absolute;right:-40px;top:-60px;width:200px;height:200px;border-radius:50%;background:rgba(41,182,232,.22);pointer-events:none}
.hero-text{min-width:0;position:relative;z-index:1}
.hero small{color:#7fd6f3;font-weight:700;letter-spacing:.08em;font-size:11px}
.hero h1{font-size:26px;margin:6px 0 4px;letter-spacing:-.01em;color:#fff}
.hero p{margin:0;color:#cfeaf7;font-size:14px}
.hero-btn{position:relative;z-index:1;background:#29b6e8;color:#06324d;box-shadow:0 6px 16px rgba(0,0,0,.18)}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:18px 0}
.stats article{background:#fff;border:1px solid #e3eaf2;border-left:4px solid #29b6e8;border-radius:14px;padding:16px 18px;box-shadow:0 2px 10px rgba(11,60,93,.06);transition:transform .18s,box-shadow .18s}
.stats article:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(11,60,93,.10)}
.stats .s-active{border-left-color:#1abc9c}.stats .s-plans{border-left-color:#ff9f1c}
.stats b{display:block;font-size:28px;color:#0b3c5d;letter-spacing:-.02em}
.stats span{color:#6b7f92;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
.card{background:#fff;border:1px solid #e3eaf2;border-radius:16px;padding:20px;margin-bottom:18px;box-shadow:0 2px 12px rgba(11,60,93,.06)}
.card h2{margin:0 0 8px;font-size:18px;color:#0b3c5d}
.note{font-size:13px;color:#64748b;margin:0 0 6px}
.plans-head{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.plans-head span{font-size:12px;color:#64748b}
.plan-form{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) auto;gap:12px;align-items:end;margin:16px 0;padding:16px;background:#f3f8fc;border:1px dashed #bcd7e8;border-radius:12px}
.plan-form label,.modal label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:#3d5468}
.plan-form-actions{display:flex;gap:8px;flex-wrap:wrap}
input:not([type=checkbox]),select,textarea{border:1.5px solid #d3dfea;border-radius:10px;padding:10px 12px;font:inherit;font-size:14px;background:#fff;min-width:0;width:100%;box-sizing:border-box;transition:border-color .18s,box-shadow .18s}
input:focus,select:focus,textarea:focus{outline:none;border-color:#29b6e8;box-shadow:0 0 0 3px rgba(41,182,232,.18)}
.plan-row{display:grid;grid-template-columns:1fr auto auto auto;gap:10px;align-items:center;padding:13px 4px;border-top:1px solid #eef2f7;transition:background .12s}
.plan-row:hover,.user:hover{background:#f6fafd}
.plan-info b,.user b{color:#172033}
.plan-info small,.user small{display:block;color:#7a8ea1;margin-top:3px;font-size:12px}
.user{display:grid;grid-template-columns:1fr 210px 120px;gap:12px;align-items:center;padding:13px 4px;border-top:1px solid #eef2f7;transition:background .12s}
.user-id{display:flex;align-items:center;gap:12px;min-width:0}
.user-txt{min-width:0;overflow-wrap:anywhere}
.avatar{width:38px;height:38px;border-radius:10px;flex-shrink:0;display:grid;place-items:center;font-style:normal;font-weight:700;color:#0b3c5d;background:linear-gradient(135deg,#d7f1fb,#a9dff4)}
.pill{display:inline-block;padding:3px 11px;border-radius:20px;font-size:12px;font-weight:700}
.pill.on{background:#d9f5ee;color:#0f8f74}.pill.off{background:#eef2f6;color:#64748b}
.user-state small{margin-top:5px}
button{border:0;border-radius:10px;padding:10px 15px;background:#e0f2fe;color:#0b3c5d;font:inherit;font-weight:700;font-size:13px;cursor:pointer;transition:filter .15s,transform .1s}
button:hover:not(:disabled){filter:brightness(.95);transform:translateY(-1px)}
button:disabled{opacity:.55;cursor:not-allowed}
.save{background:linear-gradient(135deg,#0b3c5d,#1f7fa8);color:#fff;box-shadow:0 4px 12px rgba(11,60,93,.25)}
.cancel{background:#e8eef4;color:#475569}
.overlay{position:fixed;inset:0;background:rgba(11,30,48,.55);backdrop-filter:blur(4px);z-index:2000;display:grid;place-items:center;padding:14px}
.modal{position:relative;background:#fff;border-radius:18px;padding:24px;width:min(540px,100%);max-height:90vh;overflow:auto;box-shadow:0 30px 60px rgba(0,0,0,.25)}
.modal h2{margin:0 0 6px;color:#0b3c5d;padding-right:30px}
.modal label{margin:13px 0}
.modal .check{flex-direction:row;align-items:center;font-size:14px}
.modal .check input{width:auto}
.close{position:absolute;right:12px;top:10px;background:none;font-size:26px;color:#64748b;padding:4px 10px}
.dates{display:grid;grid-template-columns:1fr 1fr;gap:10px}
footer{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}

@media (max-width:768px){
  .admin{padding:68px 14px 88px;overflow-x:clip}
  .hero{padding:18px;border-radius:16px}
  .hero h1{font-size:clamp(21px,5vw,26px);overflow-wrap:anywhere}
  .stats{gap:8px}.stats article{padding:13px;min-width:0}.stats b{font-size:clamp(19px,5vw,26px)}
  .card{padding:14px}
  .plan-form{grid-template-columns:repeat(2,minmax(0,1fr))}
  .plan-form-actions{grid-column:1/-1}.plan-form-actions button{flex:1}
  .plan-row{grid-template-columns:minmax(0,1fr) auto}
  .plan-info{min-width:0;overflow-wrap:anywhere}
  .plan-row button{width:100%}
  .user{grid-template-columns:minmax(0,1fr) auto}
  .user button{grid-column:1/-1;width:100%}
  .overlay{padding:10px;align-items:end}
  .modal{width:100%;max-width:560px;max-height:min(88dvh,760px);padding:18px;border-radius:16px 16px 10px 10px}
}
@media (max-width:480px){
  .stats{grid-template-columns:1fr}
  .plan-form{grid-template-columns:1fr}
  .plan-row{grid-template-columns:minmax(0,1fr)}
  .plan-row .pill{justify-self:start}
  .dates{grid-template-columns:1fr}
  .hero-btn{width:100%}
}
</style>
