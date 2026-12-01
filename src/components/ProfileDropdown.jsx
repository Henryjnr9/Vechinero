import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { availableLocations, useAccount } from "../context/AccountContext";

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [customLocation, setCustomLocation] = useState("");
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const { isLoggedIn, user, orders, favourites, updateLocation, logout } =
    useAccount();

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setEditingLocation(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setEditingLocation(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const activeOrdersCount = orders.filter(
    (o) => o.status !== "Delivered",
  ).length;

  const menuLinks = [
    {
      label: "Profile Overview",
      to: "/account",
      badge: null,
    },
    {
      label: "Orders & Tracking",
      to: "/account?tab=orders",
      badge: activeOrdersCount > 0 ? `${activeOrdersCount} active` : null,
    },
    {
      label: "Favourites",
      to: "/account?tab=favourites",
      badge: favourites.length > 0 ? String(favourites.length) : null,
    },
    {
      label: "Let's Style You",
      to: "/account?tab=styling",
      badge: null,
    },
    {
      label: "Refer & Earn",
      to: "/account?tab=refer",
      badge: "₦10k",
    },
    {
      label: "Settings",
      to: "/account?tab=settings",
      badge: null,
    },
  ];

  const handleSelectLocation = (loc) => {
    updateLocation(loc);
    setEditingLocation(false);
    setCustomLocation("");
  };

  const handleCustomLocationSubmit = (e) => {
    e.preventDefault();
    if (!customLocation.trim()) return;
    handleSelectLocation(customLocation);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    setEditingLocation(false);
    navigate("/account");
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      {/* User Icon Trigger */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setEditingLocation(false);
        }}
        aria-label="Account menu"
        aria-expanded={isOpen}
        className={`relative transition-colors duration-200 ${
          isOpen ? "text-brand" : "text-muted hover:text-ink"
        }`}
      >
        <svg
          className="h-[22px] w-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="8" r="3.5" />
          <path strokeLinecap="round" d="M5 20a7 7 0 0 1 14 0" />
        </svg>
        {isLoggedIn && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-ui bg-brand"
          />
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          role="menu"
          className="absolute top-full right-0 z-50 mt-4 w-[min(330px,calc(100vw-32px))] rounded-ui border border-line bg-surface shadow-xl"
        >
          {isLoggedIn ? (
            <>
              {/* User Name, Email & Member ID */}
              <div className="border-b border-line bg-surface-muted p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-lg font-medium text-ink">
                      {user.name}
                    </p>
                    <p className="truncate font-sans text-xs text-muted">
                      {user.email}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-ui border border-line bg-surface px-2 py-0.5 font-sans text-[11px] tracking-[0.04em] text-brand">
                    {user.memberId}
                  </span>
                </div>
              </div>

              {/* Current Location + Inline Change Switcher */}
              <div className="border-b border-line px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 font-sans text-xs text-muted">
                    <svg
                      className="h-4 w-4 shrink-0 text-brand"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.6}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
                      />
                      <circle cx="12" cy="9.5" r="2.2" />
                    </svg>
                    <span className="truncate text-ink">{user.location}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingLocation((prev) => !prev)}
                    className="shrink-0 font-sans text-xs font-medium text-brand underline underline-offset-4 hover:opacity-75"
                  >
                    {editingLocation ? "Cancel" : "Change"}
                  </button>
                </div>

                {editingLocation && (
                  <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {availableLocations.map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => handleSelectLocation(loc)}
                          className={`rounded-ui border px-2.5 py-1 font-sans text-[11px] transition-colors ${
                            user.location === loc
                              ? "border-brand bg-brand text-white"
                              : "border-line bg-surface text-ink hover:border-brand"
                          }`}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={handleCustomLocationSubmit}
                      className="mt-1 flex gap-1.5"
                    >
                      <input
                        type="text"
                        value={customLocation}
                        onChange={(e) => setCustomLocation(e.target.value)}
                        placeholder="Other city, country..."
                        className="h-8 flex-1 rounded-ui border border-line bg-input px-2.5 font-sans text-xs text-ink placeholder:text-placeholder outline-none focus:border-brand"
                      />
                      <button
                        type="submit"
                        className="h-8 rounded-ui bg-brand px-3 font-sans text-xs text-white hover:bg-brand-hover"
                      >
                        Save
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Navigation Links */}
              <div className="py-1.5">
                {menuLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => {
                      setIsOpen(false);
                      setEditingLocation(false);
                    }}
                    className="flex items-center justify-between px-4 py-2.5 font-sans text-sm text-ink transition-colors hover:bg-surface-muted"
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="rounded-ui border border-line bg-surface-muted px-2 py-0.5 font-sans text-[11px] text-brand">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>

              {/* Log Out */}
              <div className="border-t border-line p-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-between rounded-ui px-3 py-2 font-sans text-sm text-red-600 transition-colors hover:bg-surface-muted"
                >
                  <span>Log out</span>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.6}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 3h4v18h-4M10 17l5-5-5-5M15 12H3"
                    />
                  </svg>
                </button>
              </div>
            </>
          ) : (
            /* Logged-Out View */
            <div className="p-5 text-center">
              <p className="font-sans text-xl font-medium text-ink">
                Welcome to Vechinero
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
                Sign in to track orders, save favourites, and access personal
                Lagos styling.
              </p>
              <Link
                to="/account"
                onClick={() => setIsOpen(false)}
                className="mt-4 flex h-11 w-full items-center justify-center rounded-ui bg-brand font-sans text-sm text-white transition-colors hover:bg-brand-hover"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
