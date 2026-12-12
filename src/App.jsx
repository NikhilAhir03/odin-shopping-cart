import { useState } from 'react'
import { Outlet } from 'react-router'
import Navbar from './components/Navbar.jsx'
import { useProducts } from './hooks/useProducts.js'
import { addItem, countItems, removeItem, setQuantity } from './utils/cart.js'
import styles from './App.module.css'

// The layout shown on every page. It owns the cart and the product list
// and hands them to whichever page is open through the Outlet context.
function App() {
  const [cart, setCart] = useState([])
  const products = useProducts()

  const shop = {
    products,
    cart,
    addToCart: (product, quantity) => setCart((current) => addItem(current, product, quantity)),
    changeQuantity: (id, quantity) => setCart((current) => setQuantity(current, id, quantity)),
    removeFromCart: (id) => setCart((current) => removeItem(current, id)),
    clearCart: () => setCart([]),
  }

  return (
    <div className={styles.layout}>
      <Navbar cartCount={countItems(cart)} />
      <main className={styles.main}>
        <Outlet context={shop} />
      </main>
      <footer className={styles.footer}>
        Corner Goods is a practice project. Nothing here is really for sale.
      </footer>
    </div>
  )
}

export default App
