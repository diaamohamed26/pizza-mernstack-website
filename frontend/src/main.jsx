import React from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { WishlistProvider } from "./context/WishlistContext.jsx";

// ✅ Create router with correct future flags
const router = createBrowserRouter(
  [
    {
      path: "/*",
      element: <App />,
    },
  ],
  {
    future: {
      // ✅ Correct keys for new React Router v6.27+
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);

// ✅ Get root element safely
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("❌ Root element not found! Make sure <div id='root'></div> exists in index.html");
}

// ✅ Create React root
const root = createRoot(rootElement);

// ✅ Render app with providers and router
root.render(
  <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <RouterProvider router={router} />
      </WishlistProvider>
    </CartProvider>
  </AuthProvider>
);

console.log("✅ React app initialized successfully with React Router future flags!");
