import { products } from "../../data/products";
import ProductCard from "../ProductCard";
import Button from "../Button";

export default function NewArrivalsSection() {
  const newArrivals = products.filter((item) => item.isNewArrival);

  return (
    <section
      id="new-arrivals"
      className="w-full bg-surface pt-16 pb-16 lg:pt-[127px] lg:pb-[94px]"
    >
      <div className="page-container">
        <div className="flex max-w-[468px] flex-col items-start">
          <p className="eyebrow-label">03 — Just Landed</p>
          <h2 className="font-sans text-3xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[75px]">
            New Arrivals
          </h2>
        </div>
      </div>

      {/* Horizontal Editorial Product Rail (Reduced column gap) */}
      <div className="mx-auto mt-10 pl-[var(--page-padding)] pr-4 lg:mt-[46px] lg:pr-6">
        <div className="flex snap-x snap-mandatory gap-x-card-x overflow-x-auto pb-4">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              badge={product.badge}
              title={product.title}
              category={product.category}
              fit={product.fit}
              price={product.price}
              image={product.images[0]}
              className="w-[280px] shrink-0 snap-start sm:w-[340px] lg:w-[411px]"
            />
          ))}
        </div>
      </div>

      <div className="page-container">
        <div className="mt-12 flex justify-center lg:mt-[89px]">
          <Button variant="green" to="/new-arrivals">
            Explore More
          </Button>
        </div>
      </div>
    </section>
  );
}
