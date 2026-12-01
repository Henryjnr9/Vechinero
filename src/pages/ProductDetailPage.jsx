import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router";
import { useCart } from "../context/CartContext";
import { useAccount } from "../context/AccountContext";
import { useToast } from "../context/ToastContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

const colors = ["Brown", "Black", "Grey"];
const sizes = ["S", "M", "L", "XL"];

const accordions = [
  {
    id: "details",
    title: "Details",
    content:
      "Cut from 280gsm brushed cotton-linen blend in Lagos. Features dropped shoulders, concealed corozo nut buttons, and reinforced single-needle topstitching.",
  },
  {
    id: "delivery",
    title: "Delivery & Returns",
    content:
      "Same-day dispatch within Lagos (1–2 business days). Nationwide delivery takes 3–5 business days. Complimentary returns and size exchanges within 14 days in unworn condition.",
  },
  {
    id: "fit",
    title: "Fit & Sizing",
    content:
      "Designed for an intentional oversized drape. Take your usual size for the intended silhouette, or size down for a closer tailored fit. Model is 6'1\" wearing size L.",
  },
];

function GalleryImage({ src, alt, className = "" }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`w-full overflow-hidden bg-card ${className}`}>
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

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isFavourite, toggleFavourite } = useAccount();
  const { toast } = useToast();

  const product =
    products.find((item) => String(item.id) === String(id)) || products[0];

  const galleryImages = (product.images || []).slice(0, 4);

  const wearItWithProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const wishlisted = isFavourite(product.id);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setSelectedColor(null);
    setSelectedSize(null);
    setQuantity(1);
    setAddedToCart(false);
    setOpenAccordion(null);
  }, [id]);

  useEffect(() => {
    if (!sizeGuideOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSizeGuideOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [sizeGuideOpen]);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedToCart(true);
    toast.success(
      `${product.title} (Size ${selectedSize}) added to bag.`,
      "Added to Bag",
    );
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlistToggle = () => {
    toggleFavourite(product.id);
    if (!wishlisted) {
      toast.success(`${product.title} saved to Favourites.`, "Saved");
    } else {
      toast.info(`${product.title} removed from Favourites.`, "Removed");
    }
  };

  return (
    <section className="w-full bg-surface pt-10 pb-20 lg:pt-[86px] lg:pb-[140px]">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 font-sans text-[13px] leading-[20px] tracking-[0.01em] sm:text-[16px]"
        >
          <Link
            to="/"
            className="text-footer-legal transition-colors hover:text-ink"
          >
            Home
          </Link>
          <span className="text-muted">/</span>
          <Link
            to="/shop"
            className="text-footer-legal transition-colors hover:text-ink"
          >
            Shop
          </Link>
          <span className="text-muted">/</span>
          <Link
            to={`/${product.category.toLowerCase()}`}
            className="text-footer-legal transition-colors hover:text-ink"
          >
            {product.category}
          </Link>
          <span className="text-muted">/</span>
          <span className="text-muted">{product.title}</span>
        </nav>

        {/* Main Product Section */}
        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:mt-[52px] lg:grid-cols-[minmax(0,680fr)_minmax(0,546fr)] lg:gap-[54px]">
          {/* Left: Dynamic 1–4 Image Gallery */}
          <div
            className={`grid gap-0 overflow-hidden rounded-ui ${
              galleryImages.length === 1
                ? "grid-cols-1"
                : "grid-cols-[277fr_403fr]"
            }`}
          >
            {galleryImages.map((src, index) => {
              let heightClass = "h-[220px] sm:h-[340px] lg:h-[481px]";

              if (galleryImages.length === 1) {
                heightClass = "h-[420px] sm:h-[580px] lg:h-[820px]";
              } else if (galleryImages.length === 2) {
                heightClass = "h-[320px] sm:h-[460px] lg:h-[680px]";
              } else if (galleryImages.length === 3 && index === 2) {
                heightClass = "col-span-2 h-[260px] sm:h-[380px] lg:h-[481px]";
              }

              return (
                <GalleryImage
                  key={`${product.id}-${index}-${src}`}
                  src={src}
                  alt={`${product.title} view ${index + 1}`}
                  className={heightClass}
                />
              );
            })}
          </div>

          {/* Right: Product Information & Controls */}
          <div className="flex w-full flex-col gap-9 lg:gap-[46px]">
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-2 font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.fit}</span>
              </div>

              <h1 className="font-sans text-4xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[75px]">
                {product.title}
              </h1>

              <div className="flex flex-col gap-2 pt-1 sm:gap-4">
                <p className="font-sans text-2xl font-medium tracking-[0.01em] text-muted sm:text-[32px] sm:leading-[40px]">
                  {product.price}
                </p>
                <p className="font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                  Tax included.
                </p>
              </div>
            </div>

            {/* Color Selector */}
            <div className="flex flex-col gap-[14px]">
              <p className="font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                Color
              </p>
              <div className="flex flex-wrap items-center gap-[10px]">
                {colors.map((color) => {
                  const isSelected = selectedColor === color;

                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`h-[52px] min-w-[108px] rounded-ui border px-4 font-sans text-[14px] leading-[20px] tracking-[0.01em] transition-colors duration-200 sm:text-[16px] ${
                        isSelected
                          ? "border-brand bg-brand text-white"
                          : "border-line bg-surface text-brand hover:border-brand"
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between gap-4 font-sans text-[14px] leading-[20px] tracking-[0.01em] text-muted sm:text-[16px]">
                <span>Size</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Size Guide
                </button>
              </div>

              <div className="grid grid-cols-4 gap-[10px]">
                {sizes.map((size) => {
                  const isSelected = selectedSize === size;

                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-[52px] rounded-ui border px-4 font-sans text-[14px] leading-[20px] tracking-[0.01em] transition-colors duration-200 sm:text-[16px] ${
                        isSelected
                          ? "border-brand bg-brand text-white"
                          : "border-line bg-surface text-brand hover:border-brand"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart + Wishlist Row */}
            <div className="flex items-stretch gap-3 sm:gap-4">
              <div className="flex h-[64px] w-[124px] shrink-0 items-center justify-between rounded-ui border border-line bg-surface px-4 sm:h-[78px] sm:w-[137px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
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
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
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
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className={`flex h-[64px] flex-1 items-center justify-center rounded-ui border px-4 font-sans text-base leading-[30px] tracking-[0.01em] transition-colors duration-200 sm:h-[78px] sm:text-[24px] ${
                  selectedSize
                    ? "border-brand bg-brand text-white hover:bg-brand-hover"
                    : "cursor-not-allowed border-line bg-line text-brand"
                }`}
              >
                {!selectedSize
                  ? "Select Size first"
                  : addedToCart
                    ? "Added to Cart"
                    : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={handleWishlistToggle}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={wishlisted}
                className="flex h-[64px] w-[56px] shrink-0 items-center justify-center rounded-ui border border-line bg-surface text-ink transition-colors hover:border-brand sm:h-[78px]"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill={wishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <path
                    className={wishlisted ? "text-brand" : "text-ink"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 20.5s-7.5-4.8-9.5-9.4C1 7.6 3.2 4.5 6.8 4.5c2.1 0 3.9 1.1 5.2 2.8 1.3-1.7 3.1-2.8 5.2-2.8 3.6 0 5.8 3.1 4.3 6.6-2 4.6-9.5 9.4-9.5 9.4Z"
                  />
                </svg>
              </button>
            </div>

            {/* Accordion Details */}
            <div className="flex flex-col">
              {accordions.map((item, idx) => {
                const isOpen = openAccordion === item.id;
                const isLast = idx === accordions.length - 1;

                return (
                  <div
                    key={item.id}
                    className={`border-t border-line ${isLast ? "border-b" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                      aria-expanded={isOpen}
                      className="flex min-h-[66px] w-full items-center justify-between px-4 py-4 text-left"
                    >
                      <span className="font-sans text-[14px] leading-[20px] tracking-[0.01em] text-brand sm:text-[16px]">
                        {item.title}
                      </span>
                      <svg
                        className={`h-4 w-4 text-placeholder transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m6 9 6 6 6-6"
                        />
                      </svg>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-5 font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                        {item.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Wear It With Section */}
        <div className="mt-16 lg:mt-[115px]">
          <h2 className="font-sans text-3xl font-medium text-ink sm:text-4xl lg:text-[48px] lg:leading-[64px]">
            Wear it with
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-x-card-x gap-y-10 sm:grid-cols-2 lg:mt-[52px] lg:grid-cols-3">
            {wearItWithProducts.map((item) => (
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

      {/* Size Guide Modal */}
      {sizeGuideOpen &&
        createPortal(
          <div
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Size Guide"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-ui border border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h3 className="font-sans text-2xl font-medium text-ink">
                  Size Guide
                </h3>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="font-sans text-sm tracking-[0.01em] text-muted hover:text-ink"
                >
                  Close
                </button>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left font-sans text-sm">
                  <thead>
                    <tr className="border-b border-line text-xs tracking-[0.01em] text-muted">
                      <th className="py-3 pr-4 font-normal">Size</th>
                      <th className="py-3 pr-4 font-normal">Chest (in)</th>
                      <th className="py-3 pr-4 font-normal">Shoulder (in)</th>
                      <th className="py-3 font-normal">Length (in)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line text-ink">
                    {[
                      ["S", "42", "20", "28.5"],
                      ["M", "44", "21", "29.5"],
                      ["L", "46", "22", "30.5"],
                      ["XL", "48", "23", "31.5"],
                    ].map(([size, chest, shoulder, length]) => (
                      <tr key={size}>
                        <td className="py-3 pr-4 font-medium">{size}</td>
                        <td className="py-3 pr-4">{chest}</td>
                        <td className="py-3 pr-4">{shoulder}</td>
                        <td className="py-3">{length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
