import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";
import { OrderProvider } from "./context/OrderContext";
import { ThemeProvider } from "./context/ThemeContext";

import "./index.css";
import "./polish.css";
import "./theme.css";


createRoot(
  document.getElementById("root")
).render(
  <StrictMode>

    <BrowserRouter>

      <ThemeProvider>
      <AuthProvider>

        <CartProvider>

          <WishlistProvider>

            <OrderProvider>

              <App />

              <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                  duration: 3000,

                  style: {
                    background: "#ffffff",
                    color: "#333333",
                    border: "1px solid #eeeeee",
                    borderRadius: "10px",
                    padding: "14px 18px",
                    fontSize: "14px",
                  },

                  success: {
                    iconTheme: {
                      primary: "#6c63ff",
                      secondary: "#ffffff",
                    },
                  },
                }}
              />

            </OrderProvider>

          </WishlistProvider>

        </CartProvider>

      </AuthProvider>
      </ThemeProvider>

    </BrowserRouter>

  </StrictMode>
);
