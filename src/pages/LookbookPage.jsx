import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import Button from "../components/Button";

const collectionTabs = ["All", "Harmattan Edit", "Monochrome", "Tailored"];

const lookbookEntries = [
  {
    id: 1,
    lookNumber: "Look 01",
    collection: "Harmattan Edit",
    title: "Courtyard Study in Bone & Earth",
    location: "Ikoyi, Lagos",
    caption:
      "Heavyweight brushed cotton layered over relaxed earth-toned tailoring, photographed at golden hour.",
    image: "/images/hero-left.jpg",
    layout: "wide",
    pieces: [
      { id: 1, name: "Bone Oversized Shirt", price: "₦68,000" },
      { id: 3, name: "Tailored Earth Pants", price: "₦85,000" },
    ],
  },
  {
    id: 2,
    lookNumber: "Look 02",
    collection: "Monochrome",
    title: "Ink & Shadow Drape",
    location: "Victoria Island, Lagos",
    caption:
      "Sculpted wool-blend outerwear paired with crisp wide-leg trousers for humid evening transitions.",
    image: "/images/hero-right.jpg",
    layout: "portrait",
    pieces: [
      { id: 5, name: "Harmattan Overshirt", price: "₦120,000" },
      { id: 6, name: "Lagos Pleated Trousers", price: "₦92,000" },
    ],
  },
  {
    id: 3,
    lookNumber: "Look 03",
    collection: "Harmattan Edit",
    title: "Dust & Linen Proportions",
    location: "Old Lagos",
    caption:
      "Dry-touch linen and structured shirting built for movement without losing architectural line.",
    image: "/images/harmattan-edit.jpg",
    layout: "portrait",
    pieces: [
      { id: 2, name: "Lagos Relaxed Linen Shirt", price: "₦68,000" },
      { id: 10, name: "Sand Chino Trousers", price: "₦80,000" },
    ],
  },
  {
    id: 4,
    lookNumber: "Look 04",
    collection: "Tailored",
    title: "The Quiet Silhouette",
    location: "Lekki Phase 1, Lagos",
    caption:
      "High-waisted pleats and tonal layering designed to let texture speak before ornament.",
    image: "/images/silhouette-1.jpg",
    layout: "portrait",
    pieces: [
      { id: 3, name: "Tailored Earth Pants", price: "₦85,000" },
      { id: 8, name: "Stone Linen Shirt", price: "₦64,000" },
    ],
  },
  {
    id: 5,
    lookNumber: "Look 05",
    collection: "Monochrome",
    title: "Heavyweight Street Uniform",
    location: "Yaba, Lagos",
    caption:
      "Boxy loopback cotton hoodies paired against structured tailored wool coats.",
    image: "/images/silhouette-2.jpg",
    layout: "portrait",
    pieces: [
      { id: 7, name: "Ink Heavyweight Hoodie", price: "₦75,000" },
      { id: 9, name: "Dry-Touch Wool Coat", price: "₦185,000" },
    ],
  },
  {
    id: 6,
    lookNumber: "Look 06",
    collection: "Tailored",
    title: "Evening Form & Restraint",
    location: "Ikoyi, Lagos",
    caption:
      "Minimalist evening tailoring cut in breathable dry-touch blends for the modern African wardrobe.",
    image: "/images/ladies-5.jpg",
    layout: "wide",
    pieces: [
      { id: 11, name: "Courtyard Trench", price: "₦210,000" },
      { id: 12, name: "Earth Boxy Shirt", price: "₦68,000" },
    ],
  },
];

function LookImage({ src, alt, aspectClass }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-ui bg-card ${aspectClass}`}
    >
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

export default function LookbookPage() {
  const [activeCollection, setActiveCollection] = useState("All");
  const [selectedLook, setSelectedLook] = useState(null);

  useEffect(() => {
    if (!selectedLook) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedLook(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedLook]);

  const filteredLooks =
    activeCollection === "All"
      ? lookbookEntries
      : lookbookEntries.filter(
          (look) =>
            look.collection.toUpperCase() === activeCollection.toUpperCase(),
        );

  return (
    <div className="w-full bg-surface">
      {/* Lookbook Header & Collection Filter */}
      <section className="pt-12 pb-12 lg:pt-[86px] lg:pb-16">
        <div className="page-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <p className="eyebrow-label">Editorial Archive · 2026</p>
              <h1 className="mt-1 font-sans text-3xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[75px]">
                The Lagos Lookbook
              </h1>
            </div>

            <p className="max-w-[460px] font-sans text-sm leading-relaxed text-muted sm:text-base">
              A visual study in restraint. Forty-eight silhouettes photographed
              across the courtyards and concrete lines of Lagos.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-[10px] border-t border-line pt-7 lg:mt-10">
            {collectionTabs.map((tab) => {
              const isActive = activeCollection === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCollection(tab)}
                  className={`min-w-[108px] rounded-ui border px-4 py-4 font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] transition-colors duration-200 sm:text-[16px] ${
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
        </div>
      </section>

      {/* Editorial Lookbook Plates (Reduced column gap) */}
      <section className="pb-20 lg:pb-[120px]">
        <div className="page-container">
          <div className="grid grid-cols-1 gap-x-card-x gap-y-16 md:grid-cols-2">
            {filteredLooks.map((look) => {
              const isWide =
                look.layout === "wide" && activeCollection === "All";

              return (
                <article
                  key={look.id}
                  className={`flex flex-col gap-6 ${isWide ? "md:col-span-2" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedLook(look)}
                    className="group relative block w-full text-left"
                    aria-label={`View ${look.lookNumber}: ${look.title}`}
                  >
                    <LookImage
                      src={look.image}
                      alt={look.title}
                      aspectClass={
                        isWide
                          ? "aspect-[16/9] lg:aspect-[1280/680]"
                          : "aspect-[4/5]"
                      }
                    />

                    <span className="absolute top-0 left-0 border border-line bg-surface px-3 py-2 font-sans text-[13px] tracking-[0.01em] text-muted sm:text-[14px]">
                      {look.lookNumber} · {look.collection}
                    </span>

                    <span className="absolute right-0 bottom-0 border border-line bg-surface px-3 py-2 font-sans text-[12px] tracking-[0.01em] text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      View Look
                    </span>
                  </button>

                  <div className="grid grid-cols-1 gap-6 border-b border-line pb-8 lg:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col gap-2">
                      <p className="font-sans text-xs tracking-[0.01em] text-muted">
                        {look.location}
                      </p>
                      <h2 className="font-sans text-2xl font-medium text-ink sm:text-[32px] sm:leading-[42px]">
                        {look.title}
                      </h2>
                      <p className="mt-1 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
                        {look.caption}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      <p className="font-sans text-xs tracking-[0.01em] text-muted">
                        Pieces Featured
                      </p>
                      <div className="flex flex-col divide-y divide-line overflow-hidden rounded-ui border border-line">
                        {look.pieces.map((piece) => (
                          <Link
                            key={piece.id}
                            to={`/product/${piece.id}`}
                            className="flex items-center justify-between gap-4 bg-surface px-4 py-3 font-sans text-sm transition-colors hover:bg-surface-muted"
                          >
                            <span className="font-medium text-ink">
                              {piece.name}
                            </span>
                            <span className="shrink-0 tracking-[0.01em] text-muted">
                              {piece.price} →
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Campaign CTA Banner */}
      <section className="w-full bg-brand py-16 text-center lg:py-24">
        <div className="page-container flex flex-col items-center">
          <p className="font-sans text-[14px] tracking-[0.01em] text-on-brand-muted sm:text-[16px]">
            Vechinero · Lagos
          </p>
          <h2 className="mt-3 max-w-2xl font-sans text-3xl font-medium text-white sm:text-5xl lg:text-[56px] lg:leading-[72px]">
            Wear the full collection
          </h2>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-on-brand-muted sm:text-[18px]">
            Limited-run garments crafted in earth, ink, and bone—available
            online and at private Lagos showings.
          </p>
          <Button variant="white" to="/shop" className="mt-10">
            Shop Collection
          </Button>
        </div>
      </section>

      {/* Look Lightbox Modal */}
      {selectedLook &&
        createPortal(
          <div
            onClick={() => setSelectedLook(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedLook.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[85vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-ui border border-line bg-surface md:grid-cols-2"
            >
              <LookImage
                src={selectedLook.image}
                alt={selectedLook.title}
                aspectClass="aspect-[4/5] w-full md:h-full"
              />

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                    <span className="eyebrow-label text-xs">
                      {selectedLook.lookNumber} · {selectedLook.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedLook(null)}
                      className="font-sans text-xs tracking-[0.01em] text-muted hover:text-ink"
                    >
                      Close
                    </button>
                  </div>

                  <h3 className="mt-6 font-sans text-3xl font-medium text-ink">
                    {selectedLook.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-muted sm:text-base">
                    {selectedLook.caption}
                  </p>

                  <div className="mt-6">
                    <p className="font-sans text-xs tracking-[0.01em] text-muted">
                      Shop This Look
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {selectedLook.pieces.map((piece) => (
                        <Link
                          key={piece.id}
                          to={`/product/${piece.id}`}
                          onClick={() => setSelectedLook(null)}
                          className="flex items-center justify-between rounded-ui border border-line px-4 py-3 font-sans text-sm transition-colors hover:border-brand"
                        >
                          <span className="font-medium text-ink">
                            {piece.name}
                          </span>
                          <span className="text-brand">{piece.price} →</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  to="/shop"
                  onClick={() => setSelectedLook(null)}
                  className="flex h-[54px] w-full items-center justify-center rounded-ui bg-brand font-sans text-sm tracking-[0.01em] text-white transition-colors hover:bg-brand-hover"
                >
                  Explore All Pieces
                </Link>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
