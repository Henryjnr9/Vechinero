import { useState } from "react";
import { Link } from "react-router";
import Button from "../Button";

const topRowItems = [
  {
    id: 1,
    alt: "High-waisted green tailored trousers",
    image: "/landing page/Rectangle 1.png",
    to: "/pants",
  },
  {
    id: 2,
    alt: "Draped navy pinstripe blouse",
    image: "/landing page/Rectangle 3.png",
    to: "/shirts",
  },
];

const bottomRowItems = [
  {
    id: 3,
    alt: "Oversized denim button-down shirt",
    image: "/landing page/Rectangle 1-1.png",
    to: "/shirts",
  },
  {
    id: 4,
    alt: "Layered gold pendant necklace",
    image: "/landing page/Rectangle 2.png",
    to: "/shop",
  },
  {
    id: 5,
    alt: "Burgundy tailored sheath dress",
    image: "/landing page/Rectangle 3-1.png",
    to: "/shop",
  },
];

function EditorialImageCard({ item, aspectClass }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={item.to}
      className={`group block w-full overflow-hidden rounded-ui bg-card ${aspectClass}`}
    >
      {!imgError && (
        <img
          src={item.image}
          alt={item.alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </Link>
  );
}

export default function BestSellersSection() {
  return (
    <section className="w-full bg-surface pt-14 pb-16 lg:pt-[67px] lg:pb-[67px]">
      <div className="page-container">
        <h2 className="text-center font-sans text-2xl font-normal text-ink sm:text-4xl lg:text-[48px] lg:leading-[48px]">
          Best Sellers for the Ladies
        </h2>

        {/* Top Row: 2 Square Cards */}
        <div className="mt-10 grid grid-cols-1 gap-y-6 gap-x-card-x md:grid-cols-2 lg:mt-[104px]">
          {topRowItems.map((item) => (
            <EditorialImageCard
              key={item.id}
              item={item}
              aspectClass="aspect-square"
            />
          ))}
        </div>

        {/* Bottom Row: 3 Portrait Cards */}
        <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-card-x sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-3">
          {bottomRowItems.map((item) => (
            <EditorialImageCard
              key={item.id}
              item={item}
              aspectClass="aspect-[411/627]"
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center lg:mt-[115px]">
          <Button variant="green" to="/shop">
            Explore More
          </Button>
        </div>
      </div>
    </section>
  );
}
