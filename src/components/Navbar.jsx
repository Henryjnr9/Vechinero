import { useState } from "react";
import { Link, NavLink } from "react-router";
import { useCart } from "../context/CartContext";
import SearchOverlay from "./SearchOverlay";
import ProfileDropdown from "./ProfileDropdown";

const leftLinks = [
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Pants", to: "/pants" },
  { label: "Shirts", to: "/shirts" },
];

const rightLinks = [
  { label: "Hoodies", to: "/hoodies" },
  { label: "Outerwear", to: "/outerwear" },
  { label: "Lookbook", to: "/lookbook" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const { cartCount, openCart } = useCart();

  const navLinkClass = ({ isActive }) =>
    `font-sans text-[16px] leading-[18px] tracking-[0.02em] transition-colors duration-200 ${
      isActive
        ? "font-medium text-ink"
        : "font-normal text-muted hover:text-ink"
    }`;

  return (
    <>
      <header className="w-full border-b border-line bg-surface">
        <nav className="page-container relative flex h-[var(--nav-height)] items-center justify-between">
          {/* Left Navigation Links (Desktop) */}
          <ul className="hidden items-center gap-[26px] lg:flex">
            {leftLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={navLinkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 font-sans text-[13px] tracking-[0.01em] text-ink lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg
              className="h-[22px] w-[22px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.6}
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M18 6L6 18"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>

          {/* Center Brand Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="absolute left-1/2 flex h-[47px] w-[145px] -translate-x-1/2 items-center justify-center"
            aria-label="Vechinero Home"
          >
            {!logoError ? (
              <img
                src="/images/logo.png"
                alt="Vechinero"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center">
                <span className="font-serif text-xl font-bold tracking-[0.16em] uppercase text-ink sm:text-[22px]">
                  VECHINERO
                </span>
                <span className="mt-0.5 block h-[2px] w-full bg-ink" />
              </div>
            )}
          </Link>

          {/* Right Links + Utility Icons */}
          <div className="flex items-center gap-[22px]">
            <ul className="hidden items-center gap-[36px] lg:flex">
              {rightLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={navLinkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Icons: Search, Cart, Profile Dropdown */}
            <div className="flex items-center gap-4 sm:gap-[22px]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Search"
                className="text-muted transition-colors duration-200 hover:text-ink"
              >
                <svg
                  className="h-[22px] w-[22px]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <path strokeLinecap="round" d="m20 20-3.5-3.5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={openCart}
                aria-label={`Open bag (${cartCount} items)`}
                className="relative text-muted transition-colors duration-200 hover:text-ink"
              >
                <svg
                  className="h-[22px] w-[22px]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 7.5h12l1 12.5H5L6 7.5Z"
                  />
                  <path strokeLinecap="round" d="M9 7.5V6a3 3 0 0 1 6 0v1.5" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-ui bg-brand px-1 font-sans text-[10px] leading-none font-medium text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <ProfileDropdown />
            </div>
          </div>
        </nav>

        {/* Mobile Dropdown Navigation */}
        {menuOpen && (
          <div className="border-t border-line bg-surface lg:hidden">
            <ul className="page-container flex flex-col gap-4 py-6">
              {[...leftLinks, ...rightLinks].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={navLinkClass}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
