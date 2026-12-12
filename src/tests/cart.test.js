import { describe, expect, it } from 'vitest'
import { addItem, cartTotal, clampQuantity, countItems, MAX_QUANTITY, removeItem, setQuantity } from '../utils/cart.js'
import { products } from './products.js'

const [backpack, shirt] = products

describe('addItem', () => {
  it('adds a new product with the chosen quantity', () => {
    const cart = addItem([], backpack, 2)
    expect(cart).toEqual([{ id: 1, title: 'Canvas Backpack', price: 109.95, image: backpack.image, quantity: 2 }])
  })

  it('increases the quantity when the product is already in the cart', () => {
    const cart = addItem(addItem([], backpack, 2), backpack, 3)
    expect(cart).toHaveLength(1)
    expect(cart[0].quantity).toBe(5)
  })

  it('does not change the cart it was given', () => {
    const original = addItem([], backpack, 1)
    addItem(original, backpack, 1)
    expect(original[0].quantity).toBe(1)
  })

  it('never goes above the maximum quantity', () => {
    const cart = addItem(addItem([], backpack, 90), backpack, 50)
    expect(cart[0].quantity).toBe(MAX_QUANTITY)
  })
})

describe('setQuantity and removeItem', () => {
  const cart = addItem(addItem([], backpack, 1), shirt, 4)

  it('sets the quantity of one item only', () => {
    const updated = setQuantity(cart, 2, 7)
    expect(updated.map((item) => item.quantity)).toEqual([1, 7])
  })

  it('removes one item', () => {
    expect(removeItem(cart, 1).map((item) => item.id)).toEqual([2])
  })
})

describe('totals', () => {
  it('counts every unit', () => {
    expect(countItems(addItem(addItem([], backpack, 2), shirt, 3))).toBe(5)
    expect(countItems([])).toBe(0)
  })

  it('adds up prices without rounding errors', () => {
    const cart = [
      { id: 1, price: 0.1, quantity: 1 },
      { id: 2, price: 0.2, quantity: 1 },
    ]
    expect(cartTotal(cart)).toBe(0.3)
    expect(cartTotal(addItem(addItem([], backpack, 2), shirt, 1))).toBe(242.2)
  })
})

describe('clampQuantity', () => {
  it('keeps quantities between 1 and the maximum', () => {
    expect(clampQuantity(0)).toBe(1)
    expect(clampQuantity(-4)).toBe(1)
    expect(clampQuantity(3.9)).toBe(3)
    expect(clampQuantity(500)).toBe(MAX_QUANTITY)
    expect(clampQuantity('abc')).toBe(1)
  })
})
