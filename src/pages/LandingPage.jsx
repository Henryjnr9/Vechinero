import HeroSection from "../components/sections/HeroSection";
import CategoriesSection from "../components/sections/CategoriesSection";
import FeaturedDropSection from "../components/sections/FeaturedDropSection";
import BestSellersSection from "../components/sections/BestSellersSection";
import NewArrivalsSection from "../components/sections/NewArrivalsSection";
import HouseNoteSection from "../components/sections/HouseNoteSection";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedDropSection />
      <BestSellersSection />
      <NewArrivalsSection />
      <HouseNoteSection />
    </>
  );
}
