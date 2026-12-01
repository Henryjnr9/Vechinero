import { useEffect, useState } from "react";
import Button from "../Button";

// Swap to any image ('/images/harmattan-edit.jpg') or video ('/images/harmattan-edit.mp4')
const defaultMediaSrc = "/landing page/Lagos.jpeg";

function isVideoSource(src) {
  if (!src) return false;
  const cleanSrc = src.split("?")[0].split("#")[0];
  return (
    /\.(mp4|webm|ogg|mov|m4v)$/i.test(cleanSrc) || /^data:video\//i.test(src)
  );
}

export default function FeaturedDropSection({ mediaSrc = defaultMediaSrc }) {
  const [mediaError, setMediaError] = useState(false);
  const isVideo = isVideoSource(mediaSrc);

  useEffect(() => {
    setMediaError(false);
  }, [mediaSrc]);

  return (
    <section className="w-full bg-brand py-12 lg:py-[73px]">
      <div className="flex w-full flex-col gap-8 lg:gap-[48px]">
        {/* Top Row: Text + Button (Uses site .page-container paddings) */}
        <div className="page-container">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-start">
            <div className="flex max-w-[1042px] flex-1 flex-col gap-2">
              <p className="font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-on-brand-muted sm:text-[16px]">
                02 — Featured Drop
              </p>

              <h2 className="font-sans text-3xl font-medium text-white sm:text-5xl lg:text-[56px] lg:leading-[75px]">
                The Harmattan Edit
              </h2>

              <p className="font-sans text-base leading-[25px] font-normal text-on-brand-muted sm:text-[20px]">
                Forty-eight pieces, photographed in the courtyards of old Lagos.
                Heavy cottons, dry-touch wools, and the colour of dust at golden
                hour. Limited to one production run.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Media Block: Full-bleed edge-to-edge (Image or Video) */}
        <div className="page-container">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-ui bg-brand-accent sm:aspect-[16/9] lg:aspect-auto lg:h-[900px]">
            {!mediaError &&
              (isVideo ? (
                <video
                  key={mediaSrc}
                  src={mediaSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setMediaError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <img
                  key={mediaSrc}
                  src={mediaSrc}
                  alt="The Harmattan Edit"
                  onError={() => setMediaError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
