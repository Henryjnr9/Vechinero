import { useState } from "react";
import { Link } from "react-router";
import { formatNaira, useCart } from "../context/CartContext";
import { products } from "../data/products";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";

function CartItemImage({ src, alt }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="aspect-[231/307] w-full shrink-0 overflow-hidden rounded-ui bg-card sm:w-[231px]">
      {!imgError && (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      )}
    </div>
  );
}

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal } = useCart();
  const recommendedProducts = products.slice(0, 3);

  return (
    <section className="w-full bg-surface pt-12 pb-20 lg:pt-[86px] lg:pb-[168px]">
      <div className="page-container">
        {/* Page Header */}
        <div className="flex max-w-[468px] flex-col items-start">
          <p className="eyebrow-label">Step 1 of 2</p>
          <h1 className="font-sans text-3xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[75px]">
            Your Bag
          </h1>
        </div>

        {cartItems.length > 0 ? (
          /* Populated Cart */
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-[75px] lg:grid-cols-[minmax(0,725fr)_minmax(0,510fr)] lg:gap-[45px]">
            {/* Left Column: Cart Items */}
            <div className="flex flex-col gap-8">
              {cartItems.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col gap-6 border-b border-line pb-8 last:border-b-0 last:pb-0 sm:flex-row sm:gap-8"
                >
                  <Link to={`/product/${item.id}`} className="shrink-0">
                    <CartItemImage src={item.image} alt={item.title} />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-6 sm:min-h-[307px]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-4">
                        <Link to={`/product/${item.id}`}>
                          <h2 className="font-sans text-2xl font-medium text-ink transition-opacity hover:opacity-75 sm:text-[36px] sm:leading-[48px]">
                            {item.title}
                          </h2>
                        </Link>

                        <div className="flex flex-wrap items-center gap-4 font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                          <span>{item.category || "Apparel"}</span>
                          <span aria-hidden="true">·</span>
                          <span>Size {item.size}</span>
                          {item.color && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.color}</span>
                            </>
                          )}
                        </div>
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

                    <div className="flex items-center justify-between gap-6">
                      <div className="flex h-[56px] w-[150px] items-center justify-between rounded-ui border border-line bg-surface px-4 sm:h-[78px] sm:w-[170px]">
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

                      <p className="font-sans text-xl leading-[30px] font-medium tracking-[0.01em] text-muted sm:text-[24px]">
                        {formatNaira(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary */}
            <aside className="flex w-full flex-col gap-8 rounded-ui bg-input p-6">
              <h2 className="font-sans text-[20px] leading-[27px] font-medium text-ink">
                Order Summary
              </h2>

              <div className="flex flex-col gap-4 font-sans text-[16px] leading-[20px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium tracking-[0.01em] text-muted">
                    {formatNaira(cartSubtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Delivery</span>
                  <span className="font-medium tracking-[0.01em] text-muted">
                    Free
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Tax</span>
                  <span className="font-medium tracking-[0.01em] text-muted">
                    Included
                  </span>
                </div>
              </div>

              <div className="border-t border-placeholder" />

              <div className="flex items-center justify-between gap-4">
                <span className="font-sans text-2xl leading-[32px] font-normal text-ink">
                  Subtotal
                </span>
                <span className="font-sans text-2xl leading-[30px] font-medium tracking-[0.01em] text-ink">
                  {formatNaira(cartSubtotal)}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  to="/checkout"
                  className="flex h-[60px] w-full items-center justify-center rounded-ui border border-line bg-brand px-4 font-sans text-[15px] leading-[20px] tracking-[0.01em] text-white transition-colors hover:bg-brand-hover sm:h-[68px] sm:text-[16px]"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to="/shop"
                  className="flex h-[60px] w-full items-center justify-center rounded-ui px-4 font-sans text-[15px] leading-[20px] tracking-[0.01em] text-ink transition-opacity hover:opacity-70 sm:h-[68px] sm:text-[16px]"
                >
                  Continue to Shopping
                </Link>
              </div>
            </aside>
          </div>
        ) : (
          /* Empty Cart State */
          <>
            <div className="mt-10 flex flex-col items-center border-y border-line py-16 text-center sm:py-24 lg:mt-[64px]">
              <svg
                className="h-14 w-14 text-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 7.5h12l1 12.5H5L6 7.5Z"
                />
                <path strokeLinecap="round" d="M9 7.5V6a3 3 0 0 1 6 0v1.5" />
              </svg>

              <p className="eyebrow-label mt-6">0 Items in Your Bag</p>

              <h2 className="mt-2 font-sans text-3xl font-medium text-ink sm:text-5xl">
                Your bag is currently empty
              </h2>

              <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-muted">
                Discover sculpted silhouettes, heavyweight cottons, and our
                latest drops tailored in Lagos.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
                <Button variant="green" to="/new-arrivals">
                  Explore New Arrivals
                </Button>

                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center rounded-ui border border-line bg-surface px-8 py-5 font-sans text-base font-normal text-ink transition-colors hover:border-brand sm:px-10 sm:py-6 sm:text-[20px] lg:px-[54px] lg:py-[32px] lg:text-[24px] lg:leading-[30px]"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Recommended Pieces (Reduced column gap) */}
            <div className="mt-16 lg:mt-[96px]">
              <h2 className="font-sans text-3xl font-medium text-ink sm:text-4xl lg:text-[42px]">
                Recommended pieces
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-x-card-x gap-y-10 sm:grid-cols-2 lg:mt-[44px] lg:grid-cols-3">
                {recommendedProducts.map((item) => (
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
          </>
        )}
      </div>
    </section>
  );
}
