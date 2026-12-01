import { useState } from "react";
import { Link } from "react-router";
import Button from "../Button";

const categories = [
  {
    id: 1,
    title: "Pants",
    stock: "2 pieces left",
    image: "/landing page/arrival-9.jpeg",
    to: "/pants",
  },
  {
    id: 2,
    title: "Pants",
    stock: "2 pieces left",
    image: "/landing page/(5) Instagram.jpeg",
    to: "/pants",
  },
  {
    id: 3,
    title: "Pants",
    stock: "2 pieces left",
    image: "/landing page/Civil Collection _ Fall 2025 _ Lookbook.jpeg",
    to: "/pants",
  },
  {
    id: 4,
    title: "Pants",
    stock: "2 pieces left",
    image: "/landing page/arrival-10.jpeg",
    to: "/pants",
  },
];

function CategoryCard({ item }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={item.to} className="group flex flex-col gap-6">
      <div className="aspect-[302/573] w-full overflow-hidden rounded-ui bg-card">
        {!imgError && (
          <img
            src={item.image}
            alt={item.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <h3 className="font-sans text-[22px] leading-[32px] font-medium text-ink transition-opacity duration-200 group-hover:opacity-75 sm:text-[24px]">
          {item.title}
        </h3>
        <span className="font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-muted sm:text-[16px]">
          {item.stock}
        </span>
      </div>
    </Link>
  );
}

export default function CategoriesSection() {
  return (
    <section className="w-full bg-surface pt-16 pb-14 lg:pt-[127px] lg:pb-[60px]">
      <div className="page-container">
        <div className="flex max-w-[600px] flex-col items-start">
          <p className="eyebrow-label">01 — The Categories</p>
          <h2 className="font-sans text-3xl font-medium text-ink sm:text-5xl lg:text-[56px] lg:leading-[75px]">
            Shop by silhouette
          </h2>
        </div>

        {/* 4-Column Silhouette Grid (Reduced column gap) */}
        <div className="mt-10 grid grid-cols-1 gap-y-6 gap-x-card-x sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-4">
          {categories.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 flex justify-center lg:mt-[89px]">
          <Button variant="green" to="/shop">
            Explore More
          </Button>
        </div>
      </div>
    </section>
  );
}
