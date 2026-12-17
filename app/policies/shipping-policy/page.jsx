export const metadata = { title: "Shipping Policy — Fairway Wolf" };

export default function ShippingPolicy() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 720 }}>
        <h1 className="h-big">SHIPPING POLICY</h1>
        <p className="lede">Free &amp; fast, always. Here&apos;s the fine print.</p>
        <h2>FREE SHIPPING</h2>
        <p>Every order ships free within the United States — no minimums, no codes, no games.</p>
        <h2>PROCESSING TIME</h2>
        <p>Orders placed before 2pm ET ship within 24 hours, Monday–Saturday. Orders placed on Sunday ship the next business day.</p>
        <h2>DELIVERY ESTIMATES</h2>
        <ul className="bul">
          <li>Standard (free): 3–5 business days</li>
          <li>Expedited: 2 business days (calculated at checkout)</li>
          <li>Alaska, Hawaii &amp; territories: 5–8 business days</li>
        </ul>
        <h2>TRACKING</h2>
        <p>Every order includes tracking emailed to you when your strips leave the clubhouse.</p>
        <h2>INTERNATIONAL</h2>
        <p>We currently ship within the U.S. only. International fairways are coming — join the newsletter to hear it first.</p>
      </section>
    </main>
  );
}
