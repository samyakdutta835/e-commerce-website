# ShopEase

**ShopEase is a responsive React storefront demo** for discovering products and trying a complete sample shopping journey. It is built with React 19, React Router, and Vite.

> **Demo only:** this repository is a frontend. Accounts, cart, wishlists, newsletter signups, and orders are stored in the current browser. No real payment, shipment, email, or server-side order is created. Do not use it to collect real customer information or take orders.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm ci
npm run dev
```

Vite prints the local URL. The sample catalogue uses product images hosted by Unsplash, and the interface loads DM Sans and Manrope from Google Fonts.

## Available commands

```bash
npm run dev      # start the development server
npm run lint     # check JavaScript and JSX with ESLint
<<<<<<< HEAD
npm test         # run cart, shipping, and checkout validation checks
=======
>>>>>>> 2e5b1888adb498a632a985af6b8a4f4127839334
npm run build    # create the production bundle in dist/
npm run preview  # serve the production bundle locally
```

<<<<<<< HEAD
GitHub Actions runs lint, tests, and build for pushes and pull requests. The Vercel configuration builds the Vite app and rewrites client-side routes to `index.html`, so product, cart, and account URLs work when opened directly.
=======
GitHub Actions runs lint and build for pushes and pull requests. The Vercel configuration builds the Vite app and rewrites client-side routes to `index.html`, so product, cart, and account URLs work when opened directly.
>>>>>>> 2e5b1888adb498a632a985af6b8a4f4127839334

## What you can explore

- Responsive home page, category links, product catalogue, search, filters, and sorting
- Product details with stock-aware quantity controls
- Cart, wishlist, shared shipping calculations, and local order history
- Demo sign-in and registration using browser storage
- Cash-on-delivery demo checkout; online payments are intentionally disabled
- Persistent light/dark theme toggle, keyboard focus styles, reduced-motion support, and a skip link

## Before launching a real store

Deploying this repository creates a public **storefront demo**, not a commerce service. A real launch needs a trusted backend and database to own customer accounts, sessions, product prices, stock, shipping, orders, and newsletter consent. Validate every value on the server, add authorization and abuse protection, and connect a payment provider using its server-side flow. Never put payment secrets in this frontend or accept browser localStorage as proof of identity, price, stock, or payment.

The current browser password hashing is only a demo detail; it does not make client-side authentication safe. Replace the demo account and order flows before handling real customers. Also replace sample product content and externally hosted demo imagery with assets and policies you have rights to use.

## Project structure

```text
src/
  components/   Reusable navigation, product, category, and cart UI
  context/      Demo auth, cart, wishlist, and order state
  data/         Sample product catalogue
  pages/        Route-level screens
  utils/        Browser storage and currency helpers
public/         Icons, favicon, and local image fallback
```

## License

Released under the MIT License. See [LICENSE](LICENSE).
