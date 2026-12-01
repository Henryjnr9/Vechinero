import { useToast } from "../context/ToastContext";

const variantStyles = {
  success: {
    container: "border-line border-l-2 border-l-brand bg-surface text-ink",
    iconColor: "text-brand",
  },
  error: {
    container: "border-line border-l-2 border-l-red-600 bg-surface text-ink",
    iconColor: "text-red-600",
  },
  failed: {
    container: "border-line border-l-2 border-l-red-600 bg-surface text-ink",
    iconColor: "text-red-600",
  },
  info: {
    container: "border-line bg-surface text-ink",
    iconColor: "text-ink",
  },
};

function ToastIcon({ type, className }) {
  if (type === "success") {
    return (
      <svg
        className={`h-5 w-5 shrink-0 ${className}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
      </svg>
    );
  }

  if (type === "error" || type === "failed") {
    return (
      <svg
        className={`h-5 w-5 shrink-0 ${className}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 8v5M12 16h.01" />
      </svg>
    );
  }

  return (
    <svg
      className={`h-5 w-5 shrink-0 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
    </svg>
  );
}

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex w-[min(360px,calc(100vw-32px))] flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      {toasts.map((item) => {
        const style = variantStyles[item.type] || variantStyles.info;

        return (
          <div
            key={item.id}
            role="status"
            className={`flex items-start gap-3 rounded-ui border p-4 shadow-lg ${style.container}`}
          >
            <ToastIcon
              type={item.type}
              className={`mt-0.5 ${style.iconColor}`}
            />

            <div className="min-w-0 flex-1">
              {item.title && (
                <p className="font-sans text-[14px] leading-[20px] font-medium text-ink">
                  {item.title}
                </p>
              )}
              {item.message && (
                <p
                  className={`font-sans text-[14px] leading-[20px] font-normal text-ink ${
                    item.title ? "mt-0.5" : ""
                  }`}
                >
                  {item.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              aria-label="Dismiss notification"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-ui text-muted transition-colors hover:text-ink"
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
          </div>
        );
      })}
    </div>
  );
}
