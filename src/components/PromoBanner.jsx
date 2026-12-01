import { useState } from "react";
import { Link } from "react-router";
import { promoBannerConfig } from "../data/promoBanner";
import { useToast } from "../context/ToastContext";

export default function PromoBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  if (!promoBannerConfig.isActive || dismissed) return null;

  const { message, promoCode, ctaText, ctaLink, dismissible } =
    promoBannerConfig;

  const handleCopyCode = async () => {
    if (!promoCode) return;
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopied(true);
      toast.success(`Code ${promoCode} copied to clipboard.`, "Promo Copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.failed("Could not copy code automatically.", "Copy Failed");
    }
  };

  return (
    <div className="relative w-full bg-brand text-white">
      <div className="page-container flex min-h-[42px] items-center justify-center py-4 pr-12 sm:pr-[var(--page-padding)]">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center font-sans text-xs leading-snug tracking-[0.03em] sm:text-[15px]">
          <span className="text-white/95">{message}</span>

          {promoCode && (
            <button
              type="button"
              onClick={handleCopyCode}
              title="Click to copy promo code"
              className="rounded-ui border border-white/30 bg-brand-accent px-2 py-0.5 font-medium tracking-[0.06em] text-white transition-colors hover:bg-brand-hover"
            >
              {copied ? "Copied!" : promoCode}
            </button>
          )}

          {ctaText && ctaLink && (
            <Link
              to={ctaLink}
              className="font-medium text-white underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              {ctaText} →
            </Link>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss promotion banner"
            className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-ui text-on-brand-muted transition-colors hover:text-white sm:right-6"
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
    </div>
  );
}
