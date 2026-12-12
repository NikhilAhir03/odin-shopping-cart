import { useState } from 'react'
import QuantityInput from './QuantityInput.jsx'
import { formatPrice } from '../utils/format.js'
import styles from './ProductCard.module.css'

function ProductCard({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  function handleAdd() {
    onAdd(product, quantity)
    setMessage(`Added ${quantity} to cart`)
    setQuantity(1)
  }

  return (
    <article className={styles.card}>
      <div className={styles.picture}>
        <img src={product.image} alt="" loading="lazy" />
      </div>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <div className={styles.actions}>
        <QuantityInput value={quantity} onChange={setQuantity} label={product.title} />
        <button type="button" className="button" onClick={handleAdd}>
          Add To Cart
        </button>
      </div>
      <p className={styles.message} role="status">
        {message}
      </p>
    </article>
  )
}

export default ProductCard
