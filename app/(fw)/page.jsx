import {
  Badges,
  Blueprint,
  Compare,
  Faq,
  Hero,
  Join,
  Planner,
  Reviews,
  ShopSection,
  Social,
  Steps,
  Story,
} from "../components/fw/sections";

export const metadata = {
  title: "Fairway Wolf Energy Strips | Cranberry Energy & Focus for Golfers",
  description:
    "Discover Fairway Wolf cranberry energy strips for golfers. Each pocket tin holds 30 dissolving strips with 50 mg of green tea caffeine, L-theanine and vitamin B12.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Badges />
      <Blueprint />
      <Steps />
      <Compare />
      <ShopSection />
      <Planner />
      <Reviews />
      <Faq />
      <Story />
      <Social />
      <Join />
    </>
  );
}
