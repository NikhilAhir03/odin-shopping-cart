import { useOutletContext } from 'react-router'
import ProductCard from '../components/ProductCard.jsx'
import styles from './Shop.module.css'

function Shop() {
  const { products, addToCart } = useOutletContext()

  return (
    <>
      <h1 className={styles.heading}>Shop</h1>

      {products.status === 'loading' && (
        <p className={styles.notice} role="status">
          Loading products&hellip;
        </p>
      )}

      {products.status === 'error' && (
        <div className={styles.notice} role="alert">
          <p>{products.error}</p>
          <button type="button" className="button" onClick={products.retry}>
            Try again
          </button>
        </div>
      )}

      {products.status === 'ready' && (
        <ul className={styles.grid}>
          {products.items.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onAdd={addToCart} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default Shop
