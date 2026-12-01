import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import PromoBanner from "./PromoBanner";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import ToastContainer from "./ToastContainer";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-ink">
      {/* Pinned Top Bar: Promo Banner + Navbar stacked together */}
      <div className="sticky top-0 z-40 w-full">
        <PromoBanner />
        <Navbar />
      </div>

      <main key={pathname} className="page-transition flex-1">
        <Outlet />
      </main>

      <Footer />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}
