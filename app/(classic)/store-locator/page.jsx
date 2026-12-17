import { BIcon } from "../../components/Icons";

export const metadata = { title: "Store Locator — Fairway Wolf" };

const STORES = [
  { name: "CLUBHOUSE PRO SHOPS", where: "Partner courses nationwide", tag: "FLAGSHIP PARTNER" },
  { name: "GREEN & GRAIN", where: "46 golf retail stores nationwide", tag: "FULL LINEUP" },
  { name: "TEEBOX SUPPLY", where: "Online · ships everywhere", tag: "24/7" },
  { name: "PAR FIVE MARKET", where: "Select golf aisles · CA & TX", tag: "ENERGY + FOCUS" },
  { name: "19TH HOLE GOODS", where: "Clubhouse counters · West Coast", tag: "GRAB & GO" },
  { name: "FAIRWAYWOLF.CO", where: "fairwaywolf.co/shop", tag: "BEST PRICES" },
];

export default function StoreLocator() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 860 }}>
        <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>NOW ROAMING AT</p>
        <h1 className="h-big">FIND YOUR<br />FAIRWAY WOLF.</h1>
        <p className="lede">Stocked at pro shops and our favorite golf retailers — or delivered straight to your door, free.</p>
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
            <BIcon.pack /> New pro shops joining every season. Check back soon.
          </span>
        </div>
      </section>
    </main>
  );
}
