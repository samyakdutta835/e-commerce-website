# ShopEase

ShopEase is a responsive ecommerce storefront demo built with React and Vite. Browse a sample catalogue, search and filter products, save favourites, and try a browser-only checkout flow.

> **Frontend demo:** ShopEase has no backend. Demo accounts, cart contents, wishlists, and order history are stored in the current browser. Checkout does not process payments or create real orders. Do not use this project to collect customer information or operate a real store.

## Features

- Responsive storefront with home, shop, product detail, cart, account, and checkout screens
- Product search, category filters, sorting, product details, and quantity controls
- Cart, wishlist, shipping calculations, and demo order history
- Demo sign-in and registration stored in the browser
- Cash-on-delivery checkout simulation; online payments are not enabled
- Light and dark themes with saved preference
- Keyboard focus styles, skip link, and reduced-motion support

## Tech stack

- React 19
- React Router
- Vite
- JavaScript and CSS
- Node.js test runner

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
git clone <repository-url>
cd <repository-directory>
npm ci
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Check the code with ESLint |
| `npm test` | Run the Node.js test suite |
| `npm run build` | Build the production files into `dist/` |
| `npm run preview` | Preview the production build locally |

## Deployment

The production build is generated in `dist/`. For Vercel, import the repository and use the default Vite settings: `npm run build` as the build command and `dist` as the output directory. The included `vercel.json` supports client-side routes when a URL is opened directly.

This deploys a **demo storefront only**. It does not add server-side accounts, inventory, payment processing, email subscriptions, shipping, or order management.

## Project structure

```text
src/
  components/   Shared interface components
  context/      Browser-side demo state
  data/         Sample product catalogue
  pages/        Storefront routes and screens
  utils/        Shared helpers
public/         Static assets and image fallback
tests/          Automated tests
```

## Before using this as a real store

This project is a frontend prototype, not a production commerce system. A real store needs a trusted backend and database for accounts, sessions, prices, stock, orders, and customer data. Add server-side validation and authorization, and integrate payments through a provider's secure server-side flow. Never trust browser storage for identity, prices, inventory, or payment status, and never expose private payment credentials in frontend code.

Replace the demo account and order flows, sample catalogue, and externally hosted product images with production-ready services and content you have permission to use. Review privacy, security, accessibility, and consumer-protection requirements before launch.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
