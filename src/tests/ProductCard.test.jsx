import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ProductCard from '../components/ProductCard.jsx'
import { products } from './products.js'

const shirt = products[1]

describe('ProductCard', () => {
  it('shows the title and the price', () => {
    render(<ProductCard product={shirt} onAdd={() => {}} />)

    expect(screen.getByRole('heading', { name: 'Cotton T-Shirt' })).toBeInTheDocument()
    expect(screen.getByText('$22.30')).toBeInTheDocument()
  })

  it('adds one by default', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<ProductCard product={shirt} onAdd={onAdd} />)

    await user.click(screen.getByRole('button', { name: 'Add To Cart' }))
    expect(onAdd).toHaveBeenCalledExactlyOnceWith(shirt, 1)
  })

  it('adds the chosen quantity, then goes back to 1', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<ProductCard product={shirt} onAdd={onAdd} />)

    await user.click(screen.getByRole('button', { name: /Increase quantity/ }))
    await user.click(screen.getByRole('button', { name: /Increase quantity/ }))
    await user.click(screen.getByRole('button', { name: 'Add To Cart' }))

    expect(onAdd).toHaveBeenCalledExactlyOnceWith(shirt, 3)
    expect(screen.getByRole('textbox')).toHaveValue('1')
    expect(screen.getByRole('status')).toHaveTextContent('Added 3 to cart')
  })
})
