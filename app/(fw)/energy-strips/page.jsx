import {
  Badges,
  Blueprint,
  Facts,
  Faq,
  Join,
  PdpBuy,
  Planner,
  Reviews,
  Steps,
} from "../../components/fw/sections";

export const metadata = {
  title: "Cranberry Energy Strips | 30 Strips per Tin | Fairway Wolf",
  description:
    "Fairway Wolf Energy Strips — 30 cranberry oral strips per tin with 50 mg green tea caffeine, 30 mg L-theanine and 1,000 mcg vitamin B12. Dissolves on your tongue, no water needed.",
};

export default function EnergyStrips() {
  return (
    <>
      <PdpBuy />
      <Badges />
      <Blueprint />
      <Steps />
      <Facts />
      <Planner />
      <Reviews />
      <Faq />
      <Join />
    </>
  );
}
