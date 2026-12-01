import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { products } from "../data/products";

const popularTerms = [
  "Oversized Shirt",
  "Pants",
  "Hoodies",
  "Harmattan Edit",
  "Outerwear",
  "Linen",
  "Limited",
  "Lagos",
];

function SearchCardImage({ src, alt }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="aspect-[411/545] w-full overflow-hidden rounded-ui bg-card">
      {!imgError && (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </div>
  );
}

function HighlightMatch({ text, query }) {
  if (!query.trim()) return <span>{text}</span>;

  const lowerText = text.toLowerCase();
  const lowerQuery = query.trim().toLowerCase();
  const index = lowerText.indexOf(lowerQuery);

  if (index === -1) return <span className="text-muted">{text}</span>;

  const before = text.slice(0, index);
  const match = text.slice(index, index + lowerQuery.length);
  const after = text.slice(index + lowerQuery.length);

  return (
    <span>
      <span className="text-muted">{before}</span>
      <span className="font-medium text-ink">{match}</span>
      <span className="text-muted">{after}</span>
    </span>
  );
}

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [emptyError, setEmptyError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim().toLowerCase();

  const matchingProducts = trimmedQuery
    ? products.filter((item) => {
        const haystack = [
          item.title,
          item.category,
          item.fit,
          item.badge || "",
          ...(item.tags || []),
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(trimmedQuery);
      })
    : [];

  const topSuggestions = trimmedQuery
    ? Array.from(
        new Set([
          ...matchingProducts.map((p) => p.title),
          ...popularTerms.filter((term) =>
            term.toLowerCase().includes(trimmedQuery),
          ),
        ]),
      ).slice(0, 5)
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trimmedQuery) {
      setEmptyError(true);
      inputRef.current?.focus();
    }
  };

  const handleTermClick = (term) => {
    setQuery(term);
    setEmptyError(false);
  };

  const handleReset = () => {
    setQuery("");
    setEmptyError(false);
    inputRef.current?.focus();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface"
      role="dialog"
      aria-modal="true"
      aria-label="Search Vechinero"
    >
      {/* Top Bar */}
      <div className="shrink-0 border-b border-line bg-surface">
        <div className="page-container flex items-center justify-between gap-4 py-4 sm:py-5 lg:h-[104px]">
          <Link
            to="/"
            onClick={onClose}
            className="hidden shrink-0 flex-col items-center sm:flex"
          >
            <span className="font-sans text-lg font-bold tracking-[0.16em] uppercase text-ink lg:text-xl">
              VECHINERO
            </span>
            <span className="mt-0.5 block h-[2px] w-full bg-ink" />
          </Link>

          <form onSubmit={handleSubmit} className="w-full max-w-[680px] flex-1">
            <div
              className={`flex h-[48px] w-full items-center gap-3 rounded-ui border bg-input px-4 transition-colors ${
                emptyError
                  ? "border-red-600"
                  : "border-line focus-within:border-brand"
              }`}
            >
              <svg
                className="h-5 w-5 shrink-0 text-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <circle cx="11" cy="11" r="7.5" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (emptyError) setEmptyError(false);
                }}
                placeholder="Search pieces, silhouettes, drops..."
                className="h-full w-full bg-transparent font-sans text-[15px] text-ink placeholder:text-placeholder outline-none"
              />

              {query && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Clear search"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-ui text-muted transition-colors hover:bg-line hover:text-ink"
                >
                  <svg
                    className="h-4 w-4"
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
              )}
            </div>

            {emptyError && (
              <p className="mt-1.5 font-sans text-xs tracking-[0.03em] text-red-600">
                Please enter a keyword to search.
              </p>
            )}
          </form>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 font-sans text-[14px] tracking-[0.01em] text-ink transition-colors hover:text-brand"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="page-container flex flex-1 flex-col py-10 lg:py-16">
        {!trimmedQuery && (
          <div className="mx-auto w-full max-w-[680px]">
            <p className="eyebrow-label text-xs sm:text-[13px]">
              Popular Search Terms
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {popularTerms.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleTermClick(term)}
                  className="rounded-ui border border-line bg-surface px-4 py-2.5 font-sans text-xs tracking-[0.01em] text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white sm:text-sm"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {trimmedQuery && matchingProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
            <div>
              <p className="font-sans text-xs tracking-[0.01em] text-muted">
                Top Suggestions
              </p>

              <ul className="mt-5 flex flex-col gap-3.5">
                {topSuggestions.map((suggestion) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => handleTermClick(suggestion)}
                      className="text-left font-sans text-base leading-snug transition-opacity hover:opacity-75"
                    >
                      <HighlightMatch text={suggestion} query={query} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="font-sans text-xs tracking-[0.01em] text-muted">
                  Showing {Math.min(matchingProducts.length, 4)} of{" "}
                  {matchingProducts.length}{" "}
                  {matchingProducts.length === 1 ? "result" : "results"}
                </p>

                <Link
                  to="/shop"
                  onClick={onClose}
                  className="font-sans text-xs tracking-[0.01em] text-brand underline underline-offset-4 hover:text-brand-hover"
                >
                  View All in Shop
                </Link>
              </div>

              {/* Search Results Grid (Reduced column gap) */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-card-x sm:grid-cols-3 lg:grid-cols-4">
                {matchingProducts.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="group flex flex-col gap-3"
                  >
                    <SearchCardImage
                      src={product.images[0]}
                      alt={product.title}
                    />

                    <div className="flex flex-col gap-1">
                      <h3 className="font-sans text-base leading-snug font-medium text-ink transition-opacity group-hover:opacity-75 sm:text-lg">
                        {product.title}
                      </h3>
                      <p className="font-sans text-xs tracking-[0.01em] text-muted">
                        {product.category} · {product.fit}
                      </p>
                      <p className="font-sans text-sm font-medium tracking-[0.01em] text-muted">
                        {product.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {trimmedQuery && matchingProducts.length === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
            <svg
              className="h-12 w-12 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.3}
            >
              <circle cx="11" cy="11" r="7.5" />
              <path
                strokeLinecap="round"
                d="m20 20-3.5-3.5M8.5 8.5l5 5M13.5 8.5l-5 5"
              />
            </svg>

            <p className="eyebrow-label mt-5">No Results Found</p>

            <h2 className="mt-2 font-sans text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
              We couldn’t find anything for “{query.trim()}”
            </h2>

            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-muted sm:text-base">
              Check your spelling, try a shorter keyword, or explore our popular
              silhouettes below.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-ui bg-brand px-6 py-3.5 font-sans text-xs tracking-[0.01em] text-white transition-colors hover:bg-brand-hover sm:text-sm"
              >
                Clear Search
              </button>

              <Link
                to="/shop"
                onClick={onClose}
                className="rounded-ui border border-line bg-surface px-6 py-3.5 font-sans text-xs tracking-[0.01em] text-ink transition-colors hover:border-brand sm:text-sm"
              >
                Browse All Pieces
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
              {popularTerms.slice(0, 5).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleTermClick(term)}
                  className="rounded-ui border border-line bg-surface px-4 py-2 font-sans text-xs tracking-[0.01em] text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
