<template>
  <div class="container">
    <h2>💳 Métodos de pago</h2>
    <p class="subtitle">Configura tus QR oficiales para cobrar</p>

    <div class="grid">
      <div
        v-for="m in methods"
        :key="m.key"
        class="card"
      >
        <div class="card-header" :style="{ borderColor: m.color }">
          <span class="dot" :style="{ background: m.color }"></span>
          <h3 style="color: black;">{{ m.label }}</h3>
        </div>

        <label>Nombre a mostrar</label>
        <input v-model="form[m.key].display_name" placeholder="Ej: Bodega San Juan" />

        <label>Número</label>
        <input v-model="form[m.key].phone_number" placeholder="Ej: 987654321" />

        <label>QR oficial</label>
        <input type="file" accept="image/*" @change="e => onFileChange(e, m.key)" />

        <div v-if="form[m.key].qr_url" class="preview">
          <img :src="form[m.key].qr_url" />
        </div>

        <button
          :disabled="loading"
          @click="saveQR(m.key)"
          :style="{ background: m.color }"
        >
          Guardar {{ m.label }}
        </button>
      </div>
    </div>

    <!-- WhatsApp del negocio -->
    <div class="grid whatsapp-grid">
      <div class="card">
        <div class="card-header" :style="{ borderColor: whatsappColor }">
          <span class="dot" :style="{ background: whatsappColor }"></span>
          <h3 style="color: black;">WhatsApp del negocio</h3>
        </div>

        <label>Número de WhatsApp</label>
        <input
          v-model="whatsapp.number"
          class="whatsapp-input"
          inputmode="numeric"
          placeholder="Ej: 51987654321 (con código de país)"
        />

        <button
          :disabled="whatsapp.loading"
          @click="saveWhatsapp"
          :style="{ background: whatsappColor }"
        >
          Guardar WhatsApp
        </button>

        <p v-if="whatsapp.message" class="message">{{ whatsapp.message }}</p>
      </div>
    </div>

    <p v-if="message" class="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../lib/axios'

const methods = [
  { key: 'yape', label: 'Yape', color: '#7b1fa2' },
  { key: 'plin', label: 'Plin', color: '#0d47a1' }
]

const whatsappColor = '#25D366'

const loading = ref(false)
const message = ref('')

const form = ref({
  yape: { display_name: '', phone_number: '', qr_url: '', file: null },
  plin: { display_name: '', phone_number: '', qr_url: '', file: null }
})

const whatsapp = ref({
  number: '',
  loading: false,
  message: ''
})

onMounted(() => {
  loadQRs()
  loadWhatsapp()
})

const loadQRs = async () => {
  try {
    const response = await api.get('/payment-qrs')
    const data = response.data

    data.forEach(qr => {
      if (form.value[qr.method]) {
        form.value[qr.method] = {
          ...form.value[qr.method],
          display_name: qr.display_name,
          phone_number: qr.phone_number,
          qr_url: qr.qr_url
        }
      }
    })
  } catch (error) {
    console.error('Error al cargar los QRs:', error)
  }
}

const loadWhatsapp = async () => {
  try {
    const response = await api.get('/business-settings')
    const user = response.data?.users?.[0]

    // Si ya tiene número registrado se muestra; si no, queda vacío para registrarlo
    whatsapp.value.number = user?.number_whatsapp
      ? String(user.number_whatsapp)
      : ''
  } catch (error) {
    console.error('Error al cargar el WhatsApp del negocio:', error)
  }
}

const onFileChange = (e, method) => {
  const file = e.target.files[0]

  if (!file) return

  if (!file.type.startsWith('image/')) {
    alert('Solo se permiten imágenes')
    return
  }

  if (file.size > 2 * 1024 * 1024) {
    alert('Máximo 2MB')
    return
  }

  form.value[method].file = file
}

const saveQR = async (method) => {
  try {
    loading.value = true
    message.value = ''

    const formData = new FormData()
    formData.append('method', method)
    formData.append('display_name', form.value[method].display_name)
    formData.append('phone_number', form.value[method].phone_number)
    
    if (form.value[method].file) {
      formData.append('qr_file', form.value[method].file)
    }

    const response = await api.post('/payment-qrs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    // Actualizar la URL del QR devuelta por el servidor
    if (response.data.data && response.data.data.qr_url) {
      form.value[method].qr_url = response.data.data.qr_url
    }
    
    // Limpiar el archivo temporal en el estado
    form.value[method].file = null

    message.value = `✔ QR de ${method.toUpperCase()} guardado`
  } catch (e) {
    message.value = '❌ Error al guardar el QR'
    console.error(e)
  } finally {
    loading.value = false
  }
}

const saveWhatsapp = async () => {
  // Solo dígitos (se ignoran espacios, +, guiones)
  const digits = (whatsapp.value.number || '').replace(/\D/g, '')

  if (digits.length < 8 || digits.length > 15) {
    whatsapp.value.message = '❌ Ingresa un número válido con código de país'
    return
  }

  try {
    whatsapp.value.loading = true
    whatsapp.value.message = ''

    await api.post('/user/whatsapp', {
      number_whatsapp: digits
    })

    whatsapp.value.number = digits
    whatsapp.value.message = '✔ WhatsApp del negocio guardado'
  } catch (e) {
    whatsapp.value.message = '❌ Error al guardar el WhatsApp'
    console.error(e)
  } finally {
    whatsapp.value.loading = false
  }
}
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: auto;
  padding: 24px;
  color: black;
}

h2 {
  margin-bottom: 4px;
  color: black;
}

.subtitle {
  color: #666;
  margin-bottom: 24px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.whatsapp-grid {
  margin-top: 20px;
}

.card {
  background: #fff;
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 10px 25px rgba(0,0,0,.05);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 2px solid;
  padding-bottom: 8px;
  margin-bottom: 14px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

label {
  font-size: 13px;
  color: #555;
}

input {
  width: 100%;
  margin: 6px 0 14px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.whatsapp-input {
  color: black;
  background: #fff;
}

.preview {
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}

.preview img {
  max-width: 140px;
  border-radius: 8px;
  border: 1px dashed #ccc;
  padding: 6px;
}

button {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
}

button:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.message {
  margin-top: 20px;
  font-weight: 500;
}
</style>
