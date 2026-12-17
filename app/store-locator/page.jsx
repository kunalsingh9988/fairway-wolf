import { BIcon } from "../components/Icons";

export const metadata = { title: "Store Locator — Fairy Wolf" };

const STORES = [
  { name: "APOTHECARY & CO.", where: "Los Angeles · New York · Austin", tag: "FLAGSHIP PARTNER" },
  { name: "URBAN SPELL", where: "46 stores nationwide", tag: "EXCLUSIVE FLAVORS" },
  { name: "iHOWL", where: "Online · ships everywhere", tag: "24/7" },
  { name: "GLOWMART", where: "Select beauty aisles · CA & TX", tag: "BEAUTY ONLY" },
  { name: "7-MOONS", where: "Convenience stores · West Coast", tag: "GRAB & GO" },
  { name: "THE DEN ONLINE", where: "fairywolf.co/shop", tag: "BEST PRICES" },
];

export default function StoreLocator() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 860 }}>
        <p className="eyebrow" style={{ color: "var(--pixie-deep)" }}>NOW ROAMING AT</p>
        <h1 className="h-big">FIND YOUR<br />FAIRY WOLF.</h1>
        <p className="lede">Stocked in the wild at our favorite retailers — or delivered straight to your den, free.</p>
        <div className="loc-grid">
          {STORES.map((s, i) => (
            <div className="loc" key={i}>
              <b>{s.name}</b>
              <p>{s.where}</p>
              <span className="tag">{s.tag}</span>
            </div>
          ))}
        </div>
        <div className="center" style={{ marginTop: 40 }}>
          <span style={{ display: "inline-flex", gap: 10, alignItems: "center", color: "var(--grey)", fontSize: 14 }}>
            <BIcon.pack /> New dens opening every moon. Check back soon.
          </span>
        </div>
      </section>
    </main>
  );
}
