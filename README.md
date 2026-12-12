# Corner Goods

A mock shop with a working cart, made with React and React Router for the
[Shopping Cart project](https://www.theodinproject.com/lessons/node-path-react-new-shopping-cart)
in The Odin Project's React course.

## Pages

- **Home** - a short welcome with a link into the shop.
- **Shop** - one card per product with its picture, title and price. Each card has a
  quantity box you can type in, plus and minus buttons, and an **Add To Cart** button.
- **Cart** - everything you added, with quantities you can change, a remove button for
  each item, a running total and a button to empty the cart.

The navigation bar is on every page. Its cart link shows how many items are in the cart and
updates as soon as you add, change or remove something. There is no checkout.

## Data

Products come from the [Fake Store API](https://fakestoreapi.com/). The shop page shows a
loading message while they arrive and an error with a retry button if the request fails.

## Run it locally

```bash
npm install
npm run dev
```

| Script            | What it does                         |
| ----------------- | ------------------------------------ |
| `npm test`        | runs the tests once                  |
| `npm run test:watch` | runs the tests on every change    |
| `npm run build`   | makes a production build in `dist/`  |
| `npm run preview` | serves the production build          |
| `npm run lint`    | checks the code                      |

## Tests

Written with Vitest and React Testing Library:

- `cart.test.js` - the cart functions: adding, changing quantity, removing, counting, totals.
- `QuantityInput.test.jsx` - typing, the plus and minus buttons, and the limits.
- `ProductCard.test.jsx` - what the card shows and what it sends when you add to the cart.
- `App.test.jsx` - the whole app with a stand-in for the API: loading and error states,
  the cart count in the navigation bar, and the cart page.

## Structure

```
src/
  main.jsx            creates the router
  routes.jsx          the three pages inside the shared layout
  App.jsx             layout, cart state, passes data to pages
  hooks/useProducts.js  fetches the products
  utils/cart.js       pure cart functions
  utils/format.js     price formatting
  components/         Navbar, ProductCard, QuantityInput (with CSS modules)
  pages/              Home, Shop, Cart, ErrorPage
  tests/              test files
```

## Deploying

The app uses client-side routing, so the host must send every path to `index.html`.
`public/_redirects` does that on Netlify and `vercel.json` does it on Vercel.

## Built with

React 19, React Router, Vite, Vitest and React Testing Library.
