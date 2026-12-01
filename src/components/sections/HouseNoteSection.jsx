export default function HouseNoteSection() {
  return (
    <section className="w-full bg-surface-muted py-20 sm:py-28 lg:py-[196px]">
      <div className="page-container">
        <div className="mx-auto flex max-w-[1065px] flex-col items-center gap-4 text-center">
          <p className="eyebrow-label">— A Note from the House</p>

          <blockquote className="font-serif text-2xl leading-snug font-medium italic text-ink sm:text-4xl lg:text-[56px] lg:leading-[75px]">
            “We Customize for the quiet confidence of the African modern — the
            man and woman who let the cloth speak before they do.”
          </blockquote>

          <p className="eyebrow-label">Adetola Okonkwo · Creative Director</p>
        </div>
      </div>
    </section>
  );
}
