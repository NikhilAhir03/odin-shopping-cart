import { Link, useOutletContext } from 'react-router'
import QuantityInput from '../components/QuantityInput.jsx'
import { cartTotal, countItems } from '../utils/cart.js'
import { formatPrice } from '../utils/format.js'
import styles from './Cart.module.css'

function Cart() {
  const { cart, changeQuantity, removeFromCart, clearCart } = useOutletContext()

  if (cart.length === 0) {
    return (
      <>
        <h1 className={styles.heading}>Your cart</h1>
        <div className={styles.empty}>
          <p>Your cart is empty.</p>
          <Link to="/shop" className="button">
            Go to the shop
          </Link>
        </div>
      </>
    )
  }

  const count = countItems(cart)

  return (
    <>
      <h1 className={styles.heading}>Your cart</h1>

      <ul className={styles.items}>
        {cart.map((item) => (
          <li key={item.id} className={styles.item}>
            <img className={styles.picture} src={item.image} alt="" />
            <div className={styles.details}>
              <h2 className={styles.title}>{item.title}</h2>
              <p className={styles.each}>{formatPrice(item.price)} each</p>
            </div>
            <div className={styles.quantity}>
              <QuantityInput
                value={item.quantity}
                onChange={(quantity) => changeQuantity(item.id, quantity)}
                label={item.title}
              />
            </div>
            <p className={styles.lineTotal}>{formatPrice(cartTotal([item]))}</p>
            <button
              type="button"
              className={styles.remove}
              onClick={() => removeFromCart(item.id)}
              aria-label={`Remove ${item.title} from cart`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.summary}>
        <p>
          {count} {count === 1 ? 'item' : 'items'}
        </p>
        <p className={styles.total}>
          Total: <strong data-testid="cart-total">{formatPrice(cartTotal(cart))}</strong>
        </p>
        <div className={styles.summaryActions}>
          <button type="button" className="button button-quiet" onClick={clearCart}>
            Empty cart
          </button>
          <Link to="/shop" className="button">
            Keep shopping
          </Link>
        </div>
      </div>
    </>
  )
}

export default Cart
