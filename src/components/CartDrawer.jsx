import { useEffect, useState } from "react";
import { Link } from "react-router";
import { formatNaira, useCart } from "../context/CartContext";

function DrawerItemImage({ src, alt }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="aspect-[231/307] w-[110px] shrink-0 overflow-hidden rounded-ui bg-card sm:w-[231px]">
      {!imgError && (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center"
        />
      )}
    </div>
  );
}

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    cartCount,
    cartSubtotal,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeCart();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Dimmed Blur Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/20 backdrop-blur-[0.9px]"
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[605px] flex-col bg-surface shadow-2xl">
        {/* Header */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-sans text-2xl leading-[1.2] font-medium tracking-[0.01em] text-ink sm:text-[32px]">
              Your Bag ({cartCount})
            </h2>

            <button
              type="button"
              onClick={closeCart}
              aria-label="Close bag"
              className="flex h-9 w-9 items-center justify-center rounded-ui bg-surface-muted text-ink transition-colors hover:bg-line"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            </button>
          </div>

          <div className="mt-6 border-b border-line" />
        </div>

        {/* Drawer Body */}
        {cartItems.length > 0 ? (
          <div className="flex flex-1 flex-col justify-between gap-8 overflow-y-auto p-6">
            {/* Items List */}
            <div className="flex flex-col gap-8">
              {cartItems.map((item) => (
                <div key={item.key} className="flex items-start gap-5 sm:gap-8">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={closeCart}
                    className="shrink-0"
                  >
                    <DrawerItemImage src={item.image} alt={item.title} />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-5 sm:gap-8">
                    {/* Title & Meta */}
                    <div className="flex flex-col gap-2 sm:gap-4">
                      <Link to={`/product/${item.id}`} onClick={closeCart}>
                        <h3 className="font-sans text-xl leading-snug font-medium text-ink transition-opacity hover:opacity-75 sm:text-[36px] sm:leading-[48px]">
                          {item.title}
                        </h3>
                      </Link>

                      <div className="flex flex-wrap items-center gap-2 font-sans text-[13px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                        <span>Size {item.size}</span>
                        {item.color && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.color}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Line Total */}
                    <p className="font-sans text-lg leading-[30px] font-medium tracking-[0.01em] text-muted sm:text-[24px]">
                      {formatNaira(item.unitPrice * item.quantity)}
                    </p>

                    {/* Quantity + Trash Row */}
                    <div className="flex items-stretch gap-3 sm:gap-4">
                      <div className="flex h-[56px] flex-1 items-center justify-between rounded-ui border border-line bg-surface px-4 sm:h-[78px]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center text-muted transition-colors hover:text-ink disabled:opacity-35"
                        >
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                          >
                            <path strokeLinecap="round" d="M5 12h14" />
                          </svg>
                        </button>

                        <span className="font-sans text-lg leading-[30px] tracking-[0.01em] text-brand sm:text-[24px]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center text-muted transition-colors hover:text-ink"
                        >
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                          >
                            <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                          </svg>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.title} from bag`}
                        className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-ui border border-line bg-surface text-red-600 transition-colors hover:border-red-600 sm:h-[78px]"
                      >
                        <svg
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.6}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Summary & Actions */}
            <div className="mt-auto border-t border-line pt-6 sm:pt-9">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                    Subtotal
                  </span>
                  <span className="font-sans text-xl leading-[30px] font-medium tracking-[0.01em] text-muted sm:text-[24px]">
                    {formatNaira(cartSubtotal)}
                  </span>
                </div>

                <p className="font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                  Shipping and taxes calculated at checkout.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="flex h-[60px] w-full items-center justify-center rounded-ui border border-line bg-surface px-4 font-sans text-lg leading-[30px] tracking-[0.01em] text-ink transition-colors hover:border-brand sm:h-[78px] sm:text-[24px]"
                >
                  View Bag
                </Link>

                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="flex h-[60px] w-full items-center justify-center rounded-ui border border-line bg-brand px-4 font-sans text-lg leading-[30px] tracking-[0.01em] text-white transition-colors hover:bg-brand-hover sm:h-[78px] sm:text-[24px]"
                >
                  Checkout {formatNaira(cartSubtotal)}
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Empty Bag Drawer State */
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <svg
              className="h-12 w-12 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7.5h12l1 12.5H5L6 7.5Z"
              />
              <path strokeLinecap="round" d="M9 7.5V6a3 3 0 0 1 6 0v1.5" />
            </svg>

            <p className="eyebrow-label mt-5">0 Items</p>
            <h3 className="mt-2 font-sans text-3xl font-medium text-ink">
              Your bag is empty
            </h3>
            <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-muted sm:text-base">
              Explore our sculpted silhouettes and latest drops tailored in
              Lagos.
            </p>

            <Link
              to="/new-arrivals"
              onClick={closeCart}
              className="mt-8 flex h-[60px] w-full items-center justify-center rounded-ui bg-brand px-6 font-sans text-base tracking-[0.01em] text-white transition-colors hover:bg-brand-hover sm:h-[70px] sm:text-lg"
            >
              Explore New Arrivals
            </Link>

            <Link
              to="/shop"
              onClick={closeCart}
              className="mt-4 font-sans text-sm tracking-[0.01em] text-ink underline underline-offset-4 hover:text-brand"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
