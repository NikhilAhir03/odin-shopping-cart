import { NavLink } from 'react-router'
import styles from './Navbar.module.css'

const linkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)

function Navbar({ cartCount }) {
  const cartLabel = cartCount === 0 ? 'Cart' : `Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        <NavLink to="/" className={styles.brand}>
          Corner Goods
        </NavLink>
        <ul className={styles.links}>
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={linkClass}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={linkClass} aria-label={cartLabel}>
              Cart
              {cartCount > 0 && (
                <span className={styles.badge} data-testid="cart-count">
                  {cartCount}
                </span>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
