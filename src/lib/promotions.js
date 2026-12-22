// Misma regla que el servidor (PosController@storeSale): se aplica solo la promoción que más ahorra.
const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100

export function bestPromotion(cart, promotions) {
  const lines = cart.map(p => ({ id: p.id, subtotal: round2(Number(p.price) * Number(p.quantity)) }))
  const subtotal = round2(lines.reduce((s, l) => s + l.subtotal, 0))
  let best = null
  for (const promo of promotions || []) {
    if (Number(promo.minimum_amount || 0) > subtotal) continue
    const eligible = lines
      .filter(l => !promo.product_id || Number(promo.product_id) === Number(l.id))
      .reduce((s, l) => s + l.subtotal, 0)
    if (eligible <= 0) continue
    const saving = promo.type === 'percentage'
      ? eligible * Math.min(100, Number(promo.value)) / 100
      : Math.min(eligible, Number(promo.value))
    if (!best || saving > best.saving) best = { name: promo.name, saving }
  }
  const discount = best ? round2(Math.min(subtotal, best.saving)) : 0
  return { subtotal, discount, name: discount > 0 ? best.name : '', total: round2(subtotal - discount) }
}
