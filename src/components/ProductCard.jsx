import { useState } from "react";
import { Link } from "react-router";
import { useAccount } from "../context/AccountContext";
import { useToast } from "../context/ToastContext";

export default function ProductCard({
  id,
  title = "Bone Oversized Shirt",
  category = "Shirts",
  fit = "Oversized",
  price = "₦68,000",
  image = "/landing page/arrival-1.jpeg",
  badge = null,
  to,
  className = "",
}) {
  const [imgError, setImgError] = useState(false);
  const { isFavourite, toggleFavourite } = useAccount();
  const { toast } = useToast();

  const wishlisted = id ? isFavourite(id) : false;
  const productLink = to || (id ? `/product/${id}` : "/shop");

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!id) return;

    toggleFavourite(id);
    if (!wishlisted) {
      toast.success(`${title} saved to Favourites.`, "Saved");
    } else {
      toast.info(`${title} removed from Favourites.`, "Removed");
    }
  };

  return (
    <article
      className={`group relative flex w-full flex-col gap-6 ${className}`}
    >
      {/* Image Box */}
      <div className="relative aspect-[411/545] w-full overflow-hidden rounded-ui bg-card">
        <Link to={productLink} className="block h-full w-full">
          {!imgError && (
            <img
              src={image}
              alt={title}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </Link>

        {/* Top-Left Badge */}
        {badge && (
          <span className="pointer-events-none absolute top-0 left-0 border border-line bg-surface px-2 py-2 font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-muted sm:text-[16px]">
            {badge}
          </span>
        )}

        {/* Top-Right Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={
            wishlisted
              ? `Remove ${title} from wishlist`
              : `Save ${title} to wishlist`
          }
          aria-pressed={wishlisted}
          className="absolute top-0 right-0 flex h-[40px] w-[40px] items-center justify-center border border-line bg-surface p-2 text-muted transition-colors duration-200 hover:text-brand"
        >
          <svg
            className="h-[24px] w-[24px]"
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.6}
          >
            <path
              className={wishlisted ? "text-brand" : ""}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 20.5s-7.5-4.8-9.5-9.4C1 7.6 3.2 4.5 6.8 4.5c2.1 0 3.9 1.1 5.2 2.8 1.3-1.7 3.1-2.8 5.2-2.8 3.6 0 5.8 3.1 4.3 6.6-2 4.6-9.5 9.4-9.5 9.4Z"
            />
          </svg>
        </button>
      </div>

      {/* Product Info Row */}
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-1 flex-col gap-2">
          <Link to={productLink}>
            <h3 className="font-sans text-[20px] leading-[32px] font-medium text-ink transition-opacity duration-200 hover:opacity-75 sm:text-[24px]">
              {title}
            </h3>
          </Link>

          <div className="flex flex-wrap items-center gap-2 font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-muted sm:text-[16px]">
            <span>{category}</span>
            {fit && (
              <>
                <span aria-hidden="true">·</span>
                <span>{fit}</span>
              </>
            )}
          </div>
        </div>

        <span className="shrink-0 font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-muted sm:text-[16px]">
          {price}
        </span>
      </div>
    </article>
  );
}
