export const currentUser = () => {
  try { return JSON.parse(localStorage.getItem('kiopos_user') || 'null'); } catch (_) { return null; }
};
