import { Link } from 'react-router'
import styles from './Home.module.css'

const points = [
  { title: 'Twenty things', text: 'A small shelf of clothes, gadgets and jewellery, loaded fresh from the Fake Store API.' },
  { title: 'Pick your quantity', text: 'Type a number or use the plus and minus buttons before adding to your cart.' },
  { title: 'A cart that keeps count', text: 'The cart link always shows how many items you are carrying.' },
]

function Home() {
  return (
    <>
      <section className={styles.hero}>
        <h1>Everyday things from the shop on the corner</h1>
        <p>Browse the shelves, fill your cart, and change your mind as often as you like.</p>
        <Link to="/shop" className="button">
          Start shopping
        </Link>
      </section>

      <ul className={styles.points}>
        {points.map((point) => (
          <li key={point.title} className={styles.point}>
            <h2>{point.title}</h2>
            <p>{point.text}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Home
