export const metadata = { title: "Refund Policy — Fairway Wolf" };

export default function RefundPolicy() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 720 }}>
        <h1 className="h-big">REFUND POLICY</h1>
        <p className="lede">60 days. No questions. No drama.</p>
        <h2>60-DAY MONEY-BACK GUARANTEE</h2>
        <p>
          If Fairway Wolf strips don&apos;t work for you, email
          {" "}<a href="mailto:hello@fairwaywolf.co" style={{ textDecoration: "underline" }}>hello@fairwaywolf.co</a>
          {" "}within 60 days of delivery and we&apos;ll refund your first order in full.
          You don&apos;t even have to send the strips back.
        </p>
        <h2>WHAT&apos;S COVERED</h2>
        <ul className="bul">
          <li>First-time orders — full refund, keep the product</li>
          <li>Subscription orders — refund of the most recent charge</li>
          <li>Damaged or incorrect orders — replacement or refund, your choice</li>
        </ul>
        <h2>WHAT&apos;S NOT</h2>
        <ul className="bul">
          <li>Orders older than 60 days</li>
          <li>Free gift items (they&apos;re gifts — keep them!)</li>
        </ul>
        <h2>HOW TO REQUEST</h2>
        <p>Email hello@fairwaywolf.co with your order number. Refunds are processed within 5–10 business days to your original payment method.</p>
      </section>
    </main>
  );
}
