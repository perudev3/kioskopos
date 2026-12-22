<template>
  <aside class="kp-wa-contact" aria-label="Contacto por WhatsApp">
    <div class="kp-wa-copy">
      <strong>¿Quieres conocer KioPOS?</strong>
      <span>Te explico paso a paso cómo usarlo en tu tienda.</span>
    </div>
    <a
      class="kp-wa-button"
      href="https://wa.me/51940182733?text=Hola%2C%20quiero%20que%20me%20expliques%20c%C3%B3mo%20usar%20KioPOS."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp para recibir una explicación de KioPOS"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6-3.5-8.3ZM12.2 21.6h-.1c-1.7 0-3.4-.5-4.8-1.3l-.4-.2-3.9 1 1-3.8-.3-.4a9.7 9.7 0 0 1-1.5-5.1c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.7 9.8Zm5.4-7.3c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.9-2-.2-.5-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.3 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3Z"/>
      </svg>
      <span>Escríbeme por WhatsApp</span>
      <b>↗</b>
    </a>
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
.kp-wa-button:hover { background: #128b54; transform: translateY(-2px); }
.kp-wa-button svg { width: 19px; height: 19px; fill: currentColor; }
.kp-wa-button b { font-size: 15px; }
@media (max-width: 560px) {
  .kp-wa-contact { right: 12px; bottom: 12px; left: 12px; max-width: none; padding: 10px; gap: 9px; }
  .kp-wa-copy strong { font-size: 12px; }
  .kp-wa-copy span { font-size: 10px; }
  .kp-wa-button { padding: 11px 10px; font-size: 11px; gap: 5px; }
  .kp-wa-button svg { width: 17px; height: 17px; }
}
</style>
