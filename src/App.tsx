import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CartProvider } from "./components/CartState";
import { ProductDetailsPage } from "./pages/ProductsDetails";

const router = createBrowserRouter([
  { path: "/", element: <CatalogPage /> },
  { path: "/product/:id", element: <ProductDetailsPage /> },
]);

const client = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <RouterProvider router={router} />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
