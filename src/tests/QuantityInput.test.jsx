import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import QuantityInput from '../components/QuantityInput.jsx'

// Keeps the value in state the way a real parent component does.
function Harness({ start = 1, onChange = () => {} }) {
  const [value, setValue] = useState(start)
  return (
    <QuantityInput
      value={value}
      label="Mug"
      onChange={(next) => {
        onChange(next)
        setValue(next)
      }}
    />
  )
}

describe('QuantityInput', () => {
  it('shows the current quantity', () => {
    render(<Harness start={4} />)
    expect(screen.getByRole('textbox', { name: 'Quantity of Mug' })).toHaveValue('4')
  })

  it('goes up and down with the buttons', async () => {
    const user = userEvent.setup()
    render(<Harness start={2} />)

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Mug' }))
    expect(screen.getByRole('textbox')).toHaveValue('3')

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Mug' }))
    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Mug' }))
    expect(screen.getByRole('textbox')).toHaveValue('1')
  })

  it('does not go below 1', () => {
    render(<Harness start={1} />)
    expect(screen.getByRole('button', { name: 'Decrease quantity of Mug' })).toBeDisabled()
  })

  it('accepts a typed number', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)

    const input = screen.getByRole('textbox')
    await user.clear(input)
    await user.type(input, '12')

    expect(input).toHaveValue('12')
    expect(onChange).toHaveBeenLastCalledWith(12)
  })

  it('ignores letters', async () => {
    const user = userEvent.setup()
    render(<Harness start={3} />)

    await user.type(screen.getByRole('textbox'), 'abc')
    expect(screen.getByRole('textbox')).toHaveValue('3')
  })

  it('puts the old number back when the box is left empty', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Harness start={5} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    await user.clear(input)
    await user.tab()

    expect(input).toHaveValue('5')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('brings numbers that are too big back to the maximum', async () => {
    const user = userEvent.setup()
    render(<Harness />)

    const input = screen.getByRole('textbox')
    await user.clear(input)
    await user.type(input, '500')
    await user.tab()

    expect(input).toHaveValue('99')
  })
})
