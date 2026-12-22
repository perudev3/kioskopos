<template>
  <aside class="kp-wa-contact" aria-label="Contacto por WhatsApp">
    <div class="kp-wa-copy">
      <strong>¿Quieres conocer KioPOS?</strong>
      <span>Te explico paso a paso cómo usarlo en tu tienda.</span>
    </div>
    <div class="kp-wa-actions">
      <a
        class="kp-wa-button"
        href="https://wa.me/51940182733?text=Hola%2C%20quiero%20una%20demostraci%C3%B3n%20de%20KioPOS%20y%20que%20me%20expliques%20c%C3%B3mo%20usarlo."
        target="_blank"
        rel="noopener noreferrer"
      >Quiero una demo <b>↗</b></a>
      <a
        class="kp-wa-button kp-wa-button-secondary"
        href="https://wa.me/51940182733?text=Hola%2C%20tengo%20una%20consulta%20sobre%20KioPOS."
        target="_blank"
        rel="noopener noreferrer"
      >Tengo una consulta</a>
    </div>
  </aside>
</template>

<style scoped>
.kp-wa-contact {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 14px;
  max-width: min(440px, calc(100vw - 32px));
  padding: 12px;
  border: 1px solid #dcebe7;
  border-radius: 16px;
  background: rgba(255, 255, 255, .97);
  box-shadow: 0 12px 38px rgba(7, 45, 73, .18);
}
.kp-wa-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.kp-wa-copy strong { color: #0b2d49; font-size: 13px; }
.kp-wa-copy span { color: #718493; font-size: 11px; line-height: 1.4; }
.kp-wa-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  flex-shrink: 0; padding: 12px 14px; border-radius: 11px;
  background: #16a765; color: #fff; font-size: 12px; font-weight: 800;
  text-decoration: none; transition: background .2s ease, transform .2s ease;
}
.kp-wa-actions { display: flex; flex-direction: column; gap: 6px; flex-shrink: 0; }
.kp-wa-button:hover { background: #128b54; transform: translateY(-2px); }
.kp-wa-button-secondary { background: #eaf7fb; color: #0b5877; }
.kp-wa-button-secondary:hover { background: #d8eff6; }
.kp-wa-button svg { width: 19px; height: 19px; fill: currentColor; }
.kp-wa-button b { font-size: 15px; }
@media (max-width: 560px) {
  .kp-wa-contact { right: 12px; bottom: 12px; left: 12px; max-width: none; padding: 10px; gap: 9px; }
  .kp-wa-copy strong { font-size: 12px; }
  .kp-wa-copy span { font-size: 10px; }
  .kp-wa-actions { width: 44%; }
  .kp-wa-button { padding: 9px 7px; font-size: 10px; gap: 5px; text-align: center; }
  .kp-wa-button svg { width: 17px; height: 17px; }
}
</style>
