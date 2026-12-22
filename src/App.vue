<template>
  <router-view />
  <LandingWhatsAppContact v-if="$route.name === 'landing'" />
</template>

<script setup>
import LandingWhatsAppContact from './components/LandingWhatsAppContact.vue'
</script>
