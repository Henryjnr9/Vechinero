import { Routes, Route } from "react-router";
import Layout from "../components/Layout";
import LandingPage from "../pages/LandingPage";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import CartPage from "../pages/CartPage";
import LookbookPage from "../pages/LookbookPage";
import AccountPage from "../pages/AccountPage";
import Button from "../components/Button";

function PlaceholderPage() {
  return (
    <section className="page-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow-label">Coming Soon</p>
      <h1 className="mt-2 font-sans text-3xl font-medium text-ink sm:text-5xl">
        Page Under Construction
      </h1>
      <Button variant="green" to="/" className="mt-8">
        Back to Home
      </Button>
    </section>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />

        {/* Products & Category Pages */}
        <Route
          path="shop"
          element={<ProductsPage title="All Products" defaultCategory="All" />}
        />
        <Route
          path="new-arrivals"
          element={
            <ProductsPage
              title="New Arrivals"
              defaultCategory="All"
              onlyNewArrivals
            />
          }
        />
        <Route
          path="pants"
          element={<ProductsPage title="Pants" defaultCategory="Pants" />}
        />
        <Route
          path="shirts"
          element={<ProductsPage title="Shirts" defaultCategory="Shirts" />}
        />
        <Route
          path="hoodies"
          element={<ProductsPage title="Hoodies" defaultCategory="Hoodies" />}
        />
        <Route
          path="outerwear"
          element={
            <ProductsPage title="Outerwear" defaultCategory="Outerwear" />
          }
        />

        {/* Editorial, Store & Account Pages */}
        <Route path="lookbook" element={<LookbookPage />} />
        <Route path="product/:id" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="account" element={<AccountPage />} />

        {/* Fallback for pages not built yet */}
        <Route path="*" element={<PlaceholderPage />} />
      </Route>
    </Routes>
  );
}
