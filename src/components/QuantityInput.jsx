import { useState } from 'react'
import { MAX_QUANTITY } from '../utils/cart.js'
import styles from './QuantityInput.module.css'

// A number box with minus and plus buttons. `label` names the product so that
// screen reader users know which quantity they are changing.
function QuantityInput({ value, onChange, label, min = 1, max = MAX_QUANTITY }) {
  const [text, setText] = useState(String(value))
  const [shownValue, setShownValue] = useState(value)

  // When the value changes from outside (buttons, or the parent resetting it),
  // show the new number in the box.
  if (value !== shownValue) {
    setShownValue(value)
    setText(String(value))
  }

  function handleChange(event) {
    const typed = event.target.value
    if (!/^\d*$/.test(typed)) return
    setText(typed)

    // Half-typed or out-of-range numbers wait until the box loses focus.
    const number = Number(typed)
    if (typed !== '' && number >= min && number <= max) onChange(number)
  }

  function handleBlur() {
    const number = text === '' ? value : Math.min(max, Math.max(min, Number(text)))
    setText(String(number))
    if (number !== value) onChange(number)
  }

  return (
    <div className={styles.quantity}>
      <button
        type="button"
        className={styles.step}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        &minus;
      </button>
      <input
        className={styles.input}
        type="text"
        inputMode="numeric"
        value={text}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-label={`Quantity of ${label}`}
      />
      <button
        type="button"
        className={styles.step}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        +
      </button>
    </div>
  )
}

export default QuantityInput
