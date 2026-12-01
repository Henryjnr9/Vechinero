import { useState } from "react";
import Button from "../Button";

export default function HeroSection() {
  const [leftImgError, setLeftImgError] = useState(false);
  const [rightImgError, setRightImgError] = useState(false);

  return (
    <section className="relative flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-ink sm:min-h-[680px] lg:h-[883px]">
      {/* Split 2-Image Backdrop */}
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-full w-full bg-brand-hover">
          {!leftImgError && (
            <img
              src="/landing page/Frame 2.png"
              alt="Vechinero menswear editorial"
              onError={() => setLeftImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>

        <div className="relative hidden h-full w-full bg-ink md:block">
          {!rightImgError && (
            <img
              src="/landing page/Frame 3.png"
              alt="Vechinero womenswear editorial"
              onError={() => setRightImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>
      </div>

      {/* Gradient Overlay (Linked to --text-primary in index.css) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(30, 30, 30, 0) 13.9%, var(--text-primary) 83.74%)",
        }}
      />

      {/* Centered Content */}
      <div className="page-container relative z-10 flex flex-col items-center py-16 text-center">
        <h1 className="max-w-[891px] font-serif text-5xl leading-[1.05] font-normal text-white sm:text-7xl lg:text-[128px] lg:leading-[130px]">
          Tailored for the
          <br />
          new <span className="italic">Lagos</span>
        </h1>

        <p className="mt-6 max-w-[815px] font-sans text-base leading-relaxed font-normal text-white sm:mt-8 sm:text-xl lg:text-[24px] lg:leading-[30px]">
          A study in restraint. Sculpted silhouettes in earth, ink and bone —
          engineered for the streets of a continent on the rise.
        </p>

        <Button variant="white" to="/new-arrivals" className="mt-10 sm:mt-14">
          Shop New Collection
        </Button>
      </div>
    </section>
  );
}
