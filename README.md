# ShopEase — Frontend E-commerce Demo

ShopEase is a React + Vite storefront demonstrating a typical shopping journey: browse products, filter a catalogue, save favourites, manage a cart, register/sign in, and place a demo cash-on-delivery order.

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run dev      # start the development server
npm run build    # create a production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Main features

- Responsive homepage and product catalogue
- Category, search, price, rating, and sort filters
- Product detail pages with stock-aware quantity controls
- Cart and wishlist persisted in browser localStorage
- Shared shipping calculation: ₹99 below ₹999; free shipping at ₹999 and above
- Demo registration/login using PBKDF2 password hashing in the browser
- Cash-on-delivery demo checkout and local order history
- Order confirmation and profile order history

## Important: frontend demonstration only

This repository contains **only a frontend**. It does not have a server, database, real authentication, inventory service, email service, or payment gateway. Browser localStorage can be edited by the user and must not be treated as a secure source of truth. The PBKDF2 hashing here avoids storing newly created passwords as plain text, but it does **not** make client-side authentication production-secure.

Before launching this as a real store, connect a backend that validates users, sessions, catalogue prices, inventory, addresses, orders, and shipping costs. Add server-side authorization, secure password handling, rate limiting, email verification, and a trusted payment provider. Do not collect real card details in this frontend.

The newsletter demo stores the entered email address locally in the current browser only; it does not send an email or create a mailing-list subscription.

## Project layout

```text
src/
  components/   Reusable navigation, footer, product, and cart components
  context/      Auth, cart, wishlist, and order state
  data/         Sample product catalogue
  pages/        Route-level screens
  utils/        Browser storage and currency helpers
```

## Contributing

Contributions to ShopEase are welcome!

1. Fork the repository or create a feature branch.
2. Make your changes and test them locally.
3. Run `npm run lint` and `npm run build`.
4. Commit your changes with a descriptive commit message.
5. Push your branch and open a Pull Request against `main`.

Please include a clear description of your changes in every Pull Request.