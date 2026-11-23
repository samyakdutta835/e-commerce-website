# 🛍️ ShopEase – E-Commerce Platform

ShopEase is a modern, responsive e-commerce frontend built with React and Vite. It provides a smooth online shopping experience with product browsing, search, filtering, cart management, wishlist, and checkout functionality.

## ✨ Features

- 🏠 Modern and responsive homepage
- 🛒 Product browsing and product details
- 🔍 Product search and category filtering
- ↕️ Product sorting and price filtering
- ❤️ Wishlist management
- 🛍️ Shopping cart with quantity management
- 💳 Checkout interface and order summary
- 👤 User registration and login interface
- 📦 Order confirmation and order history
- 📱 Responsive design for mobile, tablet, and desktop
- 💾 Browser-based demo data persistence

## 🛠️ Tech Stack

- **Frontend:** React 19
- **Build Tool:** Vite
- **Routing:** React Router
- **Styling:** CSS3
- **Language:** JavaScript (JSX)
- **Notifications:** React Hot Toast
- **Code Quality:** ESLint

## 📸 Project Preview

The application includes a homepage, product catalogue, product details, shopping cart, wishlist, checkout, authentication, and profile pages.

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the project directory

```bash
cd e-commerce-website
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access ShopEase.

## 📂 Project Structure

```text
e-commerce-website/
│
├── public/
│   ├── favicon.png
│   ├── favicon.svg
│   └── product-placeholder.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CategoryCard.jsx
│   │   └── CartItem.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── OrderContext.jsx
│   │   └── WishlistContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Product.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Profile.jsx
│   │   └── OrderSuccess.jsx
│   │
│   ├── utils/
│   │   └── storage.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production files |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint checks |

## ⚠️ Project Limitations

ShopEase is currently a frontend-only demonstration project.

- Authentication is not connected to a production backend.
- Product information is maintained in frontend data.
- Cart, wishlist, and order information use browser-side persistence.
- No real payment gateway is integrated.
- No server-side inventory or order management is available.

Do not use real passwords, payment details, or sensitive personal information with the demo application.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m "feat: add your feature"
   ```

4. Push your branch:

   ```bash
   git push origin feature/your-feature
   ```

5. Open a Pull Request.

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.