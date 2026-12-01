import { useEffect, useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

const categoryTabs = ["All", "Pants", "Shirts", "Hoodies", "Outerwear"];
const ITEMS_PER_PAGE = 6;

export default function ProductsPage({
  title = "All Products",
  defaultCategory = "All",
  onlyNewArrivals = false,
}) {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const [filterOpen, setFilterOpen] = useState(false);
  const [badgeFilter, setBadgeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("FEATURES");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setActiveCategory(defaultCategory);
    setBadgeFilter("All");
    setCurrentPage(1);
  }, [defaultCategory, onlyNewArrivals]);

  const baseProducts = onlyNewArrivals
    ? products.filter((product) => product.isNewArrival)
    : products;

  const filteredProducts = baseProducts.filter((product) => {
    const matchesCategory =
      activeCategory.toUpperCase() === "ALL" ||
      product.category.toUpperCase() === activeCategory.toUpperCase();

    const matchesBadge =
      badgeFilter.toUpperCase() === "ALL" ||
      (product.badge &&
        product.badge.toUpperCase() === badgeFilter.toUpperCase());

    return matchesCategory && matchesBadge;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "PRICE_LOW") return a.priceValue - b.priceValue;
    if (sortBy === "PRICE_HIGH") return b.priceValue - a.priceValue;
    return a.id - b.id;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(sortedProducts.length / ITEMS_PER_PAGE),
  );
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-surface pt-12 pb-20 lg:pt-[86px] lg:pb-[104px]">
      <div className="page-container">
        {/* Page Header */}
        <div className="flex max-w-[468px] flex-col items-start">
          <p className="eyebrow-label">Shop</p>
          <h1 className="font-sans text-3xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[75px]">
            {title}
          </h1>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap items-center gap-[10px] lg:mt-[29px]">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory.toUpperCase() === tab.toUpperCase();

            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveCategory(tab);
                  setCurrentPage(1);
                }}
                className={`min-w-[96px] rounded-ui border px-4 py-3.5 font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] transition-colors duration-200 sm:min-w-[108px] sm:py-4 sm:text-[16px] ${
                  isActive
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-brand hover:border-brand"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Filter & Sort Bar */}
        <div className="mt-10 flex min-h-[70px] flex-wrap items-center justify-between gap-4 border-y border-line py-[7px] lg:mt-[49px]">
          <button
            type="button"
            onClick={() => setFilterOpen((prev) => !prev)}
            className="flex items-center gap-[10px] py-3 font-sans text-[14px] leading-[20px] tracking-[0.01em] text-brand transition-opacity hover:opacity-75 sm:text-[16px]"
          >
            <svg
              className="h-6 w-6 text-placeholder"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.6}
            >
              <path strokeLinecap="round" d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            <span>Filter</span>
          </button>

          <div className="relative flex items-center gap-[10px] py-3">
            <label
              htmlFor="sort-products"
              className="font-sans text-[14px] leading-[20px] tracking-[0.01em] text-brand sm:text-[16px]"
            >
              Sort by
            </label>
            <div className="relative flex items-center">
              <select
                id="sort-products"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="cursor-pointer appearance-none bg-transparent pr-6 font-sans text-[14px] leading-[20px] tracking-[0.01em] text-brand outline-none sm:text-[16px]"
              >
                <option value="FEATURES">Featured</option>
                <option value="PRICE_LOW">Price: Low to High</option>
                <option value="PRICE_HIGH">Price: High to Low</option>
              </select>
              <svg
                className="pointer-events-none absolute right-0 h-4 w-4 text-placeholder"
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
            </div>
          </div>
        </div>

        {/* Collapsible Filter Options */}
        {filterOpen && (
          <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface-muted px-4 py-4">
            <span className="font-sans text-[13px] tracking-[0.01em] text-muted">
              Edition:
            </span>
            {["All", "New", "Limited"].map((badge) => (
              <button
                key={badge}
                type="button"
                onClick={() => {
                  setBadgeFilter(badge);
                  setCurrentPage(1);
                }}
                className={`rounded-ui border px-3 py-1.5 font-sans text-[13px] tracking-[0.01em] transition-colors ${
                  badgeFilter === badge
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink hover:border-brand"
                }`}
              >
                {badge}
              </button>
            ))}
          </div>
        )}

        {/* 3-Column Product Grid (Reduced column gap) */}
        {paginatedProducts.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-x-card-x gap-y-10 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-3 lg:gap-y-12">
              {paginatedProducts.map((product) => (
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

            {/* Pagination */}
            <nav
              aria-label="Product pagination"
              className="mt-12 flex flex-wrap items-center justify-center gap-2 lg:mt-[72px]"
            >
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex h-[44px] items-center justify-center rounded-ui border border-line bg-surface px-4 font-sans text-[13px] tracking-[0.01em] text-brand transition-colors hover:border-brand disabled:cursor-not-allowed disabled:opacity-40 sm:h-[48px] sm:px-5 sm:text-[14px]"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1;
                const isCurrent = page === currentPage;

                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex h-[44px] w-[44px] items-center justify-center rounded-ui border font-sans text-[13px] tracking-[0.01em] transition-colors sm:h-[48px] sm:w-[48px] sm:text-[14px] ${
                      isCurrent
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-surface text-brand hover:border-brand"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex h-[44px] items-center justify-center rounded-ui border border-line bg-surface px-4 font-sans text-[13px] tracking-[0.01em] text-brand transition-colors hover:border-brand disabled:cursor-not-allowed disabled:opacity-40 sm:h-[48px] sm:px-5 sm:text-[14px]"
              >
                Next
              </button>
            </nav>
          </>
        ) : (
          <div className="py-20 text-center">
            <p className="font-sans text-2xl text-ink">
              No pieces match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setBadgeFilter("All");
                setCurrentPage(1);
              }}
              className="mt-4 font-sans text-sm tracking-[0.01em] text-brand underline underline-offset-4"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
