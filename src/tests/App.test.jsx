import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import routes from '../routes.jsx'
import { products } from './products.js'

function renderAt(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return userEvent.setup()
}

function answerWith(body, ok = true, status = 200) {
  return vi.fn(() => Promise.resolve({ ok, status, json: () => Promise.resolve(body) }))
}

beforeEach(() => {
  vi.stubGlobal('fetch', answerWith(products))
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('navigation bar', () => {
  it('is shown with links to all three pages', async () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })

    expect(within(nav).getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Shop' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Cart' })).toBeInTheDocument()
    expect(screen.queryByTestId('cart-count')).not.toBeInTheDocument()
  })
})

describe('shop page', () => {
  it('shows a loading message, then the products', async () => {
    renderAt('/shop')

    expect(screen.getByText(/Loading products/)).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Canvas Backpack' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Add To Cart' })).toHaveLength(3)
  })

  it('shows an error and lets the user try again', async () => {
    vi.stubGlobal('fetch', answerWith(null, false, 500))
    const user = renderAt('/shop')

    expect(await screen.findByRole('alert')).toHaveTextContent('status 500')

    vi.stubGlobal('fetch', answerWith(products))
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('heading', { name: 'Silver Ring' })).toBeInTheDocument()
  })

  it('updates the cart count in the navigation bar when items are added', async () => {
    const user = renderAt('/shop')
    const addButtons = await screen.findAllByRole('button', { name: 'Add To Cart' })

    await user.click(addButtons[0])
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1')

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Cotton T-Shirt' }))
    await user.click(addButtons[1])
    expect(screen.getByTestId('cart-count')).toHaveTextContent('3')
    expect(screen.getByRole('link', { name: 'Cart, 3 items' })).toBeInTheDocument()
  })
})

describe('cart page', () => {
  it('says so when the cart is empty', () => {
    renderAt('/cart')
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument()
  })

  async function fillCart() {
    const user = renderAt('/shop')
    const addButtons = await screen.findAllByRole('button', { name: 'Add To Cart' })
    await user.click(addButtons[0])
    await user.click(addButtons[0])
    await user.click(addButtons[2])
    await user.click(screen.getByRole('link', { name: 'Cart, 3 items' }))
    return user
  }

  it('lists the items that were added, with a total', async () => {
    await fillCart()

    expect(screen.getByRole('heading', { name: 'Your cart' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Quantity of Canvas Backpack' })).toHaveValue('2')
    expect(screen.getByRole('textbox', { name: 'Quantity of Silver Ring' })).toHaveValue('1')
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$229.89')
  })

  it('changes quantities and keeps the count and total in step', async () => {
    const user = await fillCart()

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Silver Ring' }))
    expect(screen.getByTestId('cart-count')).toHaveTextContent('4')
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$239.88')

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Canvas Backpack' }))
    expect(screen.getByTestId('cart-count')).toHaveTextContent('3')
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$129.93')
  })

  it('removes an item', async () => {
    const user = await fillCart()

    await user.click(screen.getByRole('button', { name: 'Remove Canvas Backpack from cart' }))
    expect(screen.queryByText('Canvas Backpack')).not.toBeInTheDocument()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1')
  })

  it('can be emptied', async () => {
    const user = await fillCart()

    await user.click(screen.getByRole('button', { name: 'Empty cart' }))
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument()
    expect(screen.queryByTestId('cart-count')).not.toBeInTheDocument()
  })
})
