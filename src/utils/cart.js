// The cart is an array of { id, title, price, image, quantity }.
// Every function returns a new array and never changes the one it was given.

export const MAX_QUANTITY = 99

export function clampQuantity(value) {
  const number = Math.floor(Number(value))
  if (!Number.isFinite(number)) return 1
  return Math.min(MAX_QUANTITY, Math.max(1, number))
}

export function addItem(cart, product, quantity = 1) {
  const amount = clampQuantity(quantity)
  const existing = cart.find((item) => item.id === product.id)

  if (existing) {
    return cart.map((item) =>
      item.id === product.id ? { ...item, quantity: clampQuantity(item.quantity + amount) } : item,
    )
  }

  const { id, title, price, image } = product
  return [...cart, { id, title, price, image, quantity: amount }]
}

export function setQuantity(cart, id, quantity) {
  return cart.map((item) => (item.id === id ? { ...item, quantity: clampQuantity(quantity) } : item))
}

export function removeItem(cart, id) {
  return cart.filter((item) => item.id !== id)
}

export function countItems(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0)
}

// Adds up in cents so that 0.1 + 0.2 style rounding errors cannot creep in.
export function cartTotal(cart) {
  const cents = cart.reduce((total, item) => total + Math.round(item.price * 100) * item.quantity, 0)
  return cents / 100
}
