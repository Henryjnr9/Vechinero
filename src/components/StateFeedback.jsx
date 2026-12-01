import { Link } from "react-router";

/* ==========================================================================
   1. LOADING STATE (Spinner + Optional Product Grid Skeleton)
   ========================================================================== */
export function LoadingState({
  title = "Loading",
  message = "Please wait while we prepare your selection.",
  className = "",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center rounded-ui border border-line bg-surface-muted px-6 py-12 text-center ${className}`}
    >
      <div className="h-7 w-7 animate-spin rounded-ui border-2 border-line border-t-brand" />
      <p className="mt-4 font-sans text-xl font-medium text-ink">{title}</p>
      <p className="mt-1.5 max-w-md font-sans text-[14px] leading-[20px] text-muted">
        {message}
      </p>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6, className = "" }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading products"
      className={`grid grid-cols-1 gap-x-card-x gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {Array.from({ length: count }, (_, idx) => (
        <div key={idx} className="flex flex-col gap-6">
          <div className="skeleton-shimmer aspect-[411/545] w-full rounded-ui bg-card" />
          <div className="flex items-start justify-between gap-6">
            <div className="flex flex-1 flex-col gap-2">
              <div className="skeleton-shimmer h-6 w-3/4 rounded-ui bg-card" />
              <div className="skeleton-shimmer h-4 w-1/2 rounded-ui bg-card" />
            </div>
            <div className="skeleton-shimmer h-5 w-16 rounded-ui bg-card" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ==========================================================================
   2. ERROR STATE (Validation / Unavailable / Empty Request Error)
   ========================================================================== */
export function ErrorState({
  title = "Something went wrong",
  message = "We could not load this information right now. Please check your details and try again.",
  actionLabel,
  onAction,
  to,
  className = "",
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center rounded-ui border border-line bg-surface-muted px-6 py-12 text-center ${className}`}
    >
      <svg
        className="h-9 w-9 text-muted"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 8v5M12 16h.01" />
      </svg>

      <h3 className="mt-4 font-sans text-2xl font-medium text-ink">{title}</h3>
      <p className="mt-2 max-w-md font-sans text-[14px] leading-[20px] text-muted">
        {message}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-ui bg-brand px-6 font-sans text-[14px] text-white transition-colors hover:bg-brand-hover"
        >
          {actionLabel}
        </button>
      )}

      {actionLabel && !onAction && to && (
        <Link
          to={to}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-ui bg-brand px-6 font-sans text-[14px] text-white transition-colors hover:bg-brand-hover"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

/* ==========================================================================
   3. FAILED STATE (Failed Transaction / Submission / Network Failure)
   ========================================================================== */
export function FailedState({
  title = "Request failed",
  message = "Your request could not be completed. No charges were made. Please try again.",
  retryLabel = "Try Again",
  onRetry,
  secondaryLabel,
  secondaryTo,
  className = "",
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center rounded-ui border border-red-600 bg-surface px-6 py-12 text-center ${className}`}
    >
      <svg
        className="h-9 w-9 text-red-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m15 9-6 6M9 9l6 6"
        />
      </svg>

      <h3 className="mt-4 font-sans text-2xl font-medium text-ink">{title}</h3>
      <p className="mt-2 max-w-md font-sans text-[14px] leading-[20px] text-muted">
        {message}
      </p>

      {(onRetry || (secondaryLabel && secondaryTo)) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-11 items-center justify-center rounded-ui bg-brand px-6 font-sans text-[14px] text-white transition-colors hover:bg-brand-hover"
            >
              {retryLabel}
            </button>
          )}

          {secondaryLabel && secondaryTo && (
            <Link
              to={secondaryTo}
              className="inline-flex h-11 items-center justify-center rounded-ui border border-line bg-surface px-6 font-sans text-[14px] text-ink transition-colors hover:border-brand"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   4. SUCCESS STATE (Confirmation Block)
   ========================================================================== */
export function SuccessState({
  title = "Success",
  message = "Your request has been completed.",
  actionLabel,
  onAction,
  to,
  variant = "brand",
  className = "",
}) {
  const isBrand = variant === "brand";

  return (
    <div
      role="status"
      className={`flex flex-col items-center justify-center rounded-ui border px-6 py-12 text-center ${
        isBrand
          ? "border-brand bg-brand text-white"
          : "border-brand bg-surface-muted text-ink"
      } ${className}`}
    >
      <svg
        className={`h-9 w-9 ${isBrand ? "text-white" : "text-brand"}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m8.5 12.5 2.5 2.5 4.5-5"
        />
      </svg>

      <h3 className="mt-4 font-sans text-2xl font-medium">{title}</h3>
      <p
        className={`mt-2 max-w-md font-sans text-[14px] leading-[20px] ${
          isBrand ? "text-on-brand-muted" : "text-muted"
        }`}
      >
        {message}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className={`mt-6 inline-flex h-11 items-center justify-center rounded-ui px-6 font-sans text-[14px] transition-colors ${
            isBrand
              ? "bg-surface text-brand hover:bg-surface-muted"
              : "bg-brand text-white hover:bg-brand-hover"
          }`}
        >
          {actionLabel}
        </button>
      )}

      {actionLabel && !onAction && to && (
        <Link
          to={to}
          className={`mt-6 inline-flex h-11 items-center justify-center rounded-ui px-6 font-sans text-[14px] transition-colors ${
            isBrand
              ? "bg-surface text-brand hover:bg-surface-muted"
              : "bg-brand text-white hover:bg-brand-hover"
          }`}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
