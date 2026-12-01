import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { availableLocations, useAccount } from "../context/AccountContext";
import { formatNaira } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";

const accountTabs = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "Orders & Tracking" },
  { id: "favourites", label: "Favourites" },
  { id: "styling", label: "Let's Style You" },
  { id: "refer", label: "Refer & Earn" },
  { id: "settings", label: "Settings" },
];

const aesthetics = [
  "Minimalist Tailoring",
  "Relaxed Lagos Street",
  "Harmattan Earth Tones",
  "Evening Restraint",
];

const fitOptions = ["Oversized", "Relaxed", "Boxy", "Structured", "Tailored"];

export default function AccountPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";
  const { toast } = useToast();

  const {
    isLoggedIn,
    user,
    orders,
    favourites,
    styleProfile,
    referral,
    notifications,
    updateUser,
    updateLocation,
    updateNotifications,
    updateStyleProfile,
    logout,
    login,
  } = useAccount();

  const [locationPickerOpen, setLocationPickerOpen] = useState(false);
  const [customCity, setCustomCity] = useState("");
  const [expandedOrderId, setExpandedOrderId] = useState(orders[0]?.id || null);

  const [styleForm, setStyleForm] = useState(styleProfile);
  const [settingsForm, setSettingsForm] = useState(user);
  const [copiedType, setCopiedType] = useState(null);

  const [loginName, setLoginName] = useState(user.name);
  const [loginEmail, setLoginEmail] = useState(user.email);

  useEffect(() => {
    setStyleForm(styleProfile);
  }, [styleProfile]);

  useEffect(() => {
    setSettingsForm(user);
  }, [user]);

  const setTab = (tabId) => {
    if (tabId === "overview") {
      setSearchParams({});
    } else {
      setSearchParams({ tab: tabId });
    }
  };

  const favouriteProducts = products.filter((item) =>
    favourites.some((favId) => String(favId) === String(item.id)),
  );

  const curatedProducts = products
    .filter((item) => {
      if (styleForm.fit === "Oversized")
        return item.fit === "Oversized" || item.fit === "Boxy";
      if (styleForm.fit === "Relaxed")
        return item.fit === "Relaxed" || item.fit === "Wide Leg";
      return item.fit === styleForm.fit || item.category === "Outerwear";
    })
    .slice(0, 2);

  const fallbackCurated =
    curatedProducts.length > 0 ? curatedProducts : products.slice(0, 2);

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      toast.success(
        type === "code" ? "Referral code copied." : "Invite link copied.",
        "Copied",
      );
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      toast.failed("Could not copy automatically.", "Copy Failed");
    }
  };

  const handleLocationSelect = (loc) => {
    updateLocation(loc);
    setLocationPickerOpen(false);
    setCustomCity("");
    toast.success(`Delivery location updated to ${loc}.`, "Location Updated");
  };

  const handleStyleSubmit = (e) => {
    e.preventDefault();
    updateStyleProfile(styleForm);
    toast.success(
      "Your style preferences have been saved.",
      "Style Profile Saved",
    );
  };

  const handleSettingsSubmit = (e) => {
    e.preventDefault();
    if (!settingsForm.name.trim() || !settingsForm.email.includes("@")) {
      toast.error(
        "Please enter a valid name and email address.",
        "Invalid Details",
      );
      return;
    }
    updateUser(settingsForm);
    toast.success("Your account settings have been updated.", "Settings Saved");
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    if (!loginName.trim() || !loginEmail.includes("@")) {
      toast.error(
        "Please enter a valid name and email address.",
        "Sign In Error",
      );
      return;
    }
    login(loginEmail, loginName);
    toast.success(`Welcome back, ${loginName.trim()}.`, "Signed In");
  };

  const handleLogout = () => {
    logout();
    toast.info("You have been logged out.", "Signed Out");
  };

  // ====================================================================
  // LOGGED-OUT VIEW
  // ====================================================================
  if (!isLoggedIn) {
    return (
      <section className="w-full bg-surface py-16 lg:py-28">
        <div className="page-container">
          <div className="mx-auto max-w-lg rounded-ui border border-line bg-surface p-6 sm:p-10">
            <p className="eyebrow-label">Vechinero Circle</p>
            <h1 className="mt-2 font-sans text-3xl font-medium text-ink sm:text-4xl">
              Sign in to your account
            </h1>
            <p className="mt-2 font-sans text-[14px] leading-[20px] text-muted">
              Access your order tracking, saved favourites, styling profile, and
              referral credits.
            </p>

            <form
              onSubmit={handleSignInSubmit}
              noValidate
              className="mt-8 flex flex-col gap-5"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="login-name"
                  className="font-sans text-xs tracking-[0.01em] text-muted"
                >
                  Full Name
                </label>
                <input
                  id="login-name"
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  className="h-12 rounded-ui border border-line bg-input px-4 font-sans text-sm text-ink outline-none focus:border-brand"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="login-email"
                  className="font-sans text-xs tracking-[0.01em] text-muted"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="h-12 rounded-ui border border-line bg-input px-4 font-sans text-sm text-ink outline-none focus:border-brand"
                />
              </div>

              <button
                type="submit"
                className="mt-2 flex h-14 w-full items-center justify-center rounded-ui bg-brand font-sans text-base text-white transition-colors hover:bg-brand-hover"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-surface pt-10 pb-20 lg:pt-[86px] lg:pb-[120px]">
      <div className="page-container">
        {/* Account Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow-label">Member Account · {user.memberId}</p>
            <h1 className="mt-1 font-sans text-3xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[72px]">
              {user.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[14px] text-muted">
              <span>{user.email}</span>
              <span aria-hidden="true">·</span>

              <div className="flex items-center gap-2">
                <span className="text-ink">{user.location}</span>
                <button
                  type="button"
                  onClick={() => setLocationPickerOpen((prev) => !prev)}
                  className="font-medium text-brand underline underline-offset-4 hover:opacity-75"
                >
                  {locationPickerOpen ? "Close" : "Change location"}
                </button>
              </div>
            </div>

            {locationPickerOpen && (
              <div className="mt-4 max-w-xl rounded-ui border border-line bg-surface-muted p-4">
                <p className="font-sans text-xs text-muted">
                  Select your delivery location:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {availableLocations.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => handleLocationSelect(loc)}
                      className={`rounded-ui border px-3 py-1.5 font-sans text-xs transition-colors ${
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
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!customCity.trim()) {
                      toast.error(
                        "Please enter a city and country.",
                        "Location Required",
                      );
                      return;
                    }
                    handleLocationSelect(customCity.trim());
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    placeholder="Enter another city, country..."
                    className="h-10 flex-1 rounded-ui border border-line bg-surface px-3 font-sans text-xs text-ink placeholder:text-placeholder outline-none focus:border-brand"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-ui bg-brand px-4 font-sans text-xs text-white hover:bg-brand-hover"
                  >
                    Update
                  </button>
                </form>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-ui border border-line bg-surface px-5 font-sans text-[14px] text-red-600 transition-colors hover:border-red-600 lg:self-auto"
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

        {/* Account Navigation Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-[10px]">
          {accountTabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTab(tab.id)}
                className={`rounded-ui border px-4 py-3.5 font-sans text-[14px] tracking-[0.04em] transition-colors sm:px-5 ${
                  isActive
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-brand hover:border-brand"
                }`}
              >
                {tab.label}
                {tab.id === "favourites" &&
                  favourites.length > 0 &&
                  ` (${favourites.length})`}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-10">
          {/* 1. OVERVIEW */}
          {activeTab === "overview" && (
            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-1 gap-y-4 gap-x-card-x sm:grid-cols-2 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setTab("orders")}
                  className="flex flex-col items-start justify-between gap-4 rounded-ui border border-line bg-surface-muted p-6 text-left transition-colors hover:border-brand"
                >
                  <span className="font-sans text-xs text-muted">
                    Orders & Tracking
                  </span>
                  <span className="font-sans text-3xl font-medium text-ink">
                    {orders.length} Orders
                  </span>
                  <span className="font-sans text-xs font-medium text-brand underline underline-offset-4">
                    View tracking →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab("favourites")}
                  className="flex flex-col items-start justify-between gap-4 rounded-ui border border-line bg-surface-muted p-6 text-left transition-colors hover:border-brand"
                >
                  <span className="font-sans text-xs text-muted">
                    Saved Pieces
                  </span>
                  <span className="font-sans text-3xl font-medium text-ink">
                    {favourites.length} Favourites
                  </span>
                  <span className="font-sans text-xs font-medium text-brand underline underline-offset-4">
                    View wishlist →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab("styling")}
                  className="flex flex-col items-start justify-between gap-4 rounded-ui border border-line bg-surface-muted p-6 text-left transition-colors hover:border-brand"
                >
                  <span className="font-sans text-xs text-muted">
                    Personal Styling
                  </span>
                  <span className="font-sans text-2xl font-medium text-ink">
                    {styleProfile.aesthetic}
                  </span>
                  <span className="font-sans text-xs font-medium text-brand underline underline-offset-4">
                    Edit style profile →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab("refer")}
                  className="flex flex-col items-start justify-between gap-4 rounded-ui border border-line bg-brand p-6 text-left text-white transition-colors hover:bg-brand-hover"
                >
                  <span className="font-sans text-xs text-on-brand-muted">
                    Refer & Earn
                  </span>
                  <span className="font-sans text-3xl font-medium text-white">
                    {formatNaira(referral.creditEarned)}
                  </span>
                  <span className="font-sans text-xs font-medium text-white underline underline-offset-4">
                    Share invite code →
                  </span>
                </button>
              </div>

              {orders[0] && (
                <div className="rounded-ui border border-line bg-surface p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <p className="font-sans text-xs text-muted">
                        Latest Order
                      </p>
                      <h2 className="font-sans text-2xl font-medium text-ink">
                        Order #{orders[0].id}
                      </h2>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-ui bg-brand px-3 py-1 font-sans text-xs text-white">
                        {orders[0].status}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedOrderId(orders[0].id);
                          setTab("orders");
                        }}
                        className="rounded-ui border border-line px-4 py-2 font-sans text-xs text-ink hover:border-brand"
                      >
                        Track Package
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 font-sans text-[14px] text-muted">
                    {orders[0].eta} · {orders[0].deliveryAddress}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 2. ORDERS & TRACKING */}
          {activeTab === "orders" && (
            <div className="flex flex-col gap-6">
              {orders.map((order) => {
                const isExpanded = expandedOrderId === order.id;

                return (
                  <article
                    key={order.id}
                    className="rounded-ui border border-line bg-surface p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-sans text-2xl font-medium text-ink">
                            Order #{order.id}
                          </h2>
                          <span
                            className={`rounded-ui px-3 py-1 font-sans text-xs ${
                              order.status === "Delivered"
                                ? "border border-line bg-surface-muted text-ink"
                                : "bg-brand text-white"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-muted">
                          Placed on {order.date} · Tracking ID:{" "}
                          {order.trackingNumber}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="font-sans text-xl font-medium text-ink">
                          {formatNaira(order.total)}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedOrderId((prev) =>
                              prev === order.id ? null : order.id,
                            )
                          }
                          className="rounded-ui border border-brand bg-surface px-4 py-2.5 font-sans text-xs text-brand transition-colors hover:bg-brand hover:text-white"
                        >
                          {isExpanded ? "Hide Tracking" : "Track Order"}
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {order.items.map((item, idx) => (
                        <Link
                          key={`${order.id}-${idx}`}
                          to={`/product/${item.id}`}
                          className="flex items-center gap-4 rounded-ui border border-line p-3 transition-colors hover:border-brand"
                        >
                          <div className="h-20 w-16 shrink-0 overflow-hidden rounded-ui bg-card">
                            <img
                              src={item.image}
                              alt={item.title}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-sans text-base font-medium text-ink">
                              {item.title}
                            </p>
                            <p className="font-sans text-xs text-muted">
                              Size {item.size} · Qty {item.quantity}
                            </p>
                            <p className="mt-1 font-sans text-[14px] font-medium text-ink">
                              {formatNaira(item.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {isExpanded && (
                      <div className="mt-6 rounded-ui border border-line bg-surface-muted p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                          <p className="font-sans text-xs font-medium text-ink">
                            Delivery Status: {order.eta}
                          </p>
                          <p className="font-sans text-xs text-muted">
                            Destination: {order.deliveryAddress}
                          </p>
                        </div>

                        <ol className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
                          {order.trackingSteps.map((step, stepIdx) => (
                            <li
                              key={stepIdx}
                              className="flex items-start gap-3 md:flex-col"
                            >
                              <span
                                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-ui border text-xs ${
                                  step.completed
                                    ? "border-brand bg-brand text-white"
                                    : "border-line bg-surface text-muted"
                                }`}
                              >
                                {step.completed ? "✓" : stepIdx + 1}
                              </span>
                              <div>
                                <p
                                  className={`font-sans text-[14px] font-medium ${
                                    step.completed ? "text-ink" : "text-muted"
                                  }`}
                                >
                                  {step.label}
                                </p>
                                <p className="mt-0.5 font-sans text-xs text-muted">
                                  {step.time}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* 3. FAVOURITES */}
          {activeTab === "favourites" && (
            <div>
              {favouriteProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-x-card-x gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {favouriteProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      badge={product.badge}
                      title={product.title}
                      category={product.category}
                      fit={product.fit}
                      price={product.price}
                      image={product.images[0]}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center rounded-ui border border-line bg-surface-muted py-16 text-center">
                  <p className="eyebrow-label">0 Saved Pieces</p>
                  <h2 className="mt-2 font-sans text-3xl font-medium text-ink">
                    Your favourites list is empty
                  </h2>
                  <p className="mt-2 max-w-md font-sans text-[14px] leading-[20px] text-muted">
                    Tap the heart icon on any Vechinero garment to save it here
                    for later.
                  </p>
                  <Button variant="green" to="/shop" className="mt-8">
                    Explore Pieces
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* 4. LET'S STYLE YOU */}
          {activeTab === "styling" && (
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
              <form
                onSubmit={handleStyleSubmit}
                className="flex flex-col gap-6 rounded-ui border border-line bg-surface p-6 sm:p-8"
              >
                <div>
                  <p className="eyebrow-label">Lagos Atelier Concierge</p>
                  <h2 className="mt-1 font-sans text-3xl font-medium text-ink">
                    Let’s Style You
                  </h2>
                  <p className="mt-2 font-sans text-[14px] leading-[20px] text-muted">
                    Tell us your silhouette preferences and our stylists will
                    curate pieces tailored to your proportions and calendar.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <label className="font-sans text-xs text-muted">
                    Style Aesthetic
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {aesthetics.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() =>
                          setStyleForm((prev) => ({ ...prev, aesthetic: item }))
                        }
                        className={`rounded-ui border px-4 py-3 text-left font-sans text-[14px] transition-colors ${
                          styleForm.aesthetic === item
                            ? "border-brand bg-brand text-white"
                            : "border-line bg-surface text-ink hover:border-brand"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <label className="font-sans text-xs text-muted">
                    Preferred Silhouette Fit
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {fitOptions.map((fit) => (
                      <button
                        key={fit}
                        type="button"
                        onClick={() =>
                          setStyleForm((prev) => ({ ...prev, fit }))
                        }
                        className={`rounded-ui border px-4 py-2.5 font-sans text-xs transition-colors ${
                          styleForm.fit === fit
                            ? "border-brand bg-brand text-white"
                            : "border-line bg-surface text-brand hover:border-brand"
                        }`}
                      >
                        {fit}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="top-size"
                      className="font-sans text-xs text-muted"
                    >
                      Top Size
                    </label>
                    <select
                      id="top-size"
                      value={styleForm.topSize}
                      onChange={(e) =>
                        setStyleForm((prev) => ({
                          ...prev,
                          topSize: e.target.value,
                        }))
                      }
                      className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                    >
                      {["S", "M", "L", "XL"].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="bottom-size"
                      className="font-sans text-xs text-muted"
                    >
                      Waist Size
                    </label>
                    <select
                      id="bottom-size"
                      value={styleForm.bottomSize}
                      onChange={(e) =>
                        setStyleForm((prev) => ({
                          ...prev,
                          bottomSize: e.target.value,
                        }))
                      }
                      className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                    >
                      {["28", "30", "32", "34", "36"].map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="style-occasion"
                      className="font-sans text-xs text-muted"
                    >
                      Occasion
                    </label>
                    <input
                      id="style-occasion"
                      type="text"
                      value={styleForm.occasion}
                      onChange={(e) =>
                        setStyleForm((prev) => ({
                          ...prev,
                          occasion: e.target.value,
                        }))
                      }
                      className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="style-notes"
                    className="font-sans text-xs text-muted"
                  >
                    Notes for your stylist
                  </label>
                  <textarea
                    id="style-notes"
                    rows={3}
                    value={styleForm.notes}
                    onChange={(e) =>
                      setStyleForm((prev) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                    className="rounded-ui border border-line bg-input p-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="h-12 rounded-ui bg-brand px-6 font-sans text-[14px] text-white transition-colors hover:bg-brand-hover"
                  >
                    Save Style Profile
                  </button>
                </div>
              </form>

              <div className="flex flex-col gap-6">
                <div>
                  <p className="eyebrow-label">Curated For You</p>
                  <h3 className="mt-1 font-sans text-2xl font-medium text-ink">
                    Recommended in {styleForm.fit} Fit
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-x-card-x gap-y-8 sm:grid-cols-2">
                  {fallbackCurated.map((item) => (
                    <ProductCard
                      key={item.id}
                      id={item.id}
                      badge={item.badge}
                      title={item.title}
                      category={item.category}
                      fit={item.fit}
                      price={item.price}
                      image={item.images[0]}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. REFER & EARN */}
          {activeTab === "refer" && (
            <div className="flex flex-col gap-8">
              <div className="rounded-ui bg-brand p-6 text-white sm:p-10">
                <p className="font-sans text-xs tracking-[0.01em] text-on-brand-muted">
                  Vechinero Circle Rewards
                </p>
                <h2 className="mt-2 font-sans text-3xl font-medium sm:text-5xl">
                  Give ₦10,000, Earn ₦10,000
                </h2>
                <p className="mt-3 max-w-xl font-sans text-[14px] leading-[22px] text-on-brand-muted">
                  Invite friends to shop Vechinero. They receive ₦10,000 off
                  their first order, and you receive ₦10,000 store credit once
                  their order ships.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center justify-between gap-3 rounded-ui border border-white/25 bg-brand-accent p-4">
                    <div>
                      <p className="font-sans text-[11px] text-on-brand-muted">
                        Your Code
                      </p>
                      <p className="font-sans text-base font-medium tracking-[0.06em]">
                        {referral.code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(referral.code, "code")}
                      className="rounded-ui bg-surface px-4 py-2 font-sans text-xs font-medium text-brand hover:bg-surface-muted"
                    >
                      {copiedType === "code" ? "Copied!" : "Copy Code"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-ui border border-white/25 bg-brand-accent p-4">
                    <div className="min-w-0">
                      <p className="font-sans text-[11px] text-on-brand-muted">
                        Invite Link
                      </p>
                      <p className="truncate font-sans text-[14px]">
                        https://vechinero.com/invite/{referral.code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `https://vechinero.com/invite/${referral.code}`,
                          "link",
                        )
                      }
                      className="shrink-0 rounded-ui bg-surface px-4 py-2 font-sans text-xs font-medium text-brand hover:bg-surface-muted"
                    >
                      {copiedType === "link" ? "Copied!" : "Copy Link"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-x-card-x gap-y-4 sm:grid-cols-3">
                <div className="rounded-ui border border-line bg-surface-muted p-6">
                  <p className="font-sans text-xs text-muted">
                    Friends Invited
                  </p>
                  <p className="mt-2 font-sans text-3xl font-medium text-ink">
                    {referral.invitedCount}
                  </p>
                </div>
                <div className="rounded-ui border border-line bg-surface-muted p-6">
                  <p className="font-sans text-xs text-muted">
                    Completed Orders
                  </p>
                  <p className="mt-2 font-sans text-3xl font-medium text-ink">
                    {referral.completedCount}
                  </p>
                </div>
                <div className="rounded-ui border border-line bg-surface-muted p-6">
                  <p className="font-sans text-xs text-muted">
                    Credit Available
                  </p>
                  <p className="mt-2 font-sans text-3xl font-medium text-brand">
                    {formatNaira(referral.creditEarned)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 6. SETTINGS */}
          {activeTab === "settings" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <form
                onSubmit={handleSettingsSubmit}
                noValidate
                className="flex flex-col gap-5 rounded-ui border border-line bg-surface p-6"
              >
                <h2 className="font-sans text-2xl font-medium text-ink">
                  Profile & Location
                </h2>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="settings-name"
                    className="font-sans text-xs text-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="settings-name"
                    type="text"
                    value={settingsForm.name}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="settings-email"
                    className="font-sans text-xs text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="settings-email"
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="settings-phone"
                    className="font-sans text-xs text-muted"
                  >
                    Phone Number
                  </label>
                  <input
                    id="settings-phone"
                    type="tel"
                    value={settingsForm.phone}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="settings-location"
                    className="font-sans text-xs text-muted"
                  >
                    Delivery Location
                  </label>
                  <select
                    id="settings-location"
                    value={
                      availableLocations.includes(settingsForm.location)
                        ? settingsForm.location
                        : "CUSTOM"
                    }
                    onChange={(e) => {
                      if (e.target.value !== "CUSTOM") {
                        setSettingsForm((prev) => ({
                          ...prev,
                          location: e.target.value,
                        }));
                      }
                    }}
                    className="h-11 rounded-ui border border-line bg-input px-3 font-sans text-[14px] text-ink outline-none focus:border-brand"
                  >
                    {availableLocations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                    {!availableLocations.includes(settingsForm.location) && (
                      <option value="CUSTOM">{settingsForm.location}</option>
                    )}
                  </select>
                </div>

                <div className="mt-2">
                  <button
                    type="submit"
                    className="h-12 rounded-ui bg-brand px-6 font-sans text-[14px] text-white transition-colors hover:bg-brand-hover"
                  >
                    Save Changes
                  </button>
                </div>
              </form>

              <div className="flex flex-col justify-between gap-8 rounded-ui border border-line bg-surface p-6">
                <div>
                  <h2 className="font-sans text-2xl font-medium text-ink">
                    Notifications
                  </h2>

                  <div className="mt-6 flex flex-col divide-y divide-line">
                    {[
                      {
                        key: "dropAlerts",
                        title: "New Drop Alerts",
                        desc: "Early access before public Harmattan & capsule launches.",
                      },
                      {
                        key: "orderUpdates",
                        title: "Order & Delivery Updates",
                        desc: "Live dispatch and courier status for your orders.",
                      },
                      {
                        key: "editorialNotes",
                        title: "Lagos Editorial & Private Events",
                        desc: "Invitations to Victoria Island showings and house notes.",
                      },
                    ].map((pref) => (
                      <label
                        key={pref.key}
                        className="flex cursor-pointer items-center justify-between gap-4 py-4"
                      >
                        <div>
                          <p className="font-sans text-[14px] font-medium text-ink">
                            {pref.title}
                          </p>
                          <p className="font-sans text-[14px] leading-[20px] text-muted">
                            {pref.desc}
                          </p>
                        </div>

                        <input
                          type="checkbox"
                          checked={!!notifications[pref.key]}
                          onChange={(e) => {
                            updateNotifications({
                              [pref.key]: e.target.checked,
                            });
                            toast.info(
                              `${pref.title} ${e.target.checked ? "enabled" : "disabled"}.`,
                            );
                          }}
                          className="h-5 w-5 accent-[var(--brand-primary)]"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-line pt-6">
                  <p className="font-sans text-xs text-muted">
                    Signed in as {user.email} ({user.memberId})
                  </p>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-3 flex h-11 w-full items-center justify-center rounded-ui border border-line font-sans text-[14px] text-red-600 transition-colors hover:border-red-600"
                  >
                    Log out of Vechinero
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
